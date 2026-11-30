import { defineConfig } from '@playwright/test';

export default defineConfig({
    testDir: './e2e',
    outputDir: './test-results',
    use: { baseURL: 'http://localhost:4173' },
    webServer: {
        command: 'npm run build && npm run preview -- --port 4173 --strictPort',
        url: 'http://localhost:4173',
        env: { VITE_APP_ENV: 'dev' },
        reuseExistingServer: true,
        timeout: 120_000,
    },
});
