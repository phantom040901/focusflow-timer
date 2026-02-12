/**
 * Controls Component
 *
 * Provides Start, Pause, and Reset buttons for the timer.
 * The Start/Pause button toggles based on whether the timer is running.
 * Button styles change based on the current session type.
 */

// Map session types to Tailwind color classes for buttons
const BUTTON_STYLES = {
  work: {
    primary: 'bg-red-500 hover:bg-red-600 active:bg-red-700',
    secondary: 'bg-red-100 text-red-600 hover:bg-red-200 active:bg-red-300 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-900/50',
  },
  shortBreak: {
    primary: 'bg-green-500 hover:bg-green-600 active:bg-green-700',
    secondary: 'bg-green-100 text-green-600 hover:bg-green-200 active:bg-green-300 dark:bg-green-900/30 dark:text-green-400 dark:hover:bg-green-900/50',
  },
  longBreak: {
    primary: 'bg-blue-500 hover:bg-blue-600 active:bg-blue-700',
    secondary: 'bg-blue-100 text-blue-600 hover:bg-blue-200 active:bg-blue-300 dark:bg-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-900/50',
  },
};

export default function Controls({ isRunning, sessionType, onStart, onPause, onReset, onResetAll }) {
  const styles = BUTTON_STYLES[sessionType];

  return (
    <div className="flex flex-col items-center gap-4 mt-8">
      {/* Main action buttons row */}
      <div className="flex gap-4">
        {/* Start / Pause toggle button */}
        {isRunning ? (
          <button
            onClick={onPause}
            className={`px-8 py-3 rounded-xl text-white font-semibold text-lg
              ${styles.primary} transition-all duration-200 shadow-md
              hover:shadow-lg cursor-pointer`}
          >
            Pause
          </button>
        ) : (
          <button
            onClick={onStart}
            className={`px-8 py-3 rounded-xl text-white font-semibold text-lg
              ${styles.primary} transition-all duration-200 shadow-md
              hover:shadow-lg cursor-pointer`}
          >
            Start
          </button>
        )}

        {/* Reset current session button */}
        <button
          onClick={onReset}
          className={`px-8 py-3 rounded-xl font-semibold text-lg
            ${styles.secondary} transition-all duration-200 cursor-pointer`}
        >
          Reset
        </button>
      </div>

      {/* Reset all sessions button */}
      <button
        onClick={onResetAll}
        className="text-sm text-gray-400 hover:text-gray-600 dark:hover:text-gray-300
          underline transition-colors duration-200 cursor-pointer"
      >
        Reset All Sessions
      </button>
    </div>
  );
}
