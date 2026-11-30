import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import type { TranslationResource } from '@/apis/localesApi';
import type { Language } from '@/utils/setLanguage';

export interface LocalizationResources {
    cs: TranslationResource;
    en: TranslationResource;
}

/** Sets up i18next with already loaded resources. Synchronous, so the first render is translated. */
export function initLocalization(
    language: Language,
    { cs, en }: LocalizationResources,
): typeof i18n {
    void i18n.use(initReactI18next).init({
        lng: language,
        fallbackLng: 'cs',
        supportedLngs: ['cs', 'en'],
        ns: ['translation'],
        defaultNS: 'translation',
        resources: {
            cs: { translation: cs },
            en: { translation: en },
        },
        interpolation: { escapeValue: false },
        initAsync: false,
        returnNull: false,
    });

    // Used as {{value, capitalize}} when a spelled-out number starts a sentence.
    i18n.services.formatter?.add('capitalize', (value: unknown) => {
        const text = String(value);
        return text.charAt(0).toLocaleUpperCase() + text.slice(1);
    });

    return i18n;
}
