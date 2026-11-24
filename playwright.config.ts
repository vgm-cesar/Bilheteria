import { defineConfig, devices } from '@playwright/test';

const PORTA = Number(process.env.PORT ?? 3000);

export default defineConfig({
  // Os dados ficam em memória e são reiniciados antes de cada teste,
  // então os testes rodam um de cada vez.
  workers: 1,
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: `http://localhost:${PORTA}`,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'npm start',
    url: `http://localhost:${PORTA}/api/eventos`,
    reuseExistingServer: !process.env.CI,
    env: { PORT: String(PORTA) },
  },
  projects: [
    { name: 'api', testDir: './tests/api' },
    { name: 'e2e', testDir: './tests/e2e', use: { ...devices['Desktop Chrome'] } },
  ],
});
