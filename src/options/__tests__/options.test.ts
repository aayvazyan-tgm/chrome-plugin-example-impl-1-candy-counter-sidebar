import { resetMockStorage, setMockStorage, getMockStorage } from '../../test-setup';

// Reset modules before each test to get fresh imports
beforeEach(() => {
  jest.resetModules();
  resetMockStorage();
});

describe('Options Controller', () => {
  beforeEach(() => {
    // Set up the options page HTML structure
    document.body.innerHTML = `
      <div class="container">
        <h1>🎃 Candy Counter Settings</h1>
        <form id="settings-form" class="settings-form">
          <div class="form-group">
            <label for="daily-goal">Daily Candy Goal</label>
            <input type="number" id="daily-goal" min="1" placeholder="10">
            <span id="goal-error" class="error-message" hidden>Please enter a positive whole number</span>
          </div>
          <div class="form-group">
            <label for="theme-select">Theme</label>
            <select id="theme-select">
              <option value="classic-orange">🎃 Classic Orange</option>
              <option value="vampire-red">🧛 Vampire Red</option>
              <option value="witch-purple">🧙 Witch Purple</option>
            </select>
          </div>
          <div class="form-group checkbox-group">
            <label>
              <input type="checkbox" id="spooky-mode">
              <span>Enable Spooky Mode</span>
            </label>
          </div>
          <div class="form-group">
            <label for="username">Your Name (optional)</label>
            <input type="text" id="username" placeholder="Enter your name">
          </div>
          <div class="form-actions">
            <button type="submit" id="save-btn" class="btn btn-primary">Save Settings</button>
          </div>
          <div id="confirmation" class="confirmation-message" hidden>
            ✓ Settings saved!
          </div>
        </form>
      </div>
    `;
    jest.clearAllMocks();
  });

  afterEach(() => {
    document.body.innerHTML = '';
    jest.useRealTimers();
  });

  describe('initialization', () => {
    it('should load and display saved settings on initialize', async () => {
      setMockStorage({
        candyCounterSettings: {
          candyCount: 5,
          dailyGoal: 20,
          theme: 'vampire-red',
          spookyMode: true,
          username: 'SpookyUser',
        },
      });

      // Dynamically import to trigger DOMContentLoaded handler
      await import('../options');
      // Manually trigger DOMContentLoaded since jsdom doesn't fire it on import
      document.dispatchEvent(new Event('DOMContentLoaded'));
      await new Promise((resolve) => setTimeout(resolve, 10));

      const dailyGoal = document.getElementById('daily-goal') as HTMLInputElement;
      const themeSelect = document.getElementById('theme-select') as HTMLSelectElement;
      const spookyMode = document.getElementById('spooky-mode') as HTMLInputElement;
      const username = document.getElementById('username') as HTMLInputElement;

      expect(dailyGoal.value).toBe('20');
      expect(themeSelect.value).toBe('vampire-red');
      expect(spookyMode.checked).toBe(true);
      expect(username.value).toBe('SpookyUser');
    });

    it('should apply theme class on initialize', async () => {
      setMockStorage({
        candyCounterSettings: {
          candyCount: 0,
          dailyGoal: 10,
          theme: 'witch-purple',
          spookyMode: false,
          username: '',
        },
      });

      await import('../options');
      document.dispatchEvent(new Event('DOMContentLoaded'));
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(document.body.classList.contains('theme-witch-purple')).toBe(true);
    });

    it('should apply spooky mode class when enabled', async () => {
      setMockStorage({
        candyCounterSettings: {
          candyCount: 0,
          dailyGoal: 10,
          theme: 'classic-orange',
          spookyMode: true,
          username: '',
        },
      });

      await import('../options');
      document.dispatchEvent(new Event('DOMContentLoaded'));
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(document.body.classList.contains('spooky-mode')).toBe(true);
    });
  });

  describe('save functionality', () => {
    it('should persist all settings when save is clicked with valid input', async () => {
      setMockStorage({
        candyCounterSettings: {
          candyCount: 0,
          dailyGoal: 10,
          theme: 'classic-orange',
          spookyMode: false,
          username: '',
        },
      });

      await import('../options');
      document.dispatchEvent(new Event('DOMContentLoaded'));
      await new Promise((resolve) => setTimeout(resolve, 10));

      // Update form values
      const dailyGoal = document.getElementById('daily-goal') as HTMLInputElement;
      const themeSelect = document.getElementById('theme-select') as HTMLSelectElement;
      const spookyMode = document.getElementById('spooky-mode') as HTMLInputElement;
      const username = document.getElementById('username') as HTMLInputElement;
      const form = document.getElementById('settings-form') as HTMLFormElement;

      dailyGoal.value = '25';
      themeSelect.value = 'vampire-red';
      spookyMode.checked = true;
      username.value = 'TestUser';

      // Submit form
      form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
      await new Promise((resolve) => setTimeout(resolve, 10));

      // Check storage was updated
      const storage = getMockStorage();
      const settings = storage.candyCounterSettings as Record<string, unknown>;
      expect(settings.dailyGoal).toBe(25);
      expect(settings.theme).toBe('vampire-red');
      expect(settings.spookyMode).toBe(true);
      expect(settings.username).toBe('TestUser');
    });

    it('should show confirmation message after successful save', async () => {
      setMockStorage({
        candyCounterSettings: {
          candyCount: 0,
          dailyGoal: 10,
          theme: 'classic-orange',
          spookyMode: false,
          username: '',
        },
      });

      await import('../options');
      document.dispatchEvent(new Event('DOMContentLoaded'));
      await new Promise((resolve) => setTimeout(resolve, 10));

      const dailyGoal = document.getElementById('daily-goal') as HTMLInputElement;
      const form = document.getElementById('settings-form') as HTMLFormElement;
      const confirmation = document.getElementById('confirmation') as HTMLElement;

      dailyGoal.value = '15';

      // Submit form
      form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(confirmation.hidden).toBe(false);
    });
  });

  describe('validation', () => {
    it('should show error and prevent save for invalid goal input', async () => {
      setMockStorage({
        candyCounterSettings: {
          candyCount: 0,
          dailyGoal: 10,
          theme: 'classic-orange',
          spookyMode: false,
          username: '',
        },
      });

      await import('../options');
      document.dispatchEvent(new Event('DOMContentLoaded'));
      await new Promise((resolve) => setTimeout(resolve, 10));

      const dailyGoal = document.getElementById('daily-goal') as HTMLInputElement;
      const form = document.getElementById('settings-form') as HTMLFormElement;
      const goalError = document.getElementById('goal-error') as HTMLElement;

      // Set invalid value
      dailyGoal.value = '-5';

      // Submit form
      form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(goalError.hidden).toBe(false);
    });

    it('should show error for empty goal input', async () => {
      setMockStorage({
        candyCounterSettings: {
          candyCount: 0,
          dailyGoal: 10,
          theme: 'classic-orange',
          spookyMode: false,
          username: '',
        },
      });

      await import('../options');
      document.dispatchEvent(new Event('DOMContentLoaded'));
      await new Promise((resolve) => setTimeout(resolve, 10));

      const dailyGoal = document.getElementById('daily-goal') as HTMLInputElement;
      const form = document.getElementById('settings-form') as HTMLFormElement;
      const goalError = document.getElementById('goal-error') as HTMLElement;

      // Set empty value
      dailyGoal.value = '';

      // Submit form
      form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(goalError.hidden).toBe(false);
    });

    it('should hide error when user starts typing in goal field', async () => {
      setMockStorage({
        candyCounterSettings: {
          candyCount: 0,
          dailyGoal: 10,
          theme: 'classic-orange',
          spookyMode: false,
          username: '',
        },
      });

      await import('../options');
      document.dispatchEvent(new Event('DOMContentLoaded'));
      await new Promise((resolve) => setTimeout(resolve, 10));

      const dailyGoal = document.getElementById('daily-goal') as HTMLInputElement;
      const form = document.getElementById('settings-form') as HTMLFormElement;
      const goalError = document.getElementById('goal-error') as HTMLElement;

      // Set invalid value and submit to show error
      dailyGoal.value = '';
      form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
      await new Promise((resolve) => setTimeout(resolve, 10));
      expect(goalError.hidden).toBe(false);

      // Type in the field
      dailyGoal.dispatchEvent(new Event('input', { bubbles: true }));
      expect(goalError.hidden).toBe(true);
    });
  });
});
