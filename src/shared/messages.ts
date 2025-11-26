// Message Manager for Trick or Treat Candy Counter
// Determines spooky messages based on candy count thresholds and personalized greetings

/**
 * Message thresholds and their corresponding messages
 * - 0: Empty cauldron
 * - 1-5: Modest haul
 * - 6-15: Spirits pleased
 * - 16+: Legendary hoarder
 */
const MESSAGES = {
  EMPTY: 'Your cauldron is empty... 🎃',
  MODEST: 'A modest haul, young witch!',
  PLEASED: 'The spirits are pleased! 👻',
  LEGENDARY: 'LEGENDARY CANDY HOARDER 💀',
} as const;

/**
 * Returns the appropriate spooky message based on candy count thresholds
 * @param candyCount - The current candy count (must be >= 0)
 * @returns The threshold-appropriate message
 *
 * Requirements: 2.1, 2.2, 2.3, 2.4
 */
export function getMessage(candyCount: number): string {
  if (candyCount === 0) {
    return MESSAGES.EMPTY;
  }
  if (candyCount >= 1 && candyCount <= 5) {
    return MESSAGES.MODEST;
  }
  if (candyCount >= 6 && candyCount <= 15) {
    return MESSAGES.PLEASED;
  }
  // candyCount >= 16
  return MESSAGES.LEGENDARY;
}

/**
 * Returns a greeting, personalized if username is provided
 * @param username - The user's name, or empty string/null for generic greeting
 * @returns A personalized or generic greeting
 *
 * Requirements: 6.3, 6.4
 */
export function getGreeting(username: string | null): string {
  if (username && username.trim().length > 0) {
    return `Welcome back, ${username}! 🎃`;
  }
  return 'Welcome, trick-or-treater! 🎃';
}
