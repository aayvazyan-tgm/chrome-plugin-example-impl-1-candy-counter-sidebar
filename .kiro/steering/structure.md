# Project Structure

```
src/
├── manifest.json           # Chrome Extension manifest (V3)
├── popup/                  # Extension popup UI
│   ├── popup.html
│   ├── popup.ts
│   ├── popup.css
│   └── __tests__/          # Unit tests for popup
├── options/                # Settings/options page
│   ├── options.html
│   ├── options.ts
│   └── options.css
├── background/             # Service worker
│   ├── background.ts
│   └── __tests__/          # Unit tests for background
└── test-setup.ts           # Jest test setup

e2e/                        # Playwright E2E tests
├── extension.spec.ts
└── fixtures.ts

assets/
└── icons/                  # Extension icons (16, 32, 48, 128, 512px)

dist/                       # Build output (gitignored)
```

## Conventions

- **Unit tests**: Co-located in `__tests__/` folders next to source files
- **E2E tests**: Separate `e2e/` directory at project root
- **Entry points**: Each feature (popup, options, background) has its own directory
- **Static assets**: HTML/CSS files copied via webpack, not bundled
- **Icons**: Stored in `assets/icons/`, copied to `dist/icons/`

## Adding New Features

1. **Content scripts**: Create `src/content/` directory, register in `manifest.json`
2. **New pages**: Add directory under `src/`, update webpack entry points
3. **Permissions**: Add to `manifest.json` permissions array
