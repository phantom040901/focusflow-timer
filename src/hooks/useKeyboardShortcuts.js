import { useEffect } from 'react';

/**
 * useKeyboardShortcuts - Hook for registering global keyboard shortcuts.
 *
 * Takes an object where keys are keyboard key names and values are
 * callback functions to run when that key is pressed.
 *
 * Important: Shortcuts are automatically disabled when the user is
 * typing in an input or textarea (so pressing Space doesn't pause
 * the timer while you're writing a task name).
 *
 * Example usage:
 *   useKeyboardShortcuts({
 *     ' ': () => toggleTimer(),    // Space bar
 *     'r': () => resetTimer(),     // R key
 *   });
 */
export function useKeyboardShortcuts(shortcuts) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      // Don't trigger shortcuts when user is typing in an input field
      const tag = event.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        return;
      }

      const key = event.key.toLowerCase();

      // Special handling for space bar — event.key is literally ' '
      const shortcutKey = event.key === ' ' ? ' ' : key;

      if (shortcuts[shortcutKey]) {
        event.preventDefault(); // Prevent default browser behavior (e.g., scrolling on Space)
        shortcuts[shortcutKey]();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [shortcuts]);
}
