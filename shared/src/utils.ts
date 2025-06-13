// Utility functions for date formatting and data manipulation

/**
 * Format a date string into a more readable format (e.g., "Jun 10, 2025")
 */
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

/**
 * Format a percentage value (e.g., 0.0543 to "5.4%")
 */
export const formatPercentage = (value: number): string => {
  return `${(value * 100).toFixed(1)}%`;
};

/**
 * Calculate average value from an array of numbers
 */
export const calculateAverage = (values: number[]): number => {
  if (values.length === 0) return 0;
  const sum = values.reduce((acc, val) => acc + val, 0);
  return sum / values.length;
};

/**
 * Calculate percentage change between two values
 */
export const calculatePercentageChange = (current: number, previous: number): number => {
  if (previous === 0) return 0;
  return (current - previous) / previous;
};

/**
 * Generate a random ID (for client-side use)
 */
export const generateId = (): string => {
  return Math.random().toString(36).substring(2, 15);
};
