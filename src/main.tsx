import '@fontsource-variable/ubuntu-sans';
import '@fontsource-variable/ubuntu-sans-mono';
import '@/styles/theme.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { App } from '@/App';
import { LoadErrorPage } from '@/pages/loadErrorPage/LoadErrorPage';
import { loadContent } from '@/services/contentLoader';
import { readSavedLanguage, resolveLanguage } from '@/utils/setLanguage';

function getStorage(): Storage | null {
    try {
        return window.localStorage;
    } catch {
        return null;
    }
}

const storage = getStorage();
const language = resolveLanguage({
    saved: storage ? readSavedLanguage(storage) : null,
    browserLanguages: navigator.languages,
});

// Detected language is applied but not persisted: only an explicit switch is remembered.
document.documentElement.lang = language;

const rootElement = document.getElementById('root');
if (!rootElement) {
    throw new Error('Missing #root element.');
}
const root = createRoot(rootElement);

// The text comes from the API, so nothing renders until it has loaded (or failed to).
function start(): void {
    loadContent(language).then(
        () =>
            root.render(
                <StrictMode>
                    <App />
                </StrictMode>,
            ),
        (error: unknown) => {
            console.error('Content could not be loaded.', error);
            root.render(
                <StrictMode>
                    <LoadErrorPage language={language} onRetry={start} />
                </StrictMode>,
            );
        },
    );
}

start();
