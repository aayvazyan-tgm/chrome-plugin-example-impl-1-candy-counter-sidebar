// Property-based tests for Storage Manager
// Uses fast-check for property-based testing

import * as fc from 'fast-check';
import {
  getSettings,
  saveSettings,
  incrementCandy,
  resetCandy,
  DEFAULT_SETTINGS,
  CandyCounterSettings,
  Theme,
} from '../storage';
import { resetMockStorage, setMockStorage } from '../../test-setup';

// Reset mock storage before each test
beforeEach(() => {
  resetMockStorage();
});

// Arbitrary for valid Theme values
const themeArb = fc.constantFrom<Theme>('classic-orange', 'vampire-red', 'witch-purple');

// Arbitrary for valid CandyCounterSettings
const settingsArb = fc.record({
  candyCount: fc.integer({ min: 0, max: 10000 }),
  dailyGoal: fc.integer({ min: 1, max: 1000 }),
  theme: themeArb,
  spookyMode: fc.boolean(),
  username: fc.string({ minLength: 0, maxLength: 50 }),
});

describe('Storage Manager Property Tests', () => {
  // **Feature: trick-or-treat-candy-counter, Property 1: Increment adds exactly one**
  // *For any* candy count value N (where N >= 0), calling the increment operation
  // SHALL result in a candy count of exactly N + 1.
  // **Validates: Requirements 1.1**
  test.each([...Array(100).keys()])(
    'Property 1: Increment adds exactly one (iteration %i)',
    async () => {
      await fc.assert(
        fc.asyncProperty(fc.integer({ min: 0, max: 10000 }), async (startCount) => {
          // Setup: Set initial candy count
          setMockStorage({ candyCounterSettings: { ...DEFAULT_SETTINGS, candyCount: startCount } });

          // Act: Increment candy
          const newCount = await incrementCandy();

          // Assert: New count is exactly startCount + 1
          expect(newCount).toBe(startCount + 1);

          // Verify persisted value
          const settings = await getSettings();
          expect(settings.candyCount).toBe(startCount + 1);
        }),
        { numRuns: 1 }, // We run 100 iterations via test.each
      );
    },
  );

  // **Feature: trick-or-treat-candy-counter, Property 2: Reset always produces zero**
  // *For any* candy count value N (where N >= 0), calling the reset operation
  // SHALL result in a candy count of exactly 0.
  // **Validates: Requirements 1.4**
  test('Property 2: Reset always produces zero', async () => {
    await fc.assert(
      fc.asyncProperty(fc.integer({ min: 0, max: 10000 }), async (startCount) => {
        // Setup: Set initial candy count
        setMockStorage({ candyCounterSettings: { ...DEFAULT_SETTINGS, candyCount: startCount } });

        // Act: Reset candy
        await resetCandy();

        // Assert: Count is exactly 0
        const settings = await getSettings();
        expect(settings.candyCount).toBe(0);
      }),
      { numRuns: 100 },
    );
  });

  // **Feature: trick-or-treat-candy-counter, Property 3: Settings round-trip persistence**
  // *For any* valid CandyCounterSettings object, saving the settings to storage
  // and then retrieving them SHALL return an equivalent settings object with all values preserved.
  // **Validates: Requirements 1.3, 3.1, 3.2, 4.2, 5.1, 5.2, 6.1, 6.2**
  test('Property 3: Settings round-trip persistence', async () => {
    await fc.assert(
      fc.asyncProperty(settingsArb, async (settings: CandyCounterSettings) => {
        // Setup: Start with clean storage
        resetMockStorage();

        // Act: Save settings then retrieve them
        await saveSettings(settings);
        const retrieved = await getSettings();

        // Assert: All values are preserved
        expect(retrieved.candyCount).toBe(settings.candyCount);
        expect(retrieved.dailyGoal).toBe(settings.dailyGoal);
        expect(retrieved.theme).toBe(settings.theme);
        expect(retrieved.spookyMode).toBe(settings.spookyMode);
        expect(retrieved.username).toBe(settings.username);
      }),
      { numRuns: 100 },
    );
  });
});
