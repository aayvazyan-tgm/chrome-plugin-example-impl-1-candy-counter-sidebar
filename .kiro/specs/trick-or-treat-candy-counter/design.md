# Design Document: Trick or Treat Candy Counter

## Overview

The Trick or Treat Candy Counter transforms the Chrome extension skeleton into a Halloween-themed candy tracking dashboard. The extension provides an interactive sidebar panel for logging candies with dynamic spooky messages, and an options page for customizing goals, themes, and personalization settings. All data persists via `chrome.storage.sync` for cross-device synchronization.

The implementation uses Chrome's Side Panel API (Manifest V3) to display the main interface in a sidebar, allowing users to track candies while browsing without blocking page content.

The implementation leverages the existing skeleton structure:

- `sidebar/sidebar.html/ts/css` - Main candy counter dashboard (replaces popup)
- `options.html/ts/css` - Settings configuration page
- `background.ts` - Side panel registration and default settings initialization
- CSS class-based theming for visual customization

## Architecture

```mermaid
graph TB
    subgraph "Chrome Extension"
        subgraph "Sidebar Panel"
            SC[Sidebar Controller]
            SV[Sidebar View]
            SC --> SV
        end
        
        subgraph "Options Page"
            OC[Options Controller]
            OV[Options View]
            OC --> OV
        end
        
        subgraph "Background Service Worker"
            BG[Background Script]
            SP[Side Panel Registration]
            BG --> SP
        end
        
        subgraph "Shared"
            SM[Storage Manager]
            TM[Theme Manager]
            MM[Message Manager]
        end
        
        subgraph "Chrome APIs"
            CS[chrome.storage.sync]
            CSP[chrome.sidePanel]
        end
    end
    
    SC --> SM
    SC --> MM
    SC --> TM
    OC --> SM
    OC --> TM
    SM --> CS
    BG --> CSP
```

## Components and Interfaces

### Side Panel Registration (`src/background/background.ts`)

Registers the side panel with Chrome and handles extension lifecycle.

```typescript
// Register side panel on extension install/startup
chrome.sidePanel.setOptions({
  path: 'sidebar/sidebar.html',
  enabled: true
});

// Open side panel when extension icon is clicked
chrome.action.onClicked.addListener((tab) => {
  chrome.sidePanel.open({ tabId: tab.id });
});
```

### Storage Manager (`src/shared/storage.ts`)

Handles all chrome.storage.sync operations with type-safe interfaces.

```typescript
interface CandyCounterSettings {
  candyCount: number;
  dailyGoal: number;
  theme: 'classic-orange' | 'vampire-red' | 'witch-purple';
  spookyMode: boolean;
  username: string;
}

interface StorageManager {
  getSettings(): Promise<CandyCounterSettings>;
  saveSettings(settings: Partial<CandyCounterSettings>): Promise<void>;
  incrementCandy(): Promise<number>;
  resetCandy(): Promise<void>;
}
```

### Message Manager (`src/shared/messages.ts`)

Determines the appropriate spooky message based on candy count thresholds.

```typescript
interface MessageManager {
  getMessage(candyCount: number): string;
  getGreeting(username: string | null): string;
}

// Threshold mapping:
// 0: "Your cauldron is empty... 🎃"
// 1-5: "A modest haul, young witch!"
// 6-15: "The spirits are pleased! 👻"
// 16+: "LEGENDARY CANDY HOARDER 💀"
```

### Theme Manager (`src/shared/theme.ts`)

Applies theme classes to the document body.

```typescript
type Theme = 'classic-orange' | 'vampire-red' | 'witch-purple';

interface ThemeManager {
  applyTheme(theme: Theme): void;
  applySpookyMode(enabled: boolean): void;
}
```

### Sidebar Controller (`src/sidebar/sidebar.ts`)

Orchestrates the sidebar panel functionality.

```typescript
interface SidebarController {
  initialize(): Promise<void>;
  handleIncrement(): Promise<void>;
  handleReset(): Promise<void>;
  updateDisplay(settings: CandyCounterSettings): void;
}
```

### Options Controller (`src/options/options.ts`)

Manages the options page form and validation.

```typescript
interface OptionsController {
  initialize(): Promise<void>;
  handleSave(): Promise<void>;
  validateGoal(value: string): boolean;
  showConfirmation(): void;
}
```

## Data Models

### CandyCounterSettings

The primary data structure stored in chrome.storage.sync:

```typescript
interface CandyCounterSettings {
  candyCount: number;      // Current candy count (>= 0)
  dailyGoal: number;       // Target candies per day (positive integer, default: 10)
  theme: Theme;            // Visual theme (default: 'classic-orange')
  spookyMode: boolean;     // Animation toggle (default: false)
  username: string;        // User's name for personalization (default: '')
}
```

### Default Values

```typescript
const DEFAULT_SETTINGS: CandyCounterSettings = {
  candyCount: 0,
  dailyGoal: 10,
  theme: 'classic-orange',
  spookyMode: false,
  username: ''
};
```

### Theme CSS Classes

| Theme | Body Class | Primary Color | Accent Color |
|-------|------------|---------------|--------------|
| Classic Orange | `theme-classic-orange` | #1a1a2e | #ff6b35 |
| Vampire Red | `theme-vampire-red` | #1a0a0a | #dc143c |
| Witch Purple | `theme-witch-purple` | #1a0a1a | #9b59b6 |

### Manifest Configuration

The manifest.json requires side panel configuration:

```json
{
  "side_panel": {
    "default_path": "sidebar/sidebar.html"
  },
  "permissions": ["storage", "sidePanel"]
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Increment adds exactly one

*For any* candy count value N (where N >= 0), calling the increment operation SHALL result in a candy count of exactly N + 1.

**Validates: Requirements 1.1**

### Property 2: Reset always produces zero

*For any* candy count value N (where N >= 0), calling the reset operation SHALL result in a candy count of exactly 0.

**Validates: Requirements 1.4**

### Property 3: Settings round-trip persistence

*For any* valid CandyCounterSettings object, saving the settings to storage and then retrieving them SHALL return an equivalent settings object with all values preserved.

**Validates: Requirements 1.3, 3.1, 3.2, 4.2, 5.1, 5.2, 6.1, 6.2**

### Property 4: Message threshold mapping

*For any* candy count value N (where N >= 0), the getMessage function SHALL return:

- "Your cauldron is empty... 🎃" when N = 0
- "A modest haul, young witch!" when 1 <= N <= 5
- "The spirits are pleased! 👻" when 6 <= N <= 15
- "LEGENDARY CANDY HOARDER 💀" when N >= 16

**Validates: Requirements 2.1, 2.2, 2.3, 2.4**

### Property 5: Goal validation rejects invalid inputs

*For any* input string that represents a non-positive number, a non-integer, or is empty/whitespace, the validateGoal function SHALL return false and prevent saving.

**Validates: Requirements 3.3**

### Property 6: Progress bar calculation

*For any* candy count C (where C >= 0) and daily goal G (where G > 0), the progress percentage SHALL equal min(100, (C / G) * 100).

**Validates: Requirements 3.4**

### Property 7: Theme and mode class application

*For any* theme value T and spookyMode boolean S, applying these settings SHALL result in:

- The body element having exactly one theme class matching T
- The body element having the "spooky-mode" class if and only if S is true

**Validates: Requirements 4.3, 5.3, 5.4**

### Property 8: Personalized greeting contains username

*For any* non-empty username string U, the getGreeting function SHALL return a string that contains U as a substring.

**Validates: Requirements 6.3**

## Error Handling

### Storage Errors

- If chrome.storage.sync fails to read, use DEFAULT_SETTINGS and log error to console
- If chrome.storage.sync fails to write, display user-friendly error message and retry once

### Validation Errors

- Invalid daily goal input: Display inline error message "Please enter a positive whole number"
- Empty required fields: Highlight field with error styling

### Side Panel Errors

- If side panel fails to open, log error and fall back gracefully
- If side panel API is unavailable (older Chrome), display message to update browser

### Edge Cases

- Candy count overflow: Cap at Number.MAX_SAFE_INTEGER (unlikely in practice)
- Missing storage permissions: Display message directing user to reinstall extension

## Testing Strategy

### Property-Based Testing

The project will use **fast-check** as the property-based testing library, integrated with Jest.

Each correctness property will be implemented as a property-based test with:

- Minimum 100 iterations per property
- Smart generators that constrain inputs to valid ranges
- Comments linking to the specific property being tested

Property test format:

```typescript
// **Feature: trick-or-treat-candy-counter, Property 1: Increment adds exactly one**
test.prop([fc.integer({ min: 0, max: 10000 })])('increment adds exactly one', (startCount) => {
  // Test implementation
});
```

### Unit Testing

Unit tests will cover:

- DOM manipulation and event handling
- Chrome storage mock interactions
- UI state transitions
- Error handling paths

### E2E Testing (Playwright)

E2E tests will verify:

- Sidebar opens when extension icon is clicked
- Sidebar loads with correct initial state
- "+1 Candy" button increments counter
- "Reset" button clears counter
- Message changes at thresholds (0, 1, 6, 16)
- Options page form interactions
- Settings persistence across page reloads
- Theme class application
- Spooky mode toggle

### Test File Structure

```
src/
├── shared/
│   ├── __tests__/
│   │   ├── storage.test.ts      # Unit tests
│   │   ├── storage.property.ts  # Property tests
│   │   ├── messages.test.ts     # Unit tests
│   │   ├── messages.property.ts # Property tests
│   │   └── theme.test.ts        # Unit tests
├── sidebar/
│   └── __tests__/
│       └── sidebar.test.ts
├── options/
│   └── __tests__/
│       └── options.test.ts
e2e/
└── candy-counter.spec.ts        # Playwright E2E tests
```
