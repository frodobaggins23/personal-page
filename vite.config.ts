import { fileURLToPath } from 'node:url';

import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { loadEnv } from 'vite';
import { defineConfig } from 'vitest/config';

import { parseAppEnv } from './src/utils/parseAppEnv';

/** Where the API server runs in development; `/api` requests are proxied to it. */
const DEV_API_ORIGIN = 'http://localhost:3000';

export default defineConfig(({ mode }) => {
    // Fail at startup, not on the first request. Tests get their value from `test.env` below.
    if (mode !== 'test') {
        parseAppEnv(loadEnv(mode, process.cwd(), 'VITE_').VITE_APP_ENV);
    }

    return {
        plugins: [react(), tailwindcss()],
        resolve: {
            alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
        },
        define: {
            // Shown on the contrast report page as the "Checked" date.
            __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10)),
        },
        server: {
            proxy: { '/api': DEV_API_ORIGIN },
        },
        test: {
            environment: 'jsdom',
            globals: true,
            setupFiles: ['./src/test/setup.ts'],
            include: ['src/**/*.test.{ts,tsx}'],
            css: false,
            env: { VITE_APP_ENV: 'dev' },
        },
    };
});
