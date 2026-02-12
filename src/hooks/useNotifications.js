import { useState, useCallback } from 'react';

/**
 * useNotifications - Hook for browser desktop notifications.
 *
 * The Web Notifications API lets your app show system-level notifications
 * even when the browser tab is in the background. This is perfect for
 * alerting users when a Pomodoro session ends.
 *
 * Important: The user must grant permission before notifications work.
 * We never auto-request — the user clicks a button to opt in.
 */
export function useNotifications() {
  // Check if the browser supports notifications
  const isSupported = typeof window !== 'undefined' && 'Notification' in window;

  // Track the current permission status: 'default', 'granted', or 'denied'
  const [permission, setPermission] = useState(
    isSupported ? Notification.permission : 'denied'
  );

  // Request permission from the user (called when they click "Enable Notifications")
  const requestPermission = useCallback(async () => {
    if (!isSupported) return;
    const result = await Notification.requestPermission();
    setPermission(result);
  }, [isSupported]);

  // Send a notification (only works if permission is 'granted')
  const sendNotification = useCallback((title, options = {}) => {
    if (!isSupported || permission !== 'granted') return;

    new Notification(title, {
      icon: '/vite.svg',
      ...options,
    });
  }, [isSupported, permission]);

  return { isSupported, permission, requestPermission, sendNotification };
}
