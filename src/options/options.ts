import { getSettings, saveSettings, Theme } from '../shared/storage';
import { applyTheme, applySpookyMode } from '../shared/theme';
import { validateGoal } from '../shared/validation';

// DOM Elements
let dailyGoalInput: HTMLInputElement;
let themeSelect: HTMLSelectElement;
let spookyModeCheckbox: HTMLInputElement;
let usernameInput: HTMLInputElement;
let confirmationEl: HTMLElement;
let goalErrorEl: HTMLElement;
let settingsForm: HTMLFormElement;

// Confirmation timeout handle
let confirmationTimeout: ReturnType<typeof setTimeout> | null = null;

/**
 * Initializes the options page by loading settings and setting up event listeners
 */
async function initialize(): Promise<void> {
  // Get DOM elements
  dailyGoalInput = document.getElementById('daily-goal') as HTMLInputElement;
  themeSelect = document.getElementById('theme-select') as HTMLSelectElement;
  spookyModeCheckbox = document.getElementById('spooky-mode') as HTMLInputElement;
  usernameInput = document.getElementById('username') as HTMLInputElement;
  confirmationEl = document.getElementById('confirmation') as HTMLElement;
  goalErrorEl = document.getElementById('goal-error') as HTMLElement;
  settingsForm = document.getElementById('settings-form') as HTMLFormElement;

  // Load and display current settings
  const settings = await getSettings();
  displaySettings(settings.dailyGoal, settings.theme, settings.spookyMode, settings.username);

  // Apply theme and spooky mode
  applyTheme(settings.theme);
  applySpookyMode(settings.spookyMode);

  // Set up event listeners
  settingsForm.addEventListener('submit', (event: Event) => {
    void handleSave(event);
  });

  // Live preview theme changes
  themeSelect.addEventListener('change', () => {
    applyTheme(themeSelect.value as Theme);
  });

  // Live preview spooky mode changes
  spookyModeCheckbox.addEventListener('change', () => {
    applySpookyMode(spookyModeCheckbox.checked);
  });

  // Clear error when user starts typing in goal field
  dailyGoalInput.addEventListener('input', () => {
    hideGoalError();
  });
}

/**
 * Displays the current settings in the form
 */
function displaySettings(
  dailyGoal: number,
  theme: Theme,
  spookyMode: boolean,
  username: string,
): void {
  dailyGoalInput.value = dailyGoal.toString();
  themeSelect.value = theme;
  spookyModeCheckbox.checked = spookyMode;
  usernameInput.value = username;
}

/**
 * Handles the save button click
 */
async function handleSave(event: Event): Promise<void> {
  event.preventDefault();

  // Validate goal input
  const goalValue = dailyGoalInput.value;
  if (!validateGoal(goalValue)) {
    showGoalError();
    return;
  }

  // Hide any previous error
  hideGoalError();

  // Gather all settings
  const settings = {
    dailyGoal: parseInt(goalValue, 10),
    theme: themeSelect.value as Theme,
    spookyMode: spookyModeCheckbox.checked,
    username: usernameInput.value.trim(),
  };

  // Save to storage
  await saveSettings(settings);

  // Show confirmation
  showConfirmation();
}

/**
 * Shows the goal validation error message
 */
function showGoalError(): void {
  goalErrorEl.hidden = false;
}

/**
 * Hides the goal validation error message
 */
function hideGoalError(): void {
  goalErrorEl.hidden = true;
}

/**
 * Shows the confirmation message for 3 seconds
 */
function showConfirmation(): void {
  // Clear any existing timeout
  if (confirmationTimeout) {
    clearTimeout(confirmationTimeout);
  }

  // Show confirmation
  confirmationEl.hidden = false;

  // Hide after 3 seconds
  confirmationTimeout = setTimeout(() => {
    confirmationEl.hidden = true;
    confirmationTimeout = null;
  }, 3000);
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  void initialize();
});
