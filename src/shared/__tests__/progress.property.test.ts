// Property-based tests for Progress calculation
// Uses fast-check for property-based testing

import * as fc from 'fast-check';
import { calculateProgress } from '../progress';

describe('Progress Calculation Property Tests', () => {
  // **Feature: trick-or-treat-candy-counter, Property 6: Progress bar calculation**
  // *For any* candy count C (where C >= 0) and daily goal G (where G > 0),
  // the progress percentage SHALL equal min(100, (C / G) * 100).
  // **Validates: Requirements 3.4**
  test('Property 6: Progress bar calculation', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: 10000 }), // candyCount >= 0
        fc.integer({ min: 1, max: 1000 }), // dailyGoal > 0
        (candyCount, dailyGoal) => {
          // Act: Calculate progress
          const progress = calculateProgress(candyCount, dailyGoal);

          // Expected: min(100, (candyCount / dailyGoal) * 100)
          const expected = Math.min(100, (candyCount / dailyGoal) * 100);

          // Assert: Progress equals expected value
          expect(progress).toBeCloseTo(expected, 10);

          // Assert: Progress is always between 0 and 100
          expect(progress).toBeGreaterThanOrEqual(0);
          expect(progress).toBeLessThanOrEqual(100);
        },
      ),
      { numRuns: 100 },
    );
  });

  // Additional property: Progress is capped at 100 when candy exceeds goal
  test('Property 6 (supplemental): Progress caps at 100 when candy exceeds goal', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 1000 }), // dailyGoal > 0
        fc.integer({ min: 1, max: 100 }), // multiplier to exceed goal
        (dailyGoal, multiplier) => {
          // candyCount that exceeds the goal
          const candyCount = dailyGoal * multiplier + dailyGoal;

          // Act: Calculate progress
          const progress = calculateProgress(candyCount, dailyGoal);

          // Assert: Progress is capped at 100
          expect(progress).toBe(100);
        },
      ),
      { numRuns: 100 },
    );
  });
});
