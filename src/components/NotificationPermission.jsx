import { useNotifications } from '../hooks/useNotifications';

/**
 * NotificationPermission Component
 *
 * A small banner that asks the user to enable desktop notifications.
 * Only shows when permission hasn't been asked yet ('default' state).
 * Disappears once the user grants or denies permission.
 */
export default function NotificationPermission() {
  const { isSupported, permission, requestPermission } = useNotifications();

  // Don't show if notifications aren't supported or permission is already decided
  if (!isSupported || permission !== 'default') return null;

  return (
    <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl
      border border-blue-200 dark:border-blue-800 flex items-center gap-3">
      {/* Bell icon */}
      <svg className="w-5 h-5 text-blue-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>

      <div className="flex-1">
        <p className="text-sm text-blue-800 dark:text-blue-300">
          Get notified when sessions end
        </p>
      </div>

      <button
        onClick={requestPermission}
        className="text-xs px-3 py-1.5 bg-blue-500 text-white rounded-lg
          hover:bg-blue-600 transition-colors font-medium cursor-pointer shrink-0"
      >
        Enable
      </button>
    </div>
  );
}
