import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/e2e',
  workers: 3,
  use: {
    baseURL: 'http://127.0.0.1:4197',
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
    reducedMotion: 'reduce',
    locale: 'ja-JP',
  },
  webServer: {
    command: 'node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 4197 --strictPort',
    url: 'http://127.0.0.1:4197',
  },
});
