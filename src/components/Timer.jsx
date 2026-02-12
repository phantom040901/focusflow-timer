/**
 * Timer Component
 *
 * Displays the countdown timer with a circular progress ring.
 * The ring fills up as time passes, giving a visual sense of progress.
 * Colors change based on the current session type (work/break).
 */

// Helper function: format seconds into MM:SS display
// Example: 1500 seconds → "25:00"
function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  // padStart(2, '0') ensures single digits get a leading zero: 5 → "05"
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// Configuration for colors based on session type
const SESSION_COLORS = {
  work: {
    stroke: '#ef4444',       // Red for work sessions
    bg: 'text-red-500',
    label: 'Focus Time',
  },
  shortBreak: {
    stroke: '#22c55e',       // Green for short breaks
    bg: 'text-green-500',
    label: 'Short Break',
  },
  longBreak: {
    stroke: '#3b82f6',       // Blue for long breaks
    bg: 'text-blue-500',
    label: 'Long Break',
  },
};

export default function Timer({ timeLeft, sessionType, progress }) {
  const colors = SESSION_COLORS[sessionType];

  // SVG circle properties for the progress ring
  const radius = 140;
  const circumference = 2 * Math.PI * radius;
  // strokeDashoffset controls how much of the ring is "filled"
  // As progress goes from 0 to 100, the offset decreases, filling the ring
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      {/* Session type label */}
      <div className={`text-lg font-semibold mb-6 ${colors.bg} tracking-wide uppercase`}>
        {colors.label}
      </div>

      {/* Timer circle with progress ring */}
      <div className="relative w-72 h-72 sm:w-80 sm:h-80">
        {/* SVG for the circular progress ring */}
        <svg className="w-full h-full" viewBox="0 0 320 320">
          {/* Background circle (gray track) */}
          <circle
            cx="160"
            cy="160"
            r={radius}
            fill="none"
            className="stroke-gray-200 dark:stroke-gray-700"
            strokeWidth="8"
          />
          {/* Foreground circle (colored progress) */}
          <circle
            cx="160"
            cy="160"
            r={radius}
            fill="none"
            stroke={colors.stroke}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="progress-ring-circle"
          />
        </svg>

        {/* Timer text overlay (centered on top of the SVG) */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="timer-font text-6xl sm:text-7xl font-bold text-gray-800 dark:text-gray-100">
            {formatTime(timeLeft)}
          </span>
        </div>
      </div>
    </div>
  );
}
