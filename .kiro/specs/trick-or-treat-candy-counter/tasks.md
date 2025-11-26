# Implementation Plan

- [x] 1. Set up shared infrastructure and install dependencies





  - Install fast-check for property-based testing: `npm install --save-dev fast-check`
  - Create `src/shared/` directory for shared modules
  - Create `src/sidebar/` directory for sidebar panel
  - Update `src/test-setup.ts` to support candy counter storage mocking
  - _Requirements: 1.2, 1.3, 8.2_
-

- [x] 2. Implement Storage Manager




  - [x] 2.1 Create storage types and default settings


    - Create `src/shared/storage.ts` with CandyCounterSettings interface
    - Define DEFAULT_SETTINGS constant with candyCount: 0, dailyGoal: 10, theme: 'classic-orange', spookyMode: false, username: ''
    - _Requirements: 3.5, 4.4_


  - [x] 2.2 Implement storage operations

    - Implement getSettings() to retrieve from chrome.storage.sync with defaults
    - Implement saveSettings() to persist partial settings
    - Implement incrementCandy() to atomically increment and persist
    - Implement resetCandy() to set count to zero and persist
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 3.2, 4.2, 5.2, 6.2_

  - [x] 2.3 Write property tests for storage operations

    - **Property 1: Increment adds exactly one**
    - **Property 2: Reset always produces zero**
    - **Property 3: Settings round-trip persistence**
    - **Validates: Requirements 1.1, 1.3, 1.4, 3.2, 4.2, 5.2, 6.2**
-

- [x] 3. Implement Message Manager




  - [x] 3.1 Create message threshold logic


    - Create `src/shared/messages.ts` with getMessage() function
    - Implement threshold-based message selection (0, 1-5, 6-15, 16+)
    - Implement getGreeting() for personalized/generic greetings
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 6.3, 6.4_


  - [x] 3.2 Write property tests for message manager

    - **Property 4: Message threshold mapping**
    - **Property 8: Personalized greeting contains username**
    - **Validates: Requirements 2.1, 2.2, 2.3, 2.4, 6.3**
-

- [x] 4. Implement Theme Manager




  - [x] 4.1 Create theme application logic


    - Create `src/shared/theme.ts` with Theme type
    - Implement applyTheme() to add/remove theme CSS classes on body
    - Implement applySpookyMode() to toggle spooky-mode class
    - _Requirements: 4.3, 5.3, 5.4_


  - [x] 4.2 Write property tests for theme manager

    - **Property 7: Theme and mode class application**
    - **Validates: Requirements 4.3, 5.3, 5.4**

- [x] 5. Implement validation utilities





  - [x] 5.1 Create goal validation function


    - Create `src/shared/validation.ts` with validateGoal() function
    - Validate input is positive integer (reject non-positive, non-integer, empty, whitespace)
    - _Requirements: 3.3_

  - [x] 5.2 Write property tests for validation


    - **Property 5: Goal validation rejects invalid inputs**
    - **Validates: Requirements 3.3**
-

- [x] 6. Implement progress calculation




  - [x] 6.1 Create progress utility function


    - Add calculateProgress() to `src/shared/progress.ts`
    - Calculate (candyCount / dailyGoal) * 100, capped at 100
    - _Requirements: 3.4_

  - [x] 6.2 Write property tests for progress calculation


    - **Property 6: Progress bar calculation**
    - **Validates: Requirements 3.4**
-

- [x] 7. Checkpoint - Ensure all tests pass




  - Ensure all tests pass, ask the user if questions arise.

- [x] 8. Implement Sidebar Panel UI




  - [x] 8.1 Update manifest for side panel


    - Update `src/manifest.json` with side_panel configuration
    - Add "sidePanel" to permissions array
    - Remove default_popup from action (sidebar replaces popup)
    - _Requirements: 8.2_

  - [x] 8.2 Create sidebar HTML structure


    - Create `src/sidebar/sidebar.html` with candy counter layout
    - Add candy count display element with id="candy-count"
    - Add "+1 Candy" button with id="increment-btn"
    - Add "Reset" button with id="reset-btn"
    - Add progress bar element with id="progress-bar"
    - Add message display element with id="spooky-message"
    - Add greeting element with id="greeting"
    - _Requirements: 1.1, 1.4, 2.1, 3.4, 6.3_

  - [x] 8.3 Implement sidebar CSS with Halloween themes


    - Create `src/sidebar/sidebar.css` with dark Halloween base theme
    - Add theme-classic-orange, theme-vampire-red, theme-witch-purple classes
    - Add spooky-mode class with CSS animations
    - Style progress bar, buttons, and message display
    - _Requirements: 4.3, 5.3_

  - [x] 8.4 Implement sidebar controller logic


    - Create `src/sidebar/sidebar.ts` to initialize with stored settings
    - Wire "+1 Candy" button to incrementCandy() and update display
    - Wire "Reset" button to resetCandy() and update display
    - Update message, progress bar, and greeting on count changes
    - Apply theme and spooky mode on load
    - _Requirements: 1.1, 1.3, 1.4, 2.1, 2.2, 2.3, 2.4, 3.4, 4.3, 5.3, 6.3_

  - [x] 8.5 Write unit tests for sidebar controller


    - Test initialization loads and displays settings
    - Test increment button updates count and message
    - Test reset button clears count
    - _Requirements: 1.1, 1.3, 1.4_

- [x] 9. Implement Options Page UI





  - [x] 9.1 Update options HTML structure


    - Update `src/options/options.html` with settings form
    - Add daily goal number input with id="daily-goal"
    - Add theme dropdown with id="theme-select" and three options
    - Add spooky mode checkbox with id="spooky-mode"
    - Add username text input with id="username"
    - Add save button with id="save-btn"
    - Add confirmation message element with id="confirmation"
    - Add validation error element with id="goal-error"
    - _Requirements: 3.1, 4.1, 5.1, 6.1, 7.1_



  - [x] 9.2 Implement options CSS with Halloween themes
    - Update `src/options/options.css` with dark Halloween styling
    - Add theme classes matching sidebar
    - Style form elements, buttons, and feedback messages
    - _Requirements: 4.3_


  - [x] 9.3 Implement options controller logic

    - Update `src/options/options.ts` to load and display current settings
    - Implement save handler with validation
    - Show confirmation message for 3 seconds on successful save
    - Display validation error for invalid goal input
    - Apply theme and spooky mode on load
    - _Requirements: 3.1, 3.2, 3.3, 4.1, 4.2, 5.1, 5.2, 6.1, 6.2, 7.1, 7.2_


  - [x] 9.4 Write unit tests for options controller

    - Test form loads with saved settings
    - Test save persists all settings
    - Test validation rejects invalid goals
    - _Requirements: 3.1, 3.2, 3.3_
-

- [x] 10. Update background script for side panel




  - [x] 10.1 Register side panel and handle icon click


    - Update `src/background/background.ts` to register side panel with chrome.sidePanel.setOptions()
    - Add chrome.action.onClicked listener to open side panel
    - Initialize DEFAULT_SETTINGS on install
    - _Requirements: 8.1, 8.2, 3.5, 4.4_


  - [x] 10.2 Update webpack configuration

    - Add sidebar entry point to webpack config
    - Configure sidebar.html, sidebar.ts, sidebar.css to be bundled
    - _Requirements: 8.2_

- [x] 11. Checkpoint - Ensure all tests pass





  - Ensure all tests pass, ask the user if questions arise.
-

- [x] 12. Implement E2E tests




  - [x] 12.1 Create candy counter E2E test suite


    - Create `e2e/candy-counter.spec.ts` with Playwright tests
    - Test sidebar opens when extension icon is clicked
    - Test sidebar loads with initial state (count 0, empty cauldron message)
    - Test "+1 Candy" increments counter and updates message at thresholds
    - Test "Reset" clears counter
    - Test options page form interactions
    - Test settings persist after reload
    - Test theme class changes on selection
    - _Requirements: 1.1, 1.3, 1.4, 2.1, 2.2, 2.3, 2.4, 3.1, 3.2, 4.2, 4.3, 8.1_

- [x] 13. Final Checkpoint - Ensure all tests pass





  - Ensure all tests pass, ask the user if questions arise.
