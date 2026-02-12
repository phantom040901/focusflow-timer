/**
 * SessionCounter Component
 *
 * Shows how many Pomodoro sessions have been completed and the current
 * position within the 4-session cycle using dot indicators.
 *
 * The dots represent the 4 pomodoros in one cycle:
 * - Filled dot = completed in this cycle
 * - Empty dot = not yet done
 */

// Colors that match the session type theme
const DOT_COLORS = {
  work: { filled: 'bg-red-500', empty: 'bg-red-200 dark:bg-red-900/40' },
  shortBreak: { filled: 'bg-green-500', empty: 'bg-green-200 dark:bg-green-900/40' },
  longBreak: { filled: 'bg-blue-500', empty: 'bg-blue-200 dark:bg-blue-900/40' },
};

export default function SessionCounter({ completedSessions, currentPomodoro, sessionType }) {
  const colors = DOT_COLORS[sessionType];

  // Calculate how many dots in the current cycle are "done"
  // If we're on pomodoro 3, that means 2 are done (pomodoros 1 and 2)
  const completedInCycle = currentPomodoro - 1;

  return (
    <div className="flex flex-col items-center gap-3 mt-8">
      {/* Cycle progress dots */}
      <div className="flex gap-2 items-center">
        {[0, 1, 2, 3].map((index) => (
          <div
            key={index}
            className={`w-3.5 h-3.5 rounded-full transition-all duration-300 ${
              index < completedInCycle ? colors.filled : colors.empty
            }`}
          />
        ))}
      </div>

      {/* Total completed count */}
      <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">
        {completedSessions} {completedSessions === 1 ? 'session' : 'sessions'} completed
      </p>
    </div>
  );
}
