/**
 * Stats Helper Functions
 *
 * Utility functions for calculating and formatting statistics data.
 * Used by the StatsPage component and the useTimer hook.
 */

// Get today's date as a YYYY-MM-DD string (used as a key in the stats object)
export function getTodayKey() {
  return new Date().toISOString().split('T')[0];
}

// Get an array of the last 7 days as YYYY-MM-DD strings
export function getWeekDates() {
  const dates = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    dates.push(date.toISOString().split('T')[0]);
  }
  return dates;
}

// Format a number of minutes into a human-readable string
// Examples: 45 → "45m", 90 → "1h 30m", 0 → "0m"
export function formatMinutes(minutes) {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins}m`;
  return `${hours}h ${mins}m`;
}
