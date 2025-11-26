// Popup Controller for Trick or Treat Candy Counter
// Orchestrates the popup dashboard functionality

import { getMessage, getGreeting } from '../shared/messages';
import { calculateProgress } from '../shared/progress';
import { getSettings, incrementCandy, resetCandy, CandyCounterSettings } from '../shared/storage';
import { applyTheme, applySpookyMode } from '../shared/theme';

// DOM element references
let candyCountEl: HTMLElement | null;
let spookyMessageEl: HTMLElement | null;
let greetingEl: HTMLElement | null;
let progressBarEl: HTMLElement | null;
let incrementBtn: HTMLButtonElement | null;
let resetBtn: HTMLButtonElement | null;

/**
 * Updates the display with current settings
 */
function updateDisplay(settings: CandyCounterSettings): void {
  // Update candy count
  if (candyCountEl) {
    candyCountEl.textContent = settings.candyCount.toString();
  }

  // Update spooky message based on count
  if (spookyMessageEl) {
    spookyMessageEl.textContent = getMessage(settings.candyCount);
  }

  // Update greeting
  if (greetingEl) {
    greetingEl.textContent = getGreeting(settings.username);
  }

  // Update progress bar
  if (progressBarEl) {
    const progress = calculateProgress(settings.candyCount, settings.dailyGoal);
    progressBarEl.style.width = `${progress}%`;
  }

  // Apply theme and spooky mode
  applyTheme(settings.theme);
  applySpookyMode(settings.spookyMode);
}

/**
 * Handles the increment button click
 */
async function handleIncrement(): Promise<void> {
  const newCount = await incrementCandy();
  const settings = await getSettings();
  settings.candyCount = newCount;
  updateDisplay(settings);
}

/**
 * Handles the reset button click
 */
async function handleReset(): Promise<void> {
  await resetCandy();
  const settings = await getSettings();
  updateDisplay(settings);
}

/**
 * Initializes the popup with stored settings
 */
async function initialize(): Promise<void> {
  // Get DOM elements
  candyCountEl = document.getElementById('candy-count');
  spookyMessageEl = document.getElementById('spooky-message');
  greetingEl = document.getElementById('greeting');
  progressBarEl = document.getElementById('progress-bar');
  incrementBtn = document.getElementById('increment-btn') as HTMLButtonElement | null;
  resetBtn = document.getElementById('reset-btn') as HTMLButtonElement | null;

  // Wire up button handlers
  if (incrementBtn) {
    incrementBtn.addEventListener('click', () => {
      void handleIncrement();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      void handleReset();
    });
  }

  // Load and display settings
  const settings = await getSettings();
  updateDisplay(settings);
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  void initialize();
});

// Export for testing
export { initialize, handleIncrement, handleReset, updateDisplay };
