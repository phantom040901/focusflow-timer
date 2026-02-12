/**
 * Settings Component
 *
 * Allows users to customize the duration of work sessions, short breaks,
 * and long breaks. The settings panel slides open/closed with a toggle button.
 *
 * Duration changes only take effect on the current session if the timer
 * is not running (handled by the useTimer hook).
 */
import { useState } from 'react';

export default function Settings({ settings, onSettingsChange, sessionType }) {
  // Controls whether the settings panel is visible
  const [isOpen, setIsOpen] = useState(false);

  // Handle changes to any of the duration inputs
  // `field` is one of: 'workDuration', 'shortBreakDuration', 'longBreakDuration'
  const handleChange = (field, value) => {
    // Parse the input value as a number, minimum of 1 minute
    const numValue = Math.max(1, parseInt(value) || 1);
    // Spread the existing settings and override the changed field
    onSettingsChange({ ...settings, [field]: numValue });
  };

  // Determine accent color based on session type
  const accentColors = {
    work: 'border-red-300 focus:border-red-500 focus:ring-red-200',
    shortBreak: 'border-green-300 focus:border-green-500 focus:ring-green-200',
    longBreak: 'border-blue-300 focus:border-blue-500 focus:ring-blue-200',
  };
  const inputAccent = accentColors[sessionType];

  return (
    <div className="w-full max-w-sm mx-auto mt-6">
      {/* Toggle button to show/hide settings */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 mx-auto text-gray-400 hover:text-gray-600
          dark:hover:text-gray-300 transition-colors duration-200 text-sm font-medium cursor-pointer"
      >
        {/* Gear icon (SVG) */}
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
        {isOpen ? 'Hide Settings' : 'Settings'}
      </button>

      {/* Settings panel (conditionally rendered) */}
      {isOpen && (
        <div className="mt-4 p-5 bg-white dark:bg-gray-800/60 rounded-2xl shadow-sm
          border border-gray-100 dark:border-gray-700 space-y-4">
          {/* Each setting is a labeled number input */}
          <div className="flex items-center justify-between">
            <label className="text-sm text-gray-600 dark:text-gray-300 font-medium">
              Work Duration
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="1"
                max="60"
                value={settings.workDuration}
                onChange={(e) => handleChange('workDuration', e.target.value)}
                className={`w-16 px-2 py-1 text-center border rounded-lg text-sm
                  dark:bg-gray-700/50 dark:text-gray-100 dark:border-gray-600
                  focus:outline-none focus:ring-2 ${inputAccent}`}
              />
              <span className="text-xs text-gray-400 dark:text-gray-500">min</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <label className="text-sm text-gray-600 dark:text-gray-300 font-medium">
              Short Break
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="1"
                max="30"
                value={settings.shortBreakDuration}
                onChange={(e) => handleChange('shortBreakDuration', e.target.value)}
                className={`w-16 px-2 py-1 text-center border rounded-lg text-sm
                  dark:bg-gray-700/50 dark:text-gray-100 dark:border-gray-600
                  focus:outline-none focus:ring-2 ${inputAccent}`}
              />
              <span className="text-xs text-gray-400 dark:text-gray-500">min</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <label className="text-sm text-gray-600 dark:text-gray-300 font-medium">
              Long Break
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="1"
                max="60"
                value={settings.longBreakDuration}
                onChange={(e) => handleChange('longBreakDuration', e.target.value)}
                className={`w-16 px-2 py-1 text-center border rounded-lg text-sm
                  dark:bg-gray-700/50 dark:text-gray-100 dark:border-gray-600
                  focus:outline-none focus:ring-2 ${inputAccent}`}
              />
              <span className="text-xs text-gray-400 dark:text-gray-500">min</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
