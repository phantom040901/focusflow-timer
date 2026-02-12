/**
 * App Component — FocusFlow Timer
 *
 * This is the main component that brings everything together.
 * It manages the settings state, theme, modals, and keyboard shortcuts,
 * then passes data down to child components.
 *
 * Component tree:
 *   App
 *   ├── ThemeToggle          (dark/light mode switch)
 *   ├── NotificationPermission (opt-in banner for desktop notifications)
 *   ├── Timer                (countdown display + progress ring)
 *   ├── Controls             (start, pause, reset buttons)
 *   ├── SessionCounter       (completed pomodoros + cycle dots)
 *   ├── QuoteDisplay         (motivational quote during work)
 *   ├── TaskList             (session task checklist)
 *   ├── AmbientSoundPlayer   (background sounds: rain, ocean, etc.)
 *   ├── Settings             (customize durations)
 *   ├── StatsPage            (modal: productivity statistics)
 *   └── KeyboardShortcutsHelp (modal: shortcut reference)
 */
import { useState, useMemo } from 'react';
import { useApp } from './context/AppContext';
import { useTimer } from './hooks/useTimer';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { STORAGE_KEYS } from './utils/storageKeys';
import Timer from './components/Timer';
import Controls from './components/Controls';
import SessionCounter from './components/SessionCounter';
import Settings from './components/Settings';
import ThemeToggle from './components/ThemeToggle';
import TaskList from './components/TaskList';
import QuoteDisplay from './components/QuoteDisplay';
import StatsPage from './components/StatsPage';
import NotificationPermission from './components/NotificationPermission';
import KeyboardShortcutsHelp from './components/KeyboardShortcutsHelp';
import AmbientSoundPlayer from './components/AmbientSoundPlayer';
import WelcomePage from './components/WelcomePage';

// Default Pomodoro durations (in minutes)
const DEFAULT_SETTINGS = {
  workDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
};

// Background colors for each session type — gives a subtle page-wide color shift
const BG_COLORS = {
  work: 'bg-red-50 dark:bg-gray-950',
  shortBreak: 'bg-green-50 dark:bg-gray-950',
  longBreak: 'bg-blue-50 dark:bg-gray-950',
};

function App() {
  // --- Global State ---
  const { theme, setTheme } = useApp();

  // Has the user completed the welcome onboarding? (persisted to localStorage)
  const [hasOnboarded, setHasOnboarded] = useLocalStorage(STORAGE_KEYS.ONBOARDED, false);

  // Settings state — persisted to localStorage so it survives page refreshes
  const [settings, setSettings] = useLocalStorage(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);

  // --- Modal States ---
  const [showStats, setShowStats] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  // --- Timer Hook ---
  const {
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
  } = useTimer(settings);

  // --- Keyboard Shortcuts ---
  // useMemo prevents recreating the shortcuts object every render,
  // which would cause the useEffect inside useKeyboardShortcuts to re-run
  const shortcuts = useMemo(() => ({
    ' ': () => isRunning ? pause() : start(),       // Space — toggle timer
    'r': () => reset(),                              // R — reset current session
    't': () => setTheme(theme === 'light' ? 'dark' : 'light'), // T — toggle theme
    'h': () => setShowStats(true),                   // H — open stats
    '?': () => setShowHelp(true),                    // ? — open help
    'escape': () => {                                // Esc — close modals
      setShowStats(false);
      setShowHelp(false);
    },
  }), [isRunning, pause, start, reset, theme, setTheme]);

  useKeyboardShortcuts(shortcuts);

  // --- Show welcome page for first-time users ---
  if (!hasOnboarded) {
    return (
      <div className={`${theme === 'dark' ? 'dark' : ''}`}>
        <WelcomePage onComplete={() => setHasOnboarded(true)} />
      </div>
    );
  }

  return (
    // Full-page container with dynamic background + dark mode class
    <div className={`${theme === 'dark' ? 'dark' : ''}`}>
      <div className={`min-h-screen ${BG_COLORS[sessionType]} transition-colors duration-500
        flex flex-col items-center justify-center px-4 py-8`}>

        {/* Top bar: Stats button (left) + Theme toggle (right) */}
        <div className="fixed top-4 left-4 right-4 flex justify-between items-center z-10">
          {/* Stats button */}
          <button
            onClick={() => setShowStats(true)}
            className="p-2.5 rounded-full bg-white/70 dark:bg-gray-800/70
              backdrop-blur-sm shadow-md hover:shadow-lg transition-all duration-200
              text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white
              cursor-pointer"
            aria-label="View statistics"
            title="View statistics (H)"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </button>

          {/* Theme toggle */}
          <ThemeToggle />
        </div>

        {/* App title and branding */}
        <header className="mb-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 dark:text-gray-100
            tracking-tight">
            FocusFlow Timer
          </h1>
          <p className="text-gray-400 dark:text-gray-500 text-sm mt-1">
            Stay focused. Take breaks. Repeat.
          </p>
        </header>

        {/* Main timer card */}
        <main className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm rounded-3xl shadow-lg
          p-8 sm:p-10 w-full max-w-md">

          {/* Notification permission banner (auto-hides once decided) */}
          <NotificationPermission />

          {/* The countdown timer with circular progress ring */}
          <Timer
            timeLeft={timeLeft}
            sessionType={sessionType}
            progress={progress}
          />

          {/* Start, Pause, and Reset buttons */}
          <Controls
            isRunning={isRunning}
            sessionType={sessionType}
            onStart={start}
            onPause={pause}
            onReset={reset}
            onResetAll={resetAll}
          />

          {/* Completed session counter and cycle dots */}
          <SessionCounter
            completedSessions={completedSessions}
            currentPomodoro={currentPomodoro}
            sessionType={sessionType}
          />

          {/* Motivational quote (only during work sessions) */}
          <QuoteDisplay sessionType={sessionType} />

          {/* Task checklist */}
          <TaskList sessionType={sessionType} />

          {/* Ambient background sounds */}
          <AmbientSoundPlayer sessionType={sessionType} />

          {/* Customizable duration settings */}
          <Settings
            settings={settings}
            onSettingsChange={setSettings}
            sessionType={sessionType}
          />
        </main>

        {/* Footer with keyboard shortcut hint */}
        <footer className="mt-8 text-center">
          <button
            onClick={() => setShowHelp(true)}
            className="text-gray-400 dark:text-gray-500 text-xs hover:text-gray-600
              dark:hover:text-gray-300 transition-colors cursor-pointer"
          >
            Press <kbd className="px-1.5 py-0.5 bg-gray-200 dark:bg-gray-700 rounded text-xs
              font-mono mx-0.5">?</kbd> for keyboard shortcuts
          </button>
        </footer>

        {/* --- Modals (render on top of everything) --- */}

        {/* Statistics dashboard */}
        {showStats && <StatsPage onClose={() => setShowStats(false)} />}

        {/* Keyboard shortcuts reference */}
        {showHelp && <KeyboardShortcutsHelp onClose={() => setShowHelp(false)} />}
      </div>
    </div>
  );
}

export default App;
