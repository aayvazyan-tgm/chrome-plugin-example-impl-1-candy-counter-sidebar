# Tech Stack

## Core Technologies

- **TypeScript** (strict mode) - Primary language
- **Chrome Extension Manifest V3** - Extension API version
- **Webpack 5** - Bundling (dev/prod configs)

## Testing

- **Jest** + **jsdom** - Unit testing
- **Playwright** - E2E testing in real Chrome
- **@testing-library/jest-dom** - DOM assertions

## Code Quality

- **ESLint** - Linting with TypeScript rules
- **Prettier** - Code formatting
- **Husky** - Git hooks (pre-commit, pre-push)
- **lint-staged** - Run linters on staged files

## Common Commands

```bash
# Development
npm run dev           # Watch mode build
npm run dev:once      # Single dev build
npm start             # Build + launch Chrome with extension

# Building
npm run build         # Production build to dist/

# Testing
npm test              # Run Jest unit tests
npm run test:coverage # Tests with coverage report
npm run test:e2e      # Run Playwright E2E tests

# Code Quality
npm run lint          # Type-check + format check + ESLint
npm run lint:fix      # Auto-fix ESLint issues
npm run format        # Format with Prettier
npm run check         # All checks (lint + test)

# Cleanup
npm run clean         # Remove dist/, coverage/, test artifacts
```

## Key Configuration Files

- `tsconfig.json` - TypeScript (strict, ES6 target, Chrome types)
- `tsconfig.jest.json` - TypeScript config for Jest
- `webpack.common.js` - Shared webpack config
- `webpack.dev.js` / `webpack.prod.js` - Environment-specific builds
- `eslint.config.js` - ESLint flat config
- `.prettierrc.json` - Prettier settings
- `jest.config.js` - Jest configuration
- `playwright.config.ts` - E2E test configuration
