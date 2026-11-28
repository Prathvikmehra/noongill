// This file formats currency values in Indian Rupees and parses user currency inputs.
// It uses standard JavaScript string manipulation and en-IN locale formatting.
// It is used by case forms, money trackers, and case detail headers.

// Examples:
// showRupees(100000) -> '₹1,00,000'
// showRupees(null) -> ''
// parseAmount('₹ 1,50,000') -> 150000
// parseAmount('abc') -> null

export function showRupees(n) {
  // Never invent ₹0 when a number is missing or invalid
  if (n === null || n === undefined || n === '' || typeof n === 'boolean') {
    return '';
  }
  const num = Number(n);
  if (isNaN(num)) return '';
  return `₹${num.toLocaleString('en-IN')}`;
}

export function parseAmount(text) {
  if (typeof text !== 'string') {
    if (typeof text === 'number' && !isNaN(text)) return text;
    return null;
  }
  // Strip Rupee symbol, commas, and all whitespaces
  const cleaned = text.replace(/[₹,\s]/g, '');
  if (!cleaned) return null;
  const num = Number(cleaned);
  return isNaN(num) || num < 0 ? null : num;
}
