// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config=({
  testDir: './tests',
  timeout: 40 * 1000,
  expect: {
    timeout: 5000
  },
  fullyParallel: true,
  retries: 0,
  workers: 2,
  reporter: 'html',
  use: {

    headless: false,
    browserName: 'chromium',
    viewport: { width: 1280, height: 720 },
    actionTimeout: 0,
    ignoreHTTPSErrors: true,
    video: 'on',
    trace: 'only-on-failure',
    screenshot: 'on',
  },

 });

 module.exports = config;