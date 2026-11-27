/**
 * Format a number as Indian Rupee string.
 * Example: 88860 → "Rs 88,860"
 */
export function formatINR(amount) {
  return 'Rs ' + amount.toLocaleString('en-IN');
}

/**
 * Format an ISO date string as a human-readable date.
 * Example: "2026-11-02" → "02 Nov 2026"
 */
export function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}
