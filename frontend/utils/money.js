// This file formats currency values in Indian Rupees and parses user currency inputs.
// It uses standard JavaScript string manipulation and en-IN locale formatting.
// It is used by case forms, money trackers, and case detail headers.

// Examples:
// showRupees(100000) -> '₹1,00,000'
// showRupees(null) -> ''
// parseAmount('Rs. 1,500') -> 1500
// parseAmount('INR 99') -> 99
// parseAmount('abc') -> null

export function showRupees(n) {
  // Never invent ₹0 when a number is missing or invalid
  if (n === null || n === undefined || n === '' || typeof n === 'boolean') {
    return '';
  }
  const num = Number(n);
  if (!Number.isFinite(num)) return '';
  return `₹${num.toLocaleString('en-IN')}`;
}

export function parseAmount(text) {
  if (typeof text !== 'string') {
    if (typeof text === 'number' && Number.isFinite(text) && text >= 0) {
      return text;
    }
    return null;
  }
  // Strip currency prefixes (Rs., Rs, INR, ₹), commas, and spaces
  const cleaned = text.replace(/rs\.?|inr|[₹,\s]/gi, '');
  if (!cleaned) return null;
  const num = Number(cleaned);
  return !Number.isFinite(num) || num < 0 ? null : num;
}
