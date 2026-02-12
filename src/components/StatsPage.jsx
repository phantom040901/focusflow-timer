import { useApp } from '../context/AppContext';
import { getWeekDates, formatMinutes } from '../utils/statsHelpers';

/**
 * StatsPage Component
 *
 * A modal overlay that shows productivity statistics:
 * - Summary cards: total sessions, this week's count, total focus time
 * - A simple horizontal bar chart showing daily sessions for the last 7 days
 * - Weekly focus time total
 *
 * Opens as a fullscreen overlay (modal) and closes with the X button
 * or by pressing Escape (handled in App.jsx via keyboard shortcuts).
 */
export default function StatsPage({ onClose }) {
  const { stats } = useApp();
  const weekDates = getWeekDates();

  // Build weekly data array from stats
  const weeklyData = weekDates.map(date => ({
    date,
    sessions: stats.daily[date]?.sessions || 0,
    focusTime: stats.daily[date]?.focusTime || 0,
  }));

  const weekTotal = weeklyData.reduce((sum, day) => sum + day.sessions, 0);
  const weekFocusTime = weeklyData.reduce((sum, day) => sum + day.focusTime, 0);

  // Find the max sessions in the week for scaling the bar chart
  const maxSessions = Math.max(...weeklyData.map(d => d.sessions), 1);

  return (
    // Backdrop overlay
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center
        justify-center p-4 z-50"
      onClick={onClose} // Click outside to close
    >
      {/* Modal card — stop click propagation so clicking inside doesn't close */}
      <div
        className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl
          p-6 sm:p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
            {/* Chart icon */}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            Your Statistics
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300
              transition-colors cursor-pointer p-1"
            aria-label="Close statistics"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="p-3 bg-red-50 dark:bg-red-950/20 rounded-xl text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">All Time</p>
            <p className="text-2xl font-bold text-red-600 dark:text-red-400">
              {stats.totalSessions || 0}
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500">sessions</p>
          </div>
          <div className="p-3 bg-blue-50 dark:bg-blue-950/20 rounded-xl text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">This Week</p>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {weekTotal}
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500">sessions</p>
          </div>
          <div className="p-3 bg-green-50 dark:bg-green-950/20 rounded-xl text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Focus Time</p>
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">
              {formatMinutes(stats.totalFocusTime || 0)}
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500">total</p>
          </div>
        </div>

        {/* Weekly Bar Chart */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold mb-3 text-gray-600 dark:text-gray-400">
            Last 7 Days
          </h3>
          <div className="space-y-2">
            {weeklyData.map(day => {
              const barWidth = maxSessions > 0
                ? Math.max((day.sessions / maxSessions) * 100, day.sessions > 0 ? 8 : 0)
                : 0;
              const dayName = new Date(day.date + 'T12:00:00').toLocaleDateString('en-US', {
                weekday: 'short',
              });
              const isToday = day.date === new Date().toISOString().split('T')[0];

              return (
                <div key={day.date} className="flex items-center gap-2">
                  <span className={`text-xs w-8 text-right shrink-0 ${
                    isToday
                      ? 'font-bold text-gray-800 dark:text-gray-200'
                      : 'text-gray-400 dark:text-gray-500'
                  }`}>
                    {dayName}
                  </span>
                  <div className="flex-1 bg-gray-100 dark:bg-gray-800 rounded-full h-7 overflow-hidden">
                    {day.sessions > 0 ? (
                      <div
                        className="h-full bg-gradient-to-r from-red-400 to-red-500
                          dark:from-red-500 dark:to-red-600 rounded-full
                          flex items-center justify-end pr-2 transition-all duration-500"
                        style={{ width: `${barWidth}%` }}
                      >
                        <span className="text-xs text-white font-semibold">
                          {day.sessions}
                        </span>
                      </div>
                    ) : null}
                  </div>
                  <span className="text-xs text-gray-400 dark:text-gray-500 w-12 text-right">
                    {day.focusTime > 0 ? formatMinutes(day.focusTime) : '—'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Weekly focus time summary */}
        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50
          dark:from-purple-950/20 dark:to-pink-950/20 rounded-xl text-center">
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
            Total Focus This Week
          </p>
          <p className="text-xl font-bold text-purple-600 dark:text-purple-400">
            {formatMinutes(weekFocusTime)}
          </p>
        </div>
      </div>
    </div>
  );
}
