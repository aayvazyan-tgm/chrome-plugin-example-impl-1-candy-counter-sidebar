// Background service worker for Manifest V3
import { DEFAULT_SETTINGS } from '../shared/storage';

const STORAGE_KEY = 'candyCounterSettings';

// Register side panel on service worker startup
void chrome.sidePanel.setOptions({
  path: 'sidebar/sidebar.html',
  enabled: true,
});

// Listen for extension installation
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    // Initialize default candy counter settings on install
    void chrome.storage.sync.set({ [STORAGE_KEY]: DEFAULT_SETTINGS });
  }
});

// Open side panel when extension icon is clicked
chrome.action.onClicked.addListener((tab) => {
  if (tab.id !== undefined) {
    void chrome.sidePanel.open({ tabId: tab.id });
  }
});

// Keep service worker alive (if needed)
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  sendResponse({ status: 'ok' });
  return true; // Keep message channel open for async response
});

export {};
