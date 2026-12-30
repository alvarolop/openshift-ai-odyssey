import {defineConfig, devices} from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: 'list',
  // SITE=https://… tests a site that is already online
  use: {baseURL: process.env.SITE || 'http://127.0.0.1:8123/'},
  webServer: process.env.SITE
    ? undefined
    : {command: 'python3 -m http.server 8123 --bind 127.0.0.1', url: 'http://127.0.0.1:8123/', stderr: 'ignore'},
  projects: [
    {name: 'chromium', use: devices['Desktop Chrome']},
    {name: 'firefox', use: devices['Desktop Firefox']},
    {name: 'webkit', use: devices['Desktop Safari']},
    {name: 'phone', use: devices['Pixel 5']},
    {name: 'iphone', use: devices['iPhone 13']},
  ],
});
