/**
 * KeyboardShortcutsHelp Component
 *
 * A modal that shows all available keyboard shortcuts.
 * Opens when the user presses '?' or clicks the keyboard icon.
 */

// All the shortcuts and their descriptions
const SHORTCUTS = [
  { key: 'Space', action: 'Start / Pause timer' },
  { key: 'R', action: 'Reset current session' },
  { key: 'T', action: 'Toggle dark mode' },
  { key: 'H', action: 'Open statistics' },
  { key: '?', action: 'Show this help' },
  { key: 'Esc', action: 'Close modals' },
];

export default function KeyboardShortcutsHelp({ onClose }) {
  return (
    // Backdrop
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center
        justify-center p-4 z-50"
      onClick={onClose}
    >
      {/* Modal card */}
      <div
        className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-6 max-w-sm w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-5">
          <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
            {/* Keyboard icon */}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
            Keyboard Shortcuts
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300
              cursor-pointer p-1"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-2.5">
          {SHORTCUTS.map(({ key, action }) => (
            <div key={key} className="flex justify-between items-center">
              <span className="text-sm text-gray-600 dark:text-gray-400">{action}</span>
              <kbd className="px-2.5 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg
                text-xs font-mono font-medium border border-gray-200 dark:border-gray-700
                text-gray-700 dark:text-gray-300 min-w-[2.5rem] text-center">
                {key}
              </kbd>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
