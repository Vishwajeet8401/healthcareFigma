/**
 * Format a number with comma separators
 * @param value - The number to format
 * @returns Formatted string with commas
 */
export function formatNumber(value: number): string {
  return value.toLocaleString('en-IN');
}

/**
 * Format currency with rupee symbol and comma separators
 * @param value - The amount to format
 * @param decimals - Number of decimal places (default: 0)
 * @returns Formatted currency string
 */
export function formatCurrency(value: number, decimals: number = 0): string {
  return `₹${value.toLocaleString('en-IN', { 
    minimumFractionDigits: decimals, 
    maximumFractionDigits: decimals 
  })}`;
}

/**
 * Format currency in abbreviated form (K, L, Cr)
 * @param value - The amount to format
 * @param decimals - Number of decimal places (default: 1)
 * @returns Formatted abbreviated currency string
 */
export function formatCurrencyAbbreviated(value: number, decimals: number = 1): string {
  if (value >= 10000000) { // 1 Crore
    return `₹${(value / 10000000).toFixed(decimals)}Cr`;
  } else if (value >= 100000) { // 1 Lakh
    return `₹${(value / 100000).toFixed(decimals)}L`;
  } else if (value >= 1000) { // 1 Thousand
    return `₹${(value / 1000).toFixed(decimals)}K`;
  }
  return formatCurrency(value, decimals);
}
