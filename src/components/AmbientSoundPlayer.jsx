import { useState } from 'react';
import { useAmbientSound } from '../hooks/useAmbientSound';

/**
 * AmbientSoundPlayer Component
 *
 * A compact, collapsible panel that lets users play background ambient sounds
 * while they study. All sounds are generated in the browser using the
 * Web Audio API — no audio files or downloads needed.
 *
 * Available sounds:
 *   Rain | Ocean Waves | White Noise | Fireplace | Wind
 *
 * Features:
 * - Toggle sound on/off
 * - Switch between sound types
 * - Adjust volume with a slider
 * - Collapsible panel to save space
 */

// Each sound type with its label and an emoji-free icon description
const SOUND_OPTIONS = [
  { id: 'rain',       label: 'Rain',       icon: RainIcon },
  { id: 'ocean',      label: 'Ocean',      icon: OceanIcon },
  { id: 'whitenoise', label: 'Noise',      icon: NoiseIcon },
  { id: 'fireplace',  label: 'Fire',       icon: FireIcon },
  { id: 'wind',       label: 'Wind',       icon: WindIcon },
];

// Session-type-aware accent colors for the active sound button
const ACCENT_COLORS = {
  work: {
    active: 'bg-red-500 text-white shadow-sm',
    slider: 'accent-red-500',
  },
  shortBreak: {
    active: 'bg-green-500 text-white shadow-sm',
    slider: 'accent-green-500',
  },
  longBreak: {
    active: 'bg-blue-500 text-white shadow-sm',
    slider: 'accent-blue-500',
  },
};

export default function AmbientSoundPlayer({ sessionType }) {
  const [isOpen, setIsOpen] = useState(false);
  const { isPlaying, currentSound, volume, toggle, switchSound, changeVolume } = useAmbientSound();

  const colors = ACCENT_COLORS[sessionType];

  return (
    <div className="mt-6">
      {/* Toggle button to show/hide the sound panel */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 mx-auto text-gray-400 hover:text-gray-600
          dark:hover:text-gray-300 transition-colors duration-200 text-sm font-medium
          cursor-pointer"
      >
        {/* Speaker icon */}
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {isPlaying ? (
            <>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M15.536 8.464a5 5 0 010 7.072M17.95 6.05a8 8 0 010 11.9M6.5 8.788l4.588-3.05A.5.5 0 0112 6.12v11.76a.5.5 0 01-.912.382L6.5 15.212H4a1 1 0 01-1-1v-4.424a1 1 0 011-1h2.5z" />
            </>
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
          )}
        </svg>
        {isOpen ? 'Hide Sounds' : 'Ambient Sounds'}
        {isPlaying && (
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          </span>
        )}
      </button>

      {/* Sound panel */}
      {isOpen && (
        <div className="mt-4 p-4 bg-white dark:bg-gray-800/60 rounded-2xl shadow-sm
          border border-gray-100 dark:border-gray-700">

          {/* Sound type selector */}
          <div className="flex gap-1.5 mb-4 flex-wrap justify-center">
            {SOUND_OPTIONS.map(({ id, label, icon: Icon }) => {
              const isActive = currentSound === id && isPlaying;
              return (
                <button
                  key={id}
                  onClick={() => {
                    switchSound(id);
                    if (!isPlaying) toggle();
                  }}
                  className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl text-xs
                    font-medium transition-all duration-200 cursor-pointer
                    ${isActive
                      ? colors.active
                      : 'bg-gray-100 dark:bg-gray-700/50 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600/50'
                    }`}
                  title={label}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              );
            })}
          </div>

          {/* Volume control row */}
          <div className="flex items-center gap-3">
            {/* Play/Pause button */}
            <button
              onClick={toggle}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700/50
                text-gray-500 dark:text-gray-400 hover:bg-gray-200
                dark:hover:bg-gray-600/50 transition-colors cursor-pointer shrink-0"
              aria-label={isPlaying ? 'Pause ambient sound' : 'Play ambient sound'}
            >
              {isPlaying ? (
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <rect x="6" y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>

            {/* Volume icon */}
            <svg className="w-3.5 h-3.5 text-gray-400 dark:text-gray-500 shrink-0"
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M15.536 8.464a5 5 0 010 7.072M6.5 8.788l4.588-3.05A.5.5 0 0112 6.12v11.76a.5.5 0 01-.912.382L6.5 15.212H4a1 1 0 01-1-1v-4.424a1 1 0 011-1h2.5z" />
            </svg>

            {/* Volume slider */}
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => changeVolume(parseFloat(e.target.value))}
              className={`flex-1 h-1.5 rounded-full appearance-none bg-gray-200
                dark:bg-gray-600 cursor-pointer ${colors.slider}`}
              aria-label="Volume"
            />

            {/* Volume percentage */}
            <span className="text-xs text-gray-400 dark:text-gray-500 w-8 text-right tabular-nums">
              {Math.round(volume * 100)}%
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

// --- SVG Icon Components ---
// Small, simple icons for each sound type. Using components keeps
// the JSX clean and lets us reuse them if needed.

function RainIcon({ className }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
    </svg>
  );
}

function OceanIcon({ className }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M2 12c1.5-2 3.5-2 5 0s3.5 2 5 0 3.5-2 5 0 3.5 2 5 0" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M2 17c1.5-2 3.5-2 5 0s3.5 2 5 0 3.5-2 5 0 3.5 2 5 0" />
    </svg>
  );
}

function NoiseIcon({ className }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M4 12h2m2-4h2m2 6h2m2-8h2m-14 8h2" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M6 8v8m4-10v12m4-8v4m4-10v14" />
    </svg>
  );
}

function FireIcon({ className }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
    </svg>
  );
}

function WindIcon({ className }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M9.59 4.59A2 2 0 1111 8H2m10.59 11.41A2 2 0 1014 16H2m15.73-8.27A2.5 2.5 0 1119.5 12H2" />
    </svg>
  );
}
