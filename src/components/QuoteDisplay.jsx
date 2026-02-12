import { useState, useEffect } from 'react';
import { getRandomQuote } from '../data/quotes';

/**
 * QuoteDisplay Component
 *
 * Shows a random motivational quote during work sessions.
 * The quote changes each time a new work session starts.
 * Hidden during breaks — you deserve a mental rest too!
 */
export default function QuoteDisplay({ sessionType }) {
  const [quote, setQuote] = useState(getRandomQuote);

  // Pick a new random quote every time we enter a work session
  useEffect(() => {
    if (sessionType === 'work') {
      setQuote(getRandomQuote());
    }
  }, [sessionType]);

  // Only show during work sessions
  if (sessionType !== 'work') return null;

  return (
    <div className="mt-5 px-4 py-3 bg-gradient-to-r from-amber-50 to-orange-50
      dark:from-amber-950/20 dark:to-orange-950/20 rounded-xl border
      border-amber-100 dark:border-amber-900/30">
      <p className="text-sm text-gray-600 dark:text-gray-400 italic text-center leading-relaxed">
        &ldquo;{quote.text}&rdquo;
      </p>
      <p className="text-xs text-gray-400 dark:text-gray-500 text-center mt-1.5">
        — {quote.author}
      </p>
    </div>
  );
}
