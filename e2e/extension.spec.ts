import { test, expect } from './fixtures';

test.describe('Chrome Extension E2E Tests', () => {
  test('should load extension sidebar', async ({ context, extensionId }) => {
    // Navigate to sidebar
    const sidebar = await context.newPage();
    await sidebar.goto(`chrome-extension://${extensionId}/sidebar/sidebar.html`);

    // Wait for sidebar to load
    await sidebar.waitForLoadState('networkidle');

    // Check sidebar content - Candy Counter greeting
    const greeting = sidebar.locator('#greeting');
    await expect(greeting).toBeVisible();

    // Check candy count display
    const candyCount = sidebar.locator('#candy-count');
    await expect(candyCount).toBeVisible();
    await expect(candyCount).toHaveText('0');
  });

  test('should open options page with settings', async ({ context, extensionId }) => {
    // Navigate directly to options page
    const optionsPage = await context.newPage();
    await optionsPage.goto(`chrome-extension://${extensionId}/options/options.html`);

    // Wait for options page to load
    await optionsPage.waitForLoadState('networkidle');

    // Verify we're on the options page
    expect(optionsPage.url()).toContain('options/options.html');

    // Check if heading is present - Candy Counter Settings
    const heading = optionsPage.locator('h1');
    await expect(heading).toHaveText('🎃 Candy Counter Settings');

    // Test settings interaction - daily goal input
    const dailyGoal = optionsPage.locator('#daily-goal');
    await expect(dailyGoal).toBeVisible();

    // Theme dropdown
    const themeSelect = optionsPage.locator('#theme-select');
    await expect(themeSelect).toBeVisible();
  });

  test('should persist settings', async ({ context, extensionId }) => {
    // Open options page
    const optionsPage = await context.newPage();
    await optionsPage.goto(`chrome-extension://${extensionId}/options/options.html`);
    await optionsPage.waitForLoadState('networkidle');

    // Set daily goal to a specific value
    const dailyGoal = optionsPage.locator('#daily-goal');
    await dailyGoal.fill('25');

    // Save settings
    const saveBtn = optionsPage.locator('#save-btn');
    await saveBtn.click();

    // Wait for confirmation
    const confirmation = optionsPage.locator('#confirmation');
    await expect(confirmation).toBeVisible();

    // Reload page
    await optionsPage.reload();
    await optionsPage.waitForLoadState('networkidle');

    // Should have persisted value
    await expect(dailyGoal).toHaveValue('25');
  });

  test('should handle navigation between sidebar and options pages', async ({
    context,
    extensionId,
  }) => {
    // Open sidebar
    const sidebar = await context.newPage();
    await sidebar.goto(`chrome-extension://${extensionId}/sidebar/sidebar.html`);
    await sidebar.waitForLoadState('networkidle');

    // Verify sidebar loaded - check greeting and candy count
    const greeting = sidebar.locator('#greeting');
    await expect(greeting).toBeVisible();
    const candyCount = sidebar.locator('#candy-count');
    await expect(candyCount).toBeVisible();

    // Open options page in new tab
    const optionsPage = await context.newPage();
    await optionsPage.goto(`chrome-extension://${extensionId}/options/options.html`);
    await optionsPage.waitForLoadState('networkidle');

    // Verify options page loaded - Candy Counter Settings
    const optionsHeading = optionsPage.locator('h1');
    await expect(optionsHeading).toHaveText('🎃 Candy Counter Settings');

    // Both pages should be accessible
    expect(sidebar.url()).toContain('sidebar/sidebar.html');
    expect(optionsPage.url()).toContain('options/options.html');
  });
});
