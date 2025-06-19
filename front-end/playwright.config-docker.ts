import { PlaywrightTestConfig } from '@playwright/test';

const config: PlaywrightTestConfig = {
  outputDir: '../ops/e2e-results/test-results',
  reporter: [['html', { open: 'never' }]],
  testMatch: ['e2e/**/*.spec.ts'],
  use: {
    headless: true,
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    video: 'on',
    screenshot: 'on',
    launchOptions: {
      slowMo: 1000,
    }
  },
};

export default config;