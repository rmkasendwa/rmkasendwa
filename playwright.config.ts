import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4217';

export default defineConfig({
  testDir: './tests/browser',
  forbidOnly: !!process.env.CI,
  use: {
    baseURL,
    channel: 'chrome',
    locale: 'fr-CA',
    reducedMotion: 'reduce',
  },
  webServer: {
    command: 'npm start -- --hostname 127.0.0.1 --port 4217',
    url: baseURL,
  },
});
