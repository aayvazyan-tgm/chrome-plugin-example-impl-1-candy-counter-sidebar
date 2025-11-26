// Theme Manager for Trick or Treat Candy Counter
// Applies theme classes to the document body

import { Theme } from './storage';

// Re-export Theme type for convenience
export type { Theme };

// All available theme CSS classes
const THEME_CLASSES = ['theme-classic-orange', 'theme-vampire-red', 'theme-witch-purple'] as const;

// Spooky mode CSS class
const SPOOKY_MODE_CLASS = 'spooky-mode';

/**
 * Applies the specified theme by adding the corresponding CSS class to the body element.
 * Removes any previously applied theme classes first.
 *
 * @param theme - The theme to apply
 *
 * Requirements: 4.3
 */
export function applyTheme(theme: Theme): void {
  const body = document.body;

  // Remove all existing theme classes
  THEME_CLASSES.forEach((cls) => {
    body.classList.remove(cls);
  });

  // Add the new theme class
  const themeClass = `theme-${theme}`;
  body.classList.add(themeClass);
}

/**
 * Toggles the spooky-mode CSS class on the body element.
 *
 * @param enabled - Whether spooky mode should be enabled
 *
 * Requirements: 5.3, 5.4
 */
export function applySpookyMode(enabled: boolean): void {
  const body = document.body;

  if (enabled) {
    body.classList.add(SPOOKY_MODE_CLASS);
  } else {
    body.classList.remove(SPOOKY_MODE_CLASS);
  }
}
