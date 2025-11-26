// Property-based tests for Theme Manager
// Uses fast-check for property-based testing

import * as fc from 'fast-check';
import { applyTheme, applySpookyMode, Theme } from '../theme';

// All theme classes that can be applied
const ALL_THEME_CLASSES = ['theme-classic-orange', 'theme-vampire-red', 'theme-witch-purple'];
const SPOOKY_MODE_CLASS = 'spooky-mode';

// Arbitrary for valid Theme values
const themeArb = fc.constantFrom<Theme>('classic-orange', 'vampire-red', 'witch-purple');

// Reset body classes before each test
beforeEach(() => {
  document.body.className = '';
});

describe('Theme Manager Property Tests', () => {
  // **Feature: trick-or-treat-candy-counter, Property 7: Theme and mode class application**
  // *For any* theme value T and spookyMode boolean S, applying these settings SHALL result in:
  // - The body element having exactly one theme class matching T
  // - The body element having the "spooky-mode" class if and only if S is true
  // **Validates: Requirements 4.3, 5.3, 5.4**

  test('Property 7a: applyTheme results in exactly one theme class', () => {
    fc.assert(
      fc.property(themeArb, (theme: Theme) => {
        // Act: Apply the theme
        applyTheme(theme);

        // Assert: Body has exactly one theme class
        const themeClassesOnBody = ALL_THEME_CLASSES.filter((cls) =>
          document.body.classList.contains(cls),
        );
        expect(themeClassesOnBody).toHaveLength(1);

        // Assert: The theme class matches the applied theme
        const expectedClass = `theme-${theme}`;
        expect(document.body.classList.contains(expectedClass)).toBe(true);
      }),
      { numRuns: 100 },
    );
  });

  test('Property 7b: applyTheme removes previous theme classes', () => {
    fc.assert(
      fc.property(themeArb, themeArb, (firstTheme: Theme, secondTheme: Theme) => {
        // Setup: Apply first theme
        applyTheme(firstTheme);

        // Act: Apply second theme
        applyTheme(secondTheme);

        // Assert: Body has exactly one theme class (the second one)
        const themeClassesOnBody = ALL_THEME_CLASSES.filter((cls) =>
          document.body.classList.contains(cls),
        );
        expect(themeClassesOnBody).toHaveLength(1);

        // Assert: The theme class matches the second applied theme
        const expectedClass = `theme-${secondTheme}`;
        expect(document.body.classList.contains(expectedClass)).toBe(true);
      }),
      { numRuns: 100 },
    );
  });

  test('Property 7c: applySpookyMode adds class if and only if enabled', () => {
    fc.assert(
      fc.property(fc.boolean(), (enabled: boolean) => {
        // Act: Apply spooky mode setting
        applySpookyMode(enabled);

        // Assert: spooky-mode class is present if and only if enabled is true
        expect(document.body.classList.contains(SPOOKY_MODE_CLASS)).toBe(enabled);
      }),
      { numRuns: 100 },
    );
  });

  test('Property 7d: applySpookyMode correctly toggles class', () => {
    fc.assert(
      fc.property(fc.boolean(), fc.boolean(), (firstState: boolean, secondState: boolean) => {
        // Setup: Apply first state
        applySpookyMode(firstState);

        // Act: Apply second state
        applySpookyMode(secondState);

        // Assert: spooky-mode class reflects the second state
        expect(document.body.classList.contains(SPOOKY_MODE_CLASS)).toBe(secondState);
      }),
      { numRuns: 100 },
    );
  });

  test('Property 7e: Theme and spooky mode are independent', () => {
    fc.assert(
      fc.property(themeArb, fc.boolean(), (theme: Theme, spookyEnabled: boolean) => {
        // Act: Apply both theme and spooky mode
        applyTheme(theme);
        applySpookyMode(spookyEnabled);

        // Assert: Theme class is correct
        const expectedThemeClass = `theme-${theme}`;
        expect(document.body.classList.contains(expectedThemeClass)).toBe(true);

        // Assert: Exactly one theme class
        const themeClassesOnBody = ALL_THEME_CLASSES.filter((cls) =>
          document.body.classList.contains(cls),
        );
        expect(themeClassesOnBody).toHaveLength(1);

        // Assert: Spooky mode class reflects the setting
        expect(document.body.classList.contains(SPOOKY_MODE_CLASS)).toBe(spookyEnabled);
      }),
      { numRuns: 100 },
    );
  });
});
