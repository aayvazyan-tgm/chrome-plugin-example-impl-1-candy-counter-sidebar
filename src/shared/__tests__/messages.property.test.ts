// Property-based tests for Message Manager
// Uses fast-check for property-based testing

import * as fc from 'fast-check';
import { getMessage, getGreeting } from '../messages';

describe('Message Manager Property Tests', () => {
  // **Feature: trick-or-treat-candy-counter, Property 4: Message threshold mapping**
  // *For any* candy count value N (where N >= 0), the getMessage function SHALL return:
  // - "Your cauldron is empty... 🎃" when N = 0
  // - "A modest haul, young witch!" when 1 <= N <= 5
  // - "The spirits are pleased! 👻" when 6 <= N <= 15
  // - "LEGENDARY CANDY HOARDER 💀" when N >= 16
  // **Validates: Requirements 2.1, 2.2, 2.3, 2.4**
  describe('Property 4: Message threshold mapping', () => {
    test('returns empty cauldron message when count is 0', () => {
      expect(getMessage(0)).toBe('Your cauldron is empty... 🎃');
    });

    test('returns modest haul message for counts 1-5', () => {
      fc.assert(
        fc.property(fc.integer({ min: 1, max: 5 }), (count) => {
          expect(getMessage(count)).toBe('A modest haul, young witch!');
        }),
        { numRuns: 100 },
      );
    });

    test('returns spirits pleased message for counts 6-15', () => {
      fc.assert(
        fc.property(fc.integer({ min: 6, max: 15 }), (count) => {
          expect(getMessage(count)).toBe('The spirits are pleased! 👻');
        }),
        { numRuns: 100 },
      );
    });

    test('returns legendary hoarder message for counts 16+', () => {
      fc.assert(
        fc.property(fc.integer({ min: 16, max: 10000 }), (count) => {
          expect(getMessage(count)).toBe('LEGENDARY CANDY HOARDER 💀');
        }),
        { numRuns: 100 },
      );
    });

    test('all non-negative counts map to exactly one valid message', () => {
      const validMessages = [
        'Your cauldron is empty... 🎃',
        'A modest haul, young witch!',
        'The spirits are pleased! 👻',
        'LEGENDARY CANDY HOARDER 💀',
      ];

      fc.assert(
        fc.property(fc.integer({ min: 0, max: 10000 }), (count) => {
          const message = getMessage(count);
          expect(validMessages).toContain(message);
        }),
        { numRuns: 100 },
      );
    });
  });

  // **Feature: trick-or-treat-candy-counter, Property 8: Personalized greeting contains username**
  // *For any* non-empty username string U, the getGreeting function SHALL return
  // a string that contains U as a substring.
  // **Validates: Requirements 6.3**
  describe('Property 8: Personalized greeting contains username', () => {
    test('greeting contains username when username is non-empty', () => {
      fc.assert(
        fc.property(
          fc.string({ minLength: 1, maxLength: 50 }).filter((s) => s.trim().length > 0),
          (username) => {
            const greeting = getGreeting(username);
            expect(greeting).toContain(username);
          },
        ),
        { numRuns: 100 },
      );
    });

    test('greeting is generic when username is null', () => {
      const greeting = getGreeting(null);
      expect(greeting).toBe('Welcome, trick-or-treater! 🎃');
    });

    test('greeting is generic when username is empty string', () => {
      const greeting = getGreeting('');
      expect(greeting).toBe('Welcome, trick-or-treater! 🎃');
    });

    test('greeting is generic when username is only whitespace', () => {
      fc.assert(
        fc.property(
          fc
            .array(fc.constantFrom(' ', '\t', '\n'), { minLength: 1, maxLength: 20 })
            .map((arr) => arr.join('')),
          (whitespaceOnly: string) => {
            const greeting = getGreeting(whitespaceOnly);
            expect(greeting).toBe('Welcome, trick-or-treater! 🎃');
          },
        ),
        { numRuns: 100 },
      );
    });
  });
});
