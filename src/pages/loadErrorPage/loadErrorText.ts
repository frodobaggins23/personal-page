import type { Language } from '@/utils/setLanguage';

/**
 * The one deliberate exception to "all text lives in the locale files": this page is shown
 * exactly when the locale files could not be fetched, so its text has to ship in the bundle.
 */
export const loadErrorText: Record<Language, { title: string; body: string; retry: string }> = {
    cs: {
        title: 'Stránku se nepodařilo načíst',
        body: 'Obsah se teď nepodařilo stáhnout ze serveru. Zkuste to prosím za chvíli znovu.',
        retry: 'Zkusit znovu',
    },
    en: {
        title: 'The page could not be loaded',
        body: 'The content could not be fetched from the server right now. Please try again in a moment.',
        retry: 'Try again',
    },
};
