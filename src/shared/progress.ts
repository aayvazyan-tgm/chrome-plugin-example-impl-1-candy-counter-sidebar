// Progress calculation utilities for Trick or Treat Candy Counter
// Calculates progress percentage toward daily goal

/**
 * Calculates progress percentage toward the daily goal.
 * Progress is calculated as (candyCount / dailyGoal) * 100, capped at 100%.
 *
 * @param candyCount - The current candy count (must be >= 0)
 * @param dailyGoal - The target daily goal (must be > 0)
 * @returns Progress percentage between 0 and 100
 *
 * Requirements: 3.4
 */
export function calculateProgress(candyCount: number, dailyGoal: number): number {
  // Guard against invalid inputs
  if (dailyGoal <= 0) {
    return 0;
  }

  if (candyCount < 0) {
    return 0;
  }

  const progress = (candyCount / dailyGoal) * 100;

  // Cap at 100%
  return Math.min(100, progress);
}
