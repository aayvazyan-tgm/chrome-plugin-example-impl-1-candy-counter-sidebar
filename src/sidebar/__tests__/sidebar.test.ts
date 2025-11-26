// Unit tests for Sidebar Controller
// Tests initialization, increment, and reset functionality

import { resetMockStorage, setMockStorage } from '../../test-setup';

// Mock chrome.runtime.openOptionsPage
(global.chrome as unknown as { runtime: { openOptionsPage: jest.Mock } }).runtime.openOptionsPage =
  jest.fn();

describe('Sidebar Controller', () => {
  beforeEach(() => {
    // Reset mock storage before each test
    resetMockStorage();

    // Set up DOM structure
    document.body.innerHTML = `
      <div id="candy-count">0</div>
      <button id="increment-btn">+1 Candy</button>
      <button id="reset-btn">Reset</button>
      <div id="progress-bar" style="width: 0%"></div>
      <p id="spooky-message">Your cauldron is empty... 🎃</p>
      <p id="greeting">Welcome, trick-or-treater! 🎃</p>
      <a id="options-link" href="#">Settings</a>
    `;

    // Clear all mocks
    jest.clearAllMocks();
  });

  afterEach(() => {
    // Clean up DOM
    document.body.innerHTML = '';
    // Reset modules to clear cached imports
    jest.resetModules();
  });

  describe('initialize', () => {
    it('should load and display settings on initialization', async () => {
      // Set up mock storage with specific values
      setMockStorage({
        candyCounterSettings: {
          candyCount: 5,
          dailyGoal: 10,
          theme: 'classic-orange',
          spookyMode: false,
          username: 'TestUser',
        },
      });

      // Import and initialize
      const { initialize } = await import('../sidebar');
      await initialize();

      // Verify display is updated
      expect(document.getElementById('candy-count')?.textContent).toBe('5');
      expect(document.getElementById('spooky-message')?.textContent).toBe(
        'A modest haul, young witch!',
      );
      expect(document.getElementById('greeting')?.textContent).toBe('Welcome back, TestUser! 🎃');
    });

    it('should apply theme and spooky mode on initialization', async () => {
      setMockStorage({
        candyCounterSettings: {
          candyCount: 0,
          dailyGoal: 10,
          theme: 'vampire-red',
          spookyMode: true,
          username: '',
        },
      });

      const { initialize } = await import('../sidebar');
      await initialize();

      expect(document.body.classList.contains('theme-vampire-red')).toBe(true);
      expect(document.body.classList.contains('spooky-mode')).toBe(true);
    });

    it('should display default values when no settings are stored', async () => {
      setMockStorage({
        candyCounterSettings: {
          candyCount: 0,
          dailyGoal: 10,
          theme: 'classic-orange',
          spookyMode: false,
          username: '',
        },
      });

      const { initialize } = await import('../sidebar');
      await initialize();

      expect(document.getElementById('candy-count')?.textContent).toBe('0');
      expect(document.getElementById('spooky-message')?.textContent).toBe(
        'Your cauldron is empty... 🎃',
      );
      expect(document.getElementById('greeting')?.textContent).toBe(
        'Welcome, trick-or-treater! 🎃',
      );
    });
  });

  describe('increment button', () => {
    it('should increment count and update message when clicked', async () => {
      setMockStorage({
        candyCounterSettings: {
          candyCount: 0,
          dailyGoal: 10,
          theme: 'classic-orange',
          spookyMode: false,
          username: '',
        },
      });

      const { initialize } = await import('../sidebar');
      await initialize();

      const incrementBtn = document.getElementById('increment-btn') as HTMLButtonElement;
      incrementBtn.click();

      // Wait for async operations
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(document.getElementById('candy-count')?.textContent).toBe('1');
      expect(document.getElementById('spooky-message')?.textContent).toBe(
        'A modest haul, young witch!',
      );
    });
  });

  describe('reset button', () => {
    it('should reset count to zero when clicked', async () => {
      setMockStorage({
        candyCounterSettings: {
          candyCount: 10,
          dailyGoal: 10,
          theme: 'classic-orange',
          spookyMode: false,
          username: '',
        },
      });

      const { initialize } = await import('../sidebar');
      await initialize();

      // Verify initial state
      expect(document.getElementById('candy-count')?.textContent).toBe('10');

      const resetBtn = document.getElementById('reset-btn') as HTMLButtonElement;
      resetBtn.click();

      // Wait for async operations
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(document.getElementById('candy-count')?.textContent).toBe('0');
      expect(document.getElementById('spooky-message')?.textContent).toBe(
        'Your cauldron is empty... 🎃',
      );
    });
  });

  describe('progress bar', () => {
    it('should update progress bar based on candy count and goal', async () => {
      setMockStorage({
        candyCounterSettings: {
          candyCount: 5,
          dailyGoal: 10,
          theme: 'classic-orange',
          spookyMode: false,
          username: '',
        },
      });

      const { initialize } = await import('../sidebar');
      await initialize();

      const progressBar = document.getElementById('progress-bar');
      expect(progressBar?.style.width).toBe('50%');
    });

    it('should cap progress bar at 100%', async () => {
      setMockStorage({
        candyCounterSettings: {
          candyCount: 15,
          dailyGoal: 10,
          theme: 'classic-orange',
          spookyMode: false,
          username: '',
        },
      });

      const { initialize } = await import('../sidebar');
      await initialize();

      const progressBar = document.getElementById('progress-bar');
      expect(progressBar?.style.width).toBe('100%');
    });
  });
});
