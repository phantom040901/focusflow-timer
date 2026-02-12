import { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../utils/storageKeys';

/**
 * AppContext — Global State for the App
 *
 * React Context lets us share state across many components without
 * having to pass props down through every level ("prop drilling").
 *
 * This context provides:
 * - theme: 'light' or 'dark' (persisted to localStorage)
 * - tasks: array of task objects (persisted to localStorage)
 * - stats: session history and totals (persisted to localStorage)
 *
 * How to use in any component:
 *   const { theme, setTheme } = useApp();
 */

// 1. Create the context (starts as null, gets a value from the Provider)
const AppContext = createContext(null);

// 2. The Provider component wraps the app and supplies the shared state
export function AppProvider({ children }) {
  // Each piece of global state uses useLocalStorage so it persists
  const [theme, setTheme] = useLocalStorage(STORAGE_KEYS.THEME, 'light');

  const [tasks, setTasks] = useLocalStorage(STORAGE_KEYS.TASKS, []);

  const [stats, setStats] = useLocalStorage(STORAGE_KEYS.STATS, {
    daily: {},
    totalSessions: 0,
    totalFocusTime: 0, // in minutes
  });

  // Bundle everything into one object to pass to consumers
  const value = {
    theme,
    setTheme,
    tasks,
    setTasks,
    stats,
    setStats,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// 3. Custom hook for easy access — use this instead of useContext(AppContext)
export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used inside an <AppProvider>');
  }
  return context;
}
