// Mock Chrome API for testing

// Default candy counter settings for testing
export const DEFAULT_CANDY_COUNTER_SETTINGS = {
  candyCount: 0,
  dailyGoal: 10,
  theme: 'classic-orange' as const,
  spookyMode: false,
  username: '',
};

// In-memory storage for testing
let mockStorage: Record<string, unknown> = { ...DEFAULT_CANDY_COUNTER_SETTINGS };

// Helper to reset mock storage to defaults
export function resetMockStorage(): void {
  mockStorage = { ...DEFAULT_CANDY_COUNTER_SETTINGS };
}

// Helper to set mock storage values for testing
export function setMockStorage(values: Record<string, unknown>): void {
  mockStorage = { ...mockStorage, ...values };
}

// Helper to get current mock storage state
export function getMockStorage(): Record<string, unknown> {
  return { ...mockStorage };
}

global.chrome = {
  runtime: {
    onInstalled: {
      addListener: jest.fn(),
    },
    onMessage: {
      addListener: jest.fn(),
    },
    getURL: jest.fn((path) => `chrome-extension://test-id/${path}`),
  },
  storage: {
    sync: {
      get: jest.fn().mockImplementation((keys) => {
        return new Promise((resolve) => {
          if (keys === null || keys === undefined) {
            resolve({ ...mockStorage });
          } else if (typeof keys === 'string') {
            resolve({ [keys]: mockStorage[keys] });
          } else if (Array.isArray(keys)) {
            const result: Record<string, unknown> = {};
            keys.forEach((key) => {
              if (key in mockStorage) {
                result[key] = mockStorage[key];
              }
            });
            resolve(result);
          } else if (typeof keys === 'object') {
            const result: Record<string, unknown> = {};
            Object.keys(keys).forEach((key) => {
              result[key] = key in mockStorage ? mockStorage[key] : keys[key];
            });
            resolve(result);
          } else {
            resolve({});
          }
        });
      }),
      set: jest.fn().mockImplementation((items) => {
        return new Promise<void>((resolve) => {
          Object.assign(mockStorage, items);
          resolve();
        });
      }),
    },
  },
  tabs: {
    create: jest.fn(),
  },
  sidePanel: {
    setOptions: jest.fn().mockResolvedValue(undefined),
    open: jest.fn().mockResolvedValue(undefined),
  },
  action: {
    onClicked: {
      addListener: jest.fn(),
    },
  },
} as unknown as typeof chrome;
