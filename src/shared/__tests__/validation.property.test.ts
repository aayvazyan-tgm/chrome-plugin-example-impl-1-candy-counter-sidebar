// Property-based tests for Validation utilities
// Uses fast-check for property-based testing

import * as fc from 'fast-check';
import { validateGoal } from '../validation';

describe('Validation Property Tests', () => {
  // **Feature: trick-or-treat-candy-counter, Property 5: Goal validation rejects invalid inputs**
  // *For any* input string that represents a non-positive number, a non-integer,
  // or is empty/whitespace, the validateGoal function SHALL return false and prevent saving.
  // **Validates: Requirements 3.3**

  test('Property 5a: validateGoal accepts positive integers', () => {
    fc.assert(
      fc.property(fc.integer({ min: 1, max: 10000 }), (positiveInt) => {
        // Convert to string as validateGoal expects string input
        const result = validateGoal(String(positiveInt));
        expect(result).toBe(true);
      }),
      { numRuns: 100 },
    );
  });

  test('Property 5b: validateGoal rejects non-positive integers (zero and negative)', () => {
    fc.assert(
      fc.property(fc.integer({ min: -10000, max: 0 }), (nonPositive) => {
        const result = validateGoal(String(nonPositive));
        expect(result).toBe(false);
      }),
      { numRuns: 100 },
    );
  });

  test('Property 5c: validateGoal rejects non-integer numbers', () => {
    fc.assert(
      fc.property(
        fc
          .double({ min: 0.001, max: 10000, noNaN: true, noDefaultInfinity: true })
          .filter((n) => !Number.isInteger(n)),
        (nonInteger) => {
          const result = validateGoal(String(nonInteger));
          expect(result).toBe(false);
        },
      ),
      { numRuns: 100 },
    );
  });

  test('Property 5d: validateGoal rejects empty strings', () => {
    const result = validateGoal('');
    expect(result).toBe(false);
  });

  test('Property 5e: validateGoal rejects whitespace-only strings', () => {
    fc.assert(
      fc.property(
        fc
          .array(fc.constantFrom(' ', '\t', '\n', '\r'), { minLength: 1, maxLength: 10 })
          .map((arr) => arr.join('')),
        (whitespace: string) => {
          const result = validateGoal(whitespace);
          expect(result).toBe(false);
        },
      ),
      { numRuns: 100 },
    );
  });

  test('Property 5f: validateGoal rejects non-numeric strings', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1, maxLength: 20 }).filter((s) => {
          // Filter to strings that don't parse as valid numbers
          const trimmed = s.trim();
          return trimmed.length > 0 && Number.isNaN(Number(trimmed));
        }),
        (nonNumeric) => {
          const result = validateGoal(nonNumeric);
          expect(result).toBe(false);
        },
      ),
      { numRuns: 100 },
    );
  });

  test('Property 5g: validateGoal accepts positive integers with surrounding whitespace', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 10000 }),
        fc
          .array(fc.constantFrom(' ', '\t'), { minLength: 0, maxLength: 3 })
          .map((arr) => arr.join('')),
        fc
          .array(fc.constantFrom(' ', '\t'), { minLength: 0, maxLength: 3 })
          .map((arr) => arr.join('')),
        (positiveInt: number, leadingWhitespace: string, trailingWhitespace: string) => {
          const input = `${leadingWhitespace}${positiveInt}${trailingWhitespace}`;
          const result = validateGoal(input);
          expect(result).toBe(true);
        },
      ),
      { numRuns: 100 },
    );
  });
});
