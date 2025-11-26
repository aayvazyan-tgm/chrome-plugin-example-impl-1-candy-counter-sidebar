import { test, expect } from './fixtures';

test.describe('Candy Counter E2E Tests', () => {
  test.describe('Sidebar Dashboard', () => {
    test('should load sidebar with initial state (count 0, empty cauldron message)', async ({
      context,
      extensionId,
    }) => {
      // Navigate to sidebar
      const sidebar = await context.newPage();
      await sidebar.goto(`chrome-extension://${extensionId}/sidebar/sidebar.html`);
      await sidebar.waitForLoadState('networkidle');

      // Check initial candy count is 0
      const candyCount = sidebar.locator('#candy-count');
      await expect(candyCount).toHaveText('0');

      // Check empty cauldron message
      const spookyMessage = sidebar.locator('#spooky-message');
      await expect(spookyMessage).toHaveText('Your cauldron is empty... 🎃');

      // Check greeting is present
      const greeting = sidebar.locator('#greeting');
      await expect(greeting).toBeVisible();

      // Check progress bar container exists
      const progressContainer = sidebar.locator('.progress-container');
      await expect(progressContainer).toBeVisible();

      // Progress bar should have 0% width initially
      const progressBar = sidebar.locator('#progress-bar');
      await expect(progressBar).toHaveAttribute('style', 'width: 0%');

      // Check buttons are present
      const incrementBtn = sidebar.locator('#increment-btn');
      const resetBtn = sidebar.locator('#reset-btn');
      await expect(incrementBtn).toBeVisible();
      await expect(resetBtn).toBeVisible();
    });

    test('should increment counter and update message at thresholds', async ({
      context,
      extensionId,
    }) => {
      const sidebar = await context.newPage();
      await sidebar.goto(`chrome-extension://${extensionId}/sidebar/sidebar.html`);
      await sidebar.waitForLoadState('networkidle');

      const candyCount = sidebar.locator('#candy-count');
      const spookyMessage = sidebar.locator('#spooky-message');
      const incrementBtn = sidebar.locator('#increment-btn');

      // Initial state: 0 candies
      await expect(candyCount).toHaveText('0');
      await expect(spookyMessage).toHaveText('Your cauldron is empty... 🎃');

      // Click +1 Candy - should go to 1 and show "modest haul" message
      await incrementBtn.click();
      await expect(candyCount).toHaveText('1');
      await expect(spookyMessage).toHaveText('A modest haul, young witch!');

      // Click to reach 6 candies - should show "spirits are pleased" message
      for (let i = 2; i <= 6; i++) {
        await incrementBtn.click();
      }
      await expect(candyCount).toHaveText('6');
      await expect(spookyMessage).toHaveText('The spirits are pleased! 👻');

      // Click to reach 16 candies - should show "legendary" message
      for (let i = 7; i <= 16; i++) {
        await incrementBtn.click();
      }
      await expect(candyCount).toHaveText('16');
      await expect(spookyMessage).toHaveText('LEGENDARY CANDY HOARDER 💀');
    });

    test('should reset counter to zero', async ({ context, extensionId }) => {
      const sidebar = await context.newPage();
      await sidebar.goto(`chrome-extension://${extensionId}/sidebar/sidebar.html`);
      await sidebar.waitForLoadState('networkidle');

      const candyCount = sidebar.locator('#candy-count');
      const spookyMessage = sidebar.locator('#spooky-message');
      const incrementBtn = sidebar.locator('#increment-btn');
      const resetBtn = sidebar.locator('#reset-btn');

      // Add some candies
      await incrementBtn.click();
      await incrementBtn.click();
      await incrementBtn.click();
      await expect(candyCount).toHaveText('3');
      await expect(spookyMessage).toHaveText('A modest haul, young witch!');

      // Reset
      await resetBtn.click();
      await expect(candyCount).toHaveText('0');
      await expect(spookyMessage).toHaveText('Your cauldron is empty... 🎃');
    });
  });

  test.describe('Options Page', () => {
    test('should load options page with form elements', async ({ context, extensionId }) => {
      const optionsPage = await context.newPage();
      await optionsPage.goto(`chrome-extension://${extensionId}/options/options.html`);
      await optionsPage.waitForLoadState('networkidle');

      // Check form elements are present
      const dailyGoalInput = optionsPage.locator('#daily-goal');
      const themeSelect = optionsPage.locator('#theme-select');
      const spookyModeCheckbox = optionsPage.locator('#spooky-mode');
      const usernameInput = optionsPage.locator('#username');
      const saveBtn = optionsPage.locator('#save-btn');

      await expect(dailyGoalInput).toBeVisible();
      await expect(themeSelect).toBeVisible();
      await expect(spookyModeCheckbox).toBeVisible();
      await expect(usernameInput).toBeVisible();
      await expect(saveBtn).toBeVisible();

      // Check default daily goal value
      await expect(dailyGoalInput).toHaveValue('10');
    });

    test('should save settings and show confirmation', async ({ context, extensionId }) => {
      const optionsPage = await context.newPage();
      await optionsPage.goto(`chrome-extension://${extensionId}/options/options.html`);
      await optionsPage.waitForLoadState('networkidle');

      const dailyGoalInput = optionsPage.locator('#daily-goal');
      const usernameInput = optionsPage.locator('#username');
      const saveBtn = optionsPage.locator('#save-btn');
      const confirmation = optionsPage.locator('#confirmation');

      // Change settings
      await dailyGoalInput.fill('20');
      await usernameInput.fill('TestUser');

      // Save
      await saveBtn.click();

      // Check confirmation message appears
      await expect(confirmation).toBeVisible();
      await expect(confirmation).toContainText('Settings saved!');
    });

    test('should show validation error for invalid goal', async ({ context, extensionId }) => {
      const optionsPage = await context.newPage();
      await optionsPage.goto(`chrome-extension://${extensionId}/options/options.html`);
      await optionsPage.waitForLoadState('networkidle');

      const dailyGoalInput = optionsPage.locator('#daily-goal');
      const saveBtn = optionsPage.locator('#save-btn');
      const goalError = optionsPage.locator('#goal-error');

      // Clear the goal input (empty value)
      await dailyGoalInput.fill('');

      // Try to save
      await saveBtn.click();

      // Check error message appears
      await expect(goalError).toBeVisible();
      await expect(goalError).toContainText('Please enter a positive whole number');
    });
  });

  test.describe('Settings Persistence', () => {
    test('should persist candy count after reload', async ({ context, extensionId }) => {
      const sidebar = await context.newPage();
      await sidebar.goto(`chrome-extension://${extensionId}/sidebar/sidebar.html`);
      await sidebar.waitForLoadState('networkidle');

      const candyCount = sidebar.locator('#candy-count');
      const incrementBtn = sidebar.locator('#increment-btn');

      // Add candies
      await incrementBtn.click();
      await incrementBtn.click();
      await incrementBtn.click();
      await expect(candyCount).toHaveText('3');

      // Reload the sidebar
      await sidebar.reload();
      await sidebar.waitForLoadState('networkidle');

      // Count should persist
      await expect(candyCount).toHaveText('3');
    });

    test('should persist options settings after reload', async ({ context, extensionId }) => {
      const optionsPage = await context.newPage();
      await optionsPage.goto(`chrome-extension://${extensionId}/options/options.html`);
      await optionsPage.waitForLoadState('networkidle');

      const dailyGoalInput = optionsPage.locator('#daily-goal');
      const themeSelect = optionsPage.locator('#theme-select');
      const spookyModeCheckbox = optionsPage.locator('#spooky-mode');
      const usernameInput = optionsPage.locator('#username');
      const saveBtn = optionsPage.locator('#save-btn');

      // Change all settings
      await dailyGoalInput.fill('25');
      await themeSelect.selectOption('vampire-red');
      await spookyModeCheckbox.check();
      await usernameInput.fill('SpookyUser');

      // Save
      await saveBtn.click();

      // Wait for save to complete
      await optionsPage.waitForTimeout(500);

      // Reload the page
      await optionsPage.reload();
      await optionsPage.waitForLoadState('networkidle');

      // Settings should persist
      await expect(dailyGoalInput).toHaveValue('25');
      await expect(themeSelect).toHaveValue('vampire-red');
      await expect(spookyModeCheckbox).toBeChecked();
      await expect(usernameInput).toHaveValue('SpookyUser');
    });

    test('should reflect saved username in sidebar greeting', async ({ context, extensionId }) => {
      // First, set username in options
      const optionsPage = await context.newPage();
      await optionsPage.goto(`chrome-extension://${extensionId}/options/options.html`);
      await optionsPage.waitForLoadState('networkidle');

      const usernameInput = optionsPage.locator('#username');
      const saveBtn = optionsPage.locator('#save-btn');

      await usernameInput.fill('Dracula');
      await saveBtn.click();

      // Wait for save
      await optionsPage.waitForTimeout(500);

      // Now open sidebar and check greeting
      const sidebar = await context.newPage();
      await sidebar.goto(`chrome-extension://${extensionId}/sidebar/sidebar.html`);
      await sidebar.waitForLoadState('networkidle');

      const greeting = sidebar.locator('#greeting');
      await expect(greeting).toContainText('Dracula');
    });
  });

  test.describe('Theme Application', () => {
    test('should apply theme class to body on selection', async ({ context, extensionId }) => {
      const optionsPage = await context.newPage();
      await optionsPage.goto(`chrome-extension://${extensionId}/options/options.html`);
      await optionsPage.waitForLoadState('networkidle');

      const themeSelect = optionsPage.locator('#theme-select');
      const body = optionsPage.locator('body');

      // Default theme should be classic-orange
      await expect(body).toHaveClass(/theme-classic-orange/);

      // Change to vampire-red
      await themeSelect.selectOption('vampire-red');
      await expect(body).toHaveClass(/theme-vampire-red/);
      await expect(body).not.toHaveClass(/theme-classic-orange/);

      // Change to witch-purple
      await themeSelect.selectOption('witch-purple');
      await expect(body).toHaveClass(/theme-witch-purple/);
      await expect(body).not.toHaveClass(/theme-vampire-red/);
    });

    test('should persist theme across pages', async ({ context, extensionId }) => {
      // Set theme in options
      const optionsPage = await context.newPage();
      await optionsPage.goto(`chrome-extension://${extensionId}/options/options.html`);
      await optionsPage.waitForLoadState('networkidle');

      const themeSelect = optionsPage.locator('#theme-select');
      const saveBtn = optionsPage.locator('#save-btn');

      await themeSelect.selectOption('witch-purple');
      await saveBtn.click();
      await optionsPage.waitForTimeout(500);

      // Open sidebar and verify theme is applied
      const sidebar = await context.newPage();
      await sidebar.goto(`chrome-extension://${extensionId}/sidebar/sidebar.html`);
      await sidebar.waitForLoadState('networkidle');

      const sidebarBody = sidebar.locator('body');
      await expect(sidebarBody).toHaveClass(/theme-witch-purple/);
    });

    test('should toggle spooky mode class', async ({ context, extensionId }) => {
      const optionsPage = await context.newPage();
      await optionsPage.goto(`chrome-extension://${extensionId}/options/options.html`);
      await optionsPage.waitForLoadState('networkidle');

      const spookyModeCheckbox = optionsPage.locator('#spooky-mode');
      const body = optionsPage.locator('body');

      // Initially spooky mode should be off
      await expect(body).not.toHaveClass(/spooky-mode/);

      // Enable spooky mode
      await spookyModeCheckbox.check();
      await expect(body).toHaveClass(/spooky-mode/);

      // Disable spooky mode
      await spookyModeCheckbox.uncheck();
      await expect(body).not.toHaveClass(/spooky-mode/);
    });
  });
});
