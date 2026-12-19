
// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { getEnvironmentConfig } from './config/environment';

const environment = getEnvironmentConfig();
const authFile = 'playwright/.auth/user.json';

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.js',

  outputDir: 'test-results',

  timeout: 30_000,

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 1 : undefined,

  reporter: 'html',

  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  expect: {
    timeout: 5_000,
  },

  projects: [

    // 1. Login Setup Project
    {
      name: 'setup',

      testMatch: 'auth.setup.js',

      use: {
        ...devices['Desktop Chrome'],
        channel: 'chrome',
        headless: false,
      },
    },

    // 2. Main Chrome Project
    {
      name: 'chromium',

      dependencies: ['setup'],

      testIgnore: /auth\.setup\.js/,

      use: {
        ...devices['Desktop Chrome'],

        channel: 'chrome',

        headless: false,

        storageState: authFile,
      },
    },

  ],
});
