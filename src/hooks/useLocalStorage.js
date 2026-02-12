import { useState, useCallback } from 'react';

/**
 * useLocalStorage - A custom hook that works like useState but also
 * saves the value to localStorage so it persists across page refreshes.
 *
 * How it works:
 * 1. On first render, it checks localStorage for an existing value.
 * 2. If found, it uses that value as the initial state.
 * 3. If not found, it falls back to the provided `initialValue`.
 * 4. Every time you call the setter, it updates both React state AND localStorage.
 *
 * @param {string} key - The localStorage key to store the value under
 * @param {*} initialValue - The default value if nothing is in localStorage
 * @returns {[*, Function]} - A tuple of [currentValue, setterFunction]
 */
export function useLocalStorage(key, initialValue) {
  // Initialize state — this function only runs once on the first render
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      // If there's data in localStorage, parse and return it
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      // If localStorage is unavailable (e.g., private browsing), use the default
      console.error(`Error loading "${key}" from localStorage:`, error);
      return initialValue;
    }
  });

  // Wrapped setter that also writes to localStorage
  const setValue = useCallback((value) => {
    try {
      // Support functional updates like setState(prev => prev + 1)
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error saving "${key}" to localStorage:`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setValue];
}
