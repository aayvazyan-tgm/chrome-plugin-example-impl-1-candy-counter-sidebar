// Sidebar Controller for Trick or Treat Candy Counter
// Orchestrates the sidebar panel functionality

import { getMessage, getGreeting } from '../shared/messages';
import { calculateProgress } from '../shared/progress';
import { getSettings, incrementCandy, resetCandy, CandyCounterSettings } from '../shared/storage';
import { applyTheme, applySpookyMode } from '../shared/theme';

// DOM element references
let candyCountEl: HTMLElement | null;
let incrementBtn: HTMLButtonElement | null;
let resetBtn: HTMLButtonElement | null;
let progressBar: HTMLElement | null;
let spookyMessageEl: HTMLElement | null;
let greetingEl: HTMLElement | null;
let optionsLink: HTMLAnchorElement | null;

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

  // Update progress bar
  if (progressBar) {
    const progress = calculateProgress(settings.candyCount, settings.dailyGoal);
    progressBar.style.width = `${progress}%`;
  }

  // Update greeting
  if (greetingEl) {
    greetingEl.textContent = getGreeting(settings.username);
  }
}

/**
 * Handles the increment button click
 */
async function handleIncrement(): Promise<void> {
  const newCount = await incrementCandy();
  const settings = await getSettings();
  updateDisplay({ ...settings, candyCount: newCount });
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
 * Opens the options page
 */
function handleOptionsClick(e: Event): void {
  e.preventDefault();
  void chrome.runtime.openOptionsPage();
}

/**
 * Initializes the sidebar with stored settings
 */
async function initialize(): Promise<void> {
  // Get DOM elements
  candyCountEl = document.getElementById('candy-count');
  incrementBtn = document.getElementById('increment-btn') as HTMLButtonElement | null;
  resetBtn = document.getElementById('reset-btn') as HTMLButtonElement | null;
  progressBar = document.getElementById('progress-bar');
  spookyMessageEl = document.getElementById('spooky-message');
  greetingEl = document.getElementById('greeting');
  optionsLink = document.getElementById('options-link') as HTMLAnchorElement | null;

  // Load settings and update display
  const settings = await getSettings();
  updateDisplay(settings);

  // Apply theme and spooky mode
  applyTheme(settings.theme);
  applySpookyMode(settings.spookyMode);

  // Wire up event listeners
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

  if (optionsLink) {
    optionsLink.addEventListener('click', handleOptionsClick);
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  void initialize();
});

// Export for testing
export { initialize, updateDisplay, handleIncrement, handleReset };
