# Trick or Treat Candy Counter 🎃👻

A Halloween-themed Chrome extension for tracking your candy collection! Built as a sample implementation of the [Chrome Extension Skeleton](https://github.com/aayvazyan-tgm/CAPS-Chromium-AI-Plugin-Skeleton).

## Screenshots

| Sidebar Dashboard | Options Page |
|-------------------|--------------|
| ![Sidebar Dashboard](assets/screenshot1.png) | ![Options Page](assets/screenshot2.png) |

## About This Project

This extension demonstrates how to build a full-featured Chrome extension using the CAPS (Chromium AI Plugin Skeleton) starter template. It transforms the skeleton into an interactive candy tracking dashboard with:

- **Candy Counter** - Track treats collected with a single click
- **Dynamic Messages** - Spooky messages that change based on your candy count
- **Daily Goals** - Set targets and track progress with a visual progress bar
- **Halloween Themes** - Choose from Classic Orange, Vampire Red, or Witch Purple
- **Spooky Mode** - Toggle CSS animations for extra festive fun
- **Personalization** - Add your username for custom greetings

## Features

### Sidebar Dashboard
- "+1 Candy" button to increment your count
- "Reset" button to start fresh
- Progress bar showing daily goal completion
- Dynamic spooky messages at different thresholds:
  - 0 candies: "Your cauldron is empty... 🎃"
  - 1-5 candies: "A modest haul, young witch!"
  - 6-15 candies: "The spirits are pleased! 👻"
  - 16+ candies: "LEGENDARY CANDY HOARDER 💀"

### Options Page
- Set your daily candy goal
- Choose your Halloween theme
- Toggle spooky mode animations
- Enter your username for personalized greetings

## Quick Start

```bash
# Install dependencies
npm install

# Launch Chrome with extension loaded
npm start
```

Click the extension icon to start counting candy!

## Based on Chrome Extension Skeleton

This project is built on top of the [CAPS-Chromium-AI-Plugin-Skeleton](https://github.com/aayvazyan-tgm/CAPS-Chromium-AI-Plugin-Skeleton), a production-ready Chrome Extension V3 starter with:

- TypeScript (strict mode)
- Webpack 5 bundling
- Jest + Playwright testing
- ESLint + Prettier
- GitHub Actions CI/CD

## Project Structure

```
src/
├── sidebar/            # Candy counter dashboard (Chrome Side Panel)
│   ├── sidebar.html
│   ├── sidebar.ts
│   └── sidebar.css
├── popup/              # Legacy popup (redirects to sidebar)
│   └── ...
├── options/            # Settings page
│   ├── options.html
│   ├── options.ts
│   └── options.css
├── background/         # Service worker
│   └── background.ts
├── shared/             # Shared utilities
│   ├── storage.ts      # Chrome storage operations
│   ├── messages.ts     # Spooky message logic
│   ├── theme.ts        # Theme management
│   ├── progress.ts     # Progress calculation
│   └── validation.ts   # Input validation
└── manifest.json
```

## Development

```bash
npm run dev          # Watch mode build
npm test             # Run unit tests (141 tests)
npm run test:e2e     # Run E2E tests (16 tests)
npm run check        # All quality checks
npm run build        # Production build
```

## Testing

The project includes comprehensive testing:

- **Unit Tests** - Jest tests for all components
- **Property-Based Tests** - fast-check tests validating correctness properties
- **E2E Tests** - Playwright tests running in real Chrome

All 8 correctness properties from the design spec are validated through property-based testing.

## NPM Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Build and launch Chrome with extension |
| `npm run build` | Production build |
| `npm run dev` | Development build with watch mode |
| `npm test` | Run Jest unit tests |
| `npm run test:e2e` | Run Playwright E2E tests |
| `npm run check` | Run all quality checks |
| `npm run clean` | Remove build artifacts |

## License

Apache License, Version 2.0 - See [LICENSE](LICENSE) for details.
