import { useState, useRef, useCallback, useEffect } from 'react';

/**
 * useAmbientSound - Hook for generating ambient background sounds.
 *
 * Uses the Web Audio API to procedurally generate calming sounds:
 * - Rain: filtered noise with random "drip" tones
 * - Ocean waves: slowly modulated brown noise
 * - White noise: steady static hiss (good for masking distractions)
 * - Fireplace: crackling pops over warm low-frequency rumble
 * - Wind: softly sweeping filtered noise
 *
 * No audio files needed — everything is synthesized in the browser!
 *
 * How Web Audio API works (simplified):
 *   Source (oscillator/noise) → Effects (filter/gain) → Speakers
 *   Each node processes audio and passes it to the next node in the chain.
 */

// --- Noise generator helper ---
// White noise is the foundation for rain, ocean, wind, etc.
// It works by filling an audio buffer with random values between -1 and 1.
function createNoiseBuffer(audioContext, durationSeconds = 2) {
  const sampleRate = audioContext.sampleRate;
  const bufferSize = sampleRate * durationSeconds;
  const buffer = audioContext.createBuffer(1, bufferSize, sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  return buffer;
}

// --- Sound Generators ---
// Each function sets up a chain of Web Audio nodes and returns them
// so we can disconnect (stop) them later.

function createRainSound(ctx, gainValue) {
  // Main rain: white noise through a lowpass filter
  const noiseBuffer = createNoiseBuffer(ctx, 2);
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;
  noise.loop = true;

  // Lowpass filter makes the noise sound like rain instead of harsh static
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 1200;

  // A slight bandpass for a "patter" quality
  const bandpass = ctx.createBiquadFilter();
  bandpass.type = 'bandpass';
  bandpass.frequency.value = 800;
  bandpass.Q.value = 0.5;

  const gain = ctx.createGain();
  gain.gain.value = gainValue * 0.6;

  // Higher frequency layer for rain detail
  const detailNoise = ctx.createBufferSource();
  detailNoise.buffer = noiseBuffer;
  detailNoise.loop = true;

  const highFilter = ctx.createBiquadFilter();
  highFilter.type = 'highpass';
  highFilter.frequency.value = 4000;

  const detailGain = ctx.createGain();
  detailGain.gain.value = gainValue * 0.15;

  // Connect the audio graph: noise → filter → gain → speakers
  noise.connect(filter);
  filter.connect(bandpass);
  bandpass.connect(gain);
  gain.connect(ctx.destination);

  detailNoise.connect(highFilter);
  highFilter.connect(detailGain);
  detailGain.connect(ctx.destination);

  noise.start();
  detailNoise.start();

  return { sources: [noise, detailNoise], gains: [gain, detailGain] };
}

function createOceanSound(ctx, gainValue) {
  const noiseBuffer = createNoiseBuffer(ctx, 4);
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;
  noise.loop = true;

  // Brown noise feel: heavy lowpass filtering
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 500;

  // LFO (Low Frequency Oscillator) to create the wave "swell" effect
  // It slowly modulates the volume up and down
  const lfo = ctx.createOscillator();
  lfo.type = 'sine';
  lfo.frequency.value = 0.08; // Very slow: one wave cycle every ~12 seconds

  const lfoGain = ctx.createGain();
  lfoGain.gain.value = gainValue * 0.15; // How much the volume swells

  const mainGain = ctx.createGain();
  mainGain.gain.value = gainValue * 0.45;

  // Connect: noise → filter → gain → speakers
  noise.connect(filter);
  filter.connect(mainGain);
  mainGain.connect(ctx.destination);

  // Connect LFO to modulate the main volume
  lfo.connect(lfoGain);
  lfoGain.connect(mainGain.gain);

  noise.start();
  lfo.start();

  return { sources: [noise, lfo], gains: [mainGain] };
}

function createWhiteNoiseSound(ctx, gainValue) {
  const noiseBuffer = createNoiseBuffer(ctx, 2);
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;
  noise.loop = true;

  // Gentle filtering so it's not too harsh
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 8000;

  const gain = ctx.createGain();
  gain.gain.value = gainValue * 0.25;

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  noise.start();

  return { sources: [noise], gains: [gain] };
}

function createFireplaceSound(ctx, gainValue) {
  const noiseBuffer = createNoiseBuffer(ctx, 2);

  // Base rumble: heavily filtered noise for the low "roar" of fire
  const rumbleNoise = ctx.createBufferSource();
  rumbleNoise.buffer = noiseBuffer;
  rumbleNoise.loop = true;

  const rumbleFilter = ctx.createBiquadFilter();
  rumbleFilter.type = 'lowpass';
  rumbleFilter.frequency.value = 200;

  const rumbleGain = ctx.createGain();
  rumbleGain.gain.value = gainValue * 0.4;

  rumbleNoise.connect(rumbleFilter);
  rumbleFilter.connect(rumbleGain);
  rumbleGain.connect(ctx.destination);

  // Crackle layer: higher frequency noise for the snapping/popping
  const crackleNoise = ctx.createBufferSource();
  crackleNoise.buffer = noiseBuffer;
  crackleNoise.loop = true;

  const crackleFilter = ctx.createBiquadFilter();
  crackleFilter.type = 'bandpass';
  crackleFilter.frequency.value = 3000;
  crackleFilter.Q.value = 2;

  // Random volume modulation for the "pop" effect
  const crackleGain = ctx.createGain();
  crackleGain.gain.value = gainValue * 0.08;

  // LFO to create irregular crackling
  const crackleLfo = ctx.createOscillator();
  crackleLfo.type = 'sawtooth';
  crackleLfo.frequency.value = 3;

  const crackleLfoGain = ctx.createGain();
  crackleLfoGain.gain.value = gainValue * 0.06;

  crackleNoise.connect(crackleFilter);
  crackleFilter.connect(crackleGain);
  crackleGain.connect(ctx.destination);

  crackleLfo.connect(crackleLfoGain);
  crackleLfoGain.connect(crackleGain.gain);

  rumbleNoise.start();
  crackleNoise.start();
  crackleLfo.start();

  return { sources: [rumbleNoise, crackleNoise, crackleLfo], gains: [rumbleGain, crackleGain] };
}

function createWindSound(ctx, gainValue) {
  const noiseBuffer = createNoiseBuffer(ctx, 4);
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;
  noise.loop = true;

  // Bandpass filter for a "whooshing" quality
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 600;
  filter.Q.value = 0.3;

  // Slow LFO to make the wind "gust" in and out
  const lfo = ctx.createOscillator();
  lfo.type = 'sine';
  lfo.frequency.value = 0.15;

  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 300; // Modulates the filter frequency

  const mainGain = ctx.createGain();
  mainGain.gain.value = gainValue * 0.35;

  noise.connect(filter);
  filter.connect(mainGain);
  mainGain.connect(ctx.destination);

  // LFO modulates the filter frequency for a sweeping wind effect
  lfo.connect(lfoGain);
  lfoGain.connect(filter.frequency);

  noise.start();
  lfo.start();

  return { sources: [noise, lfo], gains: [mainGain] };
}

// --- Sound type registry ---
const SOUND_CREATORS = {
  rain: createRainSound,
  ocean: createOceanSound,
  whitenoise: createWhiteNoiseSound,
  fireplace: createFireplaceSound,
  wind: createWindSound,
};

/**
 * The main hook. Returns controls for playing ambient sounds.
 */
export function useAmbientSound() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSound, setCurrentSound] = useState('rain');
  const [volume, setVolume] = useState(0.5);

  // Refs persist across renders without causing re-renders
  const audioContextRef = useRef(null);
  const activeNodesRef = useRef(null);

  // Fully destroy all audio nodes and context (used when switching sounds or unmounting)
  const destroySound = useCallback(() => {
    if (activeNodesRef.current) {
      const { sources } = activeNodesRef.current;
      sources.forEach((source) => {
        try { source.stop(); } catch (e) { /* already stopped */ }
      });
      activeNodesRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close().catch(() => {});
      audioContextRef.current = null;
    }
  }, []);

  // Create and start a new sound
  // Mobile browsers require AudioContext.resume() to be called inside a user
  // gesture (tap/click) handler. Without this, the context stays "suspended"
  // and no audio plays. We call resume() right after creating the context.
  const startSound = useCallback((soundType, vol) => {
    // Destroy any existing sound first
    destroySound();

    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      audioContextRef.current = ctx;

      // Mobile fix: explicitly resume the context (it starts suspended on mobile)
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const creator = SOUND_CREATORS[soundType];
      if (creator) {
        activeNodesRef.current = creator(ctx, vol);
      }
    } catch (e) {
      console.error('Failed to create ambient sound:', e);
    }
  }, [destroySound]);

  // Toggle playback — uses suspend/resume for true pause behavior
  // suspend() freezes the AudioContext in place; resume() picks up exactly where it left off
  const toggle = useCallback(() => {
    if (isPlaying) {
      // Pause: freeze the audio context instead of destroying it
      if (audioContextRef.current) {
        audioContextRef.current.suspend();
      }
      setIsPlaying(false);
    } else {
      if (audioContextRef.current && activeNodesRef.current) {
        // We have a paused sound — resume it
        // Using .then() because resume() returns a promise on some mobile browsers
        audioContextRef.current.resume().catch(() => {});
      } else {
        // No sound exists yet — create one
        startSound(currentSound, volume);
      }
      setIsPlaying(true);
    }
  }, [isPlaying, currentSound, volume, startSound]);

  // Switch to a different sound type (must restart since it's a different audio graph)
  const switchSound = useCallback((soundType) => {
    setCurrentSound(soundType);
    if (isPlaying) {
      startSound(soundType, volume);
    } else {
      // If paused, destroy the old sound so the next play creates the new one
      destroySound();
    }
  }, [isPlaying, volume, startSound, destroySound]);

  // Update volume — restarts the sound with new gain values
  const changeVolume = useCallback((newVolume) => {
    setVolume(newVolume);
    if (isPlaying && audioContextRef.current) {
      startSound(currentSound, newVolume);
    }
  }, [isPlaying, currentSound, startSound]);

  // Clean up audio when the component unmounts
  useEffect(() => {
    return () => destroySound();
  }, [destroySound]);

  return {
    isPlaying,
    currentSound,
    volume,
    toggle,
    switchSound,
    changeVolume,
  };
}
