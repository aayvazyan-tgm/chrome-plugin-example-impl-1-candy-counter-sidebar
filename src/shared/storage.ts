// Storage Manager for Trick or Treat Candy Counter
// Handles all chrome.storage.sync operations with type-safe interfaces

export type Theme = 'classic-orange' | 'vampire-red' | 'witch-purple';

export interface CandyCounterSettings {
  candyCount: number;
  dailyGoal: number;
  theme: Theme;
  spookyMode: boolean;
  username: string;
}

export const DEFAULT_SETTINGS: CandyCounterSettings = {
  candyCount: 0,
  dailyGoal: 10,
  theme: 'classic-orange',
  spookyMode: false,
  username: '',
};

const STORAGE_KEY = 'candyCounterSettings';

/**
 * Retrieves settings from chrome.storage.sync with defaults
 */
export async function getSettings(): Promise<CandyCounterSettings> {
  try {
    const result = await chrome.storage.sync.get(STORAGE_KEY);
    const stored = result[STORAGE_KEY] as Partial<CandyCounterSettings> | undefined;
    return { ...DEFAULT_SETTINGS, ...stored };
  } catch (error) {
    console.error('Failed to read settings from storage:', error);
    return { ...DEFAULT_SETTINGS };
  }
}

/**
 * Persists partial settings to chrome.storage.sync
 */
export async function saveSettings(settings: Partial<CandyCounterSettings>): Promise<void> {
  try {
    const current = await getSettings();
    const updated = { ...current, ...settings };
    await chrome.storage.sync.set({ [STORAGE_KEY]: updated });
  } catch (error) {
    console.error('Failed to save settings to storage:', error);
    throw error;
  }
}

/**
 * Atomically increments candy count by 1 and persists
 * @returns The new candy count after increment
 */
export async function incrementCandy(): Promise<number> {
  const settings = await getSettings();
  const newCount = settings.candyCount + 1;
  await saveSettings({ candyCount: newCount });
  return newCount;
}

/**
 * Resets candy count to zero and persists
 */
export async function resetCandy(): Promise<void> {
  await saveSettings({ candyCount: 0 });
}
