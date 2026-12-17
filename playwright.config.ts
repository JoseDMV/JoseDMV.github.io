import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: './tests/ui', timeout: 30000, fullyParallel: true, retries: 0,
  use: { baseURL: 'http://127.0.0.1:4200', trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['iPhone 13'], defaultBrowserType: 'chromium' } },
  ],
  webServer: { command: 'npm start', url: 'http://127.0.0.1:4200', reuseExistingServer: !process.env['CI'], timeout: 60000 },
});
