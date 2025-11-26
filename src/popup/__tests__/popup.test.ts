import { resetMockStorage, setMockStorage } from '../../test-setup';

// Reset modules before each test to get fresh imports
beforeEach(() => {
  jest.resetModules();
  resetMockStorage();
});

describe('Popup Controller', () => {
  beforeEach(() => {
    // Set up the candy counter HTML structure
    document.body.innerHTML = `
      <div class="container">
        <p id="greeting" class="greeting">Welcome, trick-or-treater! 🎃</p>
        <div class="candy-display">
          <span id="candy-count" class="candy-count">0</span>
          <span class="candy-label">candies</span>
        </div>
        <p id="spooky-message" class="spooky-message">Your cauldron is empty... 🎃</p>
        <div class="progress-container">
          <div id="progress-bar" class="progress-bar" style="width: 0%"></div>
        </div>
        <div class="button-group">
          <button id="increment-btn" class="btn btn-primary">+1 Candy 🍬</button>
          <button id="reset-btn" class="btn btn-secondary">Reset</button>
        </div>
      </div>
    `;
    jest.clearAllMocks();
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  describe('initialization', () => {
    it('should load and display settings on initialize', async () => {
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

      const { initialize } = await import('../popup');
      await initialize();

      const candyCount = document.getElementById('candy-count');
      const greeting = document.getElementById('greeting');
      const message = document.getElementById('spooky-message');

      expect(candyCount?.textContent).toBe('5');
      expect(greeting?.textContent).toContain('TestUser');
      expect(message?.textContent).toBe('A modest haul, young witch!');
    });

    it('should apply theme class on initialize', async () => {
      setMockStorage({
        candyCounterSettings: {
          candyCount: 0,
          dailyGoal: 10,
          theme: 'vampire-red',
          spookyMode: false,
          username: '',
        },
      });

      const { initialize } = await import('../popup');
      await initialize();

      expect(document.body.classList.contains('theme-vampire-red')).toBe(true);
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

      const { initialize } = await import('../popup');
      await initialize();

      expect(document.body.classList.contains('spooky-mode')).toBe(true);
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

      const { initialize } = await import('../popup');
      await initialize();

      const incrementBtn = document.getElementById('increment-btn') as HTMLButtonElement;
      const candyCount = document.getElementById('candy-count');
      const message = document.getElementById('spooky-message');

      // Initial state
      expect(candyCount?.textContent).toBe('0');
      expect(message?.textContent).toBe('Your cauldron is empty... 🎃');

      // Click increment
      incrementBtn.click();
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(candyCount?.textContent).toBe('1');
      expect(message?.textContent).toBe('A modest haul, young witch!');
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

      const { initialize } = await import('../popup');
      await initialize();

      const resetBtn = document.getElementById('reset-btn') as HTMLButtonElement;
      const candyCount = document.getElementById('candy-count');
      const message = document.getElementById('spooky-message');

      // Initial state
      expect(candyCount?.textContent).toBe('10');

      // Click reset
      resetBtn.click();
      await new Promise((resolve) => setTimeout(resolve, 10));

      expect(candyCount?.textContent).toBe('0');
      expect(message?.textContent).toBe('Your cauldron is empty... 🎃');
    });
  });
});
