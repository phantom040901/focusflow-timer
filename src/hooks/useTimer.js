import { useState, useEffect, useCallback, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { useNotifications } from './useNotifications';
import { getTodayKey } from '../utils/statsHelpers';

/**
 * useTimer - Custom hook that handles all Pomodoro timer logic.
 *
 * How the Pomodoro Technique works:
 * 1. Work for 25 minutes (one "pomodoro")
 * 2. Take a 5-minute short break
 * 3. After completing 4 pomodoros, take a 15-minute long break
 * 4. Repeat the cycle
 *
 * This hook manages the countdown, session switching, session counting,
 * browser tab title updates, stats tracking, and desktop notifications.
 */
export function useTimer(settings) {
  // --- Global State (from Context) ---
  const { stats, setStats } = useApp();
  const { sendNotification } = useNotifications();

  // --- State Variables ---

  // How many seconds are left on the current countdown
  const [timeLeft, setTimeLeft] = useState(settings.workDuration * 60);

  // Whether the timer is currently counting down
  const [isRunning, setIsRunning] = useState(false);

  // What type of session we're in: 'work', 'shortBreak', or 'longBreak'
  const [sessionType, setSessionType] = useState('work');

  // How many work sessions (pomodoros) have been completed
  const [completedSessions, setCompletedSessions] = useState(0);

  // Track which pomodoro we're on within the current cycle (1-4)
  const [currentPomodoro, setCurrentPomodoro] = useState(1);

  // useRef to store the interval ID so we can clear it later.
  const intervalRef = useRef(null);

  // --- Helper: Get the total duration (in seconds) for the current session type ---
  const getSessionDuration = useCallback((type) => {
    switch (type) {
      case 'work':
        return settings.workDuration * 60;
      case 'shortBreak':
        return settings.shortBreakDuration * 60;
      case 'longBreak':
        return settings.longBreakDuration * 60;
      default:
        return settings.workDuration * 60;
    }
  }, [settings]);

  // --- Helper: Play a notification sound ---
  const playSound = useCallback(() => {
    try {
      // Create a simple beep using the Web Audio API
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      // Mobile fix: resume context if suspended
      if (audioContext.state === 'suspended') {
        audioContext.resume();
      }
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      // Use a pleasant tone
      oscillator.frequency.value = 800;
      oscillator.type = 'sine';

      // Fade out the sound over 0.5 seconds
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.5);

      // Play a second beep after a short delay for a "ding ding" effect
      setTimeout(() => {
        const osc2 = audioContext.createOscillator();
        const gain2 = audioContext.createGain();
        osc2.connect(gain2);
        gain2.connect(audioContext.destination);
        osc2.frequency.value = 1000;
        osc2.type = 'sine';
        gain2.gain.setValueAtTime(0.3, audioContext.currentTime);
        gain2.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        osc2.start(audioContext.currentTime);
        osc2.stop(audioContext.currentTime + 0.5);
      }, 300);
    } catch (e) {
      // Audio might not be available in all browsers; fail silently
      console.log('Audio notification not available');
    }
  }, []);

  // --- The Countdown Effect ---
  // Sets up a 1-second interval that decrements the timer.
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    // Cleanup: clear the interval when paused or component unmounts
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  // --- Browser Tab Title ---
  // Updates the document title every second so users can see the countdown
  // even when the tab is in the background (e.g., "25:00 - Focus | FocusFlow")
  useEffect(() => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    const timeStr = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

    const sessionLabels = {
      work: 'Focus',
      shortBreak: 'Break',
      longBreak: 'Long Break',
    };

    document.title = `${timeStr} - ${sessionLabels[sessionType]} | FocusFlow`;

    // Reset title when the component unmounts
    return () => {
      document.title = 'FocusFlow Timer';
    };
  }, [timeLeft, sessionType]);

  // --- Handle Session Completion ---
  // When timeLeft reaches 0, switch to the next session and update stats
  useEffect(() => {
    if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      playSound();

      // Desktop notification messages
      const notificationMessages = {
        work: 'Work session complete! Time for a break.',
        shortBreak: 'Break is over! Ready to focus?',
        longBreak: 'Long break complete! Ready for a new cycle?',
      };
      sendNotification('FocusFlow Timer', {
        body: notificationMessages[sessionType],
        tag: 'focusflow-session', // Prevents stacking duplicate notifications
      });

      if (sessionType === 'work') {
        // A work session just finished — update stats
        const newCompleted = completedSessions + 1;
        setCompletedSessions(newCompleted);

        // Track this session in stats (for the stats page)
        const today = getTodayKey();
        const workMinutes = settings.workDuration;
        setStats((prevStats) => {
          const newDaily = { ...prevStats.daily };
          if (!newDaily[today]) {
            newDaily[today] = { sessions: 0, focusTime: 0 };
          }
          newDaily[today] = {
            sessions: newDaily[today].sessions + 1,
            focusTime: newDaily[today].focusTime + workMinutes,
          };
          return {
            daily: newDaily,
            totalSessions: (prevStats.totalSessions || 0) + 1,
            totalFocusTime: (prevStats.totalFocusTime || 0) + workMinutes,
          };
        });

        // Decide next session type
        if (currentPomodoro >= 4) {
          setSessionType('longBreak');
          setTimeLeft(settings.longBreakDuration * 60);
          setCurrentPomodoro(1);
        } else {
          setSessionType('shortBreak');
          setTimeLeft(settings.shortBreakDuration * 60);
          setCurrentPomodoro((prev) => prev + 1);
        }
      } else {
        // A break just finished — back to work!
        setSessionType('work');
        setTimeLeft(settings.workDuration * 60);
      }
    }
  }, [timeLeft, isRunning, sessionType, completedSessions, currentPomodoro, settings, playSound, sendNotification, setStats]);

  // --- Update timer when settings change (only if timer is not running) ---
  // We track settings in a ref so we only reset timeLeft when settings actually change,
  // NOT when isRunning changes (which would reset the timer on pause).
  const prevSettingsRef = useRef(settings);
  useEffect(() => {
    const settingsChanged =
      prevSettingsRef.current.workDuration !== settings.workDuration ||
      prevSettingsRef.current.shortBreakDuration !== settings.shortBreakDuration ||
      prevSettingsRef.current.longBreakDuration !== settings.longBreakDuration;

    if (settingsChanged && !isRunning) {
      setTimeLeft(getSessionDuration(sessionType));
      prevSettingsRef.current = settings;
    }
  }, [settings, isRunning, sessionType, getSessionDuration]);

  // --- Control Functions ---

  const start = useCallback(() => {
    setIsRunning(true);
  }, []);

  const pause = useCallback(() => {
    setIsRunning(false);
  }, []);

  const reset = useCallback(() => {
    setIsRunning(false);
    setTimeLeft(getSessionDuration(sessionType));
  }, [sessionType, getSessionDuration]);

  const resetAll = useCallback(() => {
    setIsRunning(false);
    setSessionType('work');
    setTimeLeft(settings.workDuration * 60);
    setCompletedSessions(0);
    setCurrentPomodoro(1);
  }, [settings]);

  // --- Calculate progress percentage for the circular progress indicator ---
  const totalDuration = getSessionDuration(sessionType);
  const progress = ((totalDuration - timeLeft) / totalDuration) * 100;

  // Return everything the components need
  return {
    timeLeft,
    isRunning,
    sessionType,
    completedSessions,
    currentPomodoro,
    progress,
    start,
    pause,
    reset,
    resetAll,
  };
}
