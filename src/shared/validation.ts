// Validation utilities for Trick or Treat Candy Counter
// Handles input validation for user-configurable settings

/**
 * Validates that a goal input is a positive integer.
 * Rejects non-positive numbers, non-integers, empty strings, and whitespace-only strings.
 *
 * @param value - The input string to validate
 * @returns true if the value represents a valid positive integer, false otherwise
 *
 * Requirements: 3.3
 */
export function validateGoal(value: string): boolean {
  // Reject empty or whitespace-only strings
  if (!value || value.trim().length === 0) {
    return false;
  }

  // Parse the trimmed value as a number
  const trimmed = value.trim();
  const parsed = Number(trimmed);

  // Reject NaN (non-numeric input)
  if (Number.isNaN(parsed)) {
    return false;
  }

  // Reject non-integers
  if (!Number.isInteger(parsed)) {
    return false;
  }

  // Reject non-positive integers (zero and negative)
  if (parsed <= 0) {
    return false;
  }

  return true;
}
