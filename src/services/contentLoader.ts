import { fetchCommonContent, fetchTranslations } from '@/apis/localesApi';
import { setCommonContent } from '@/config/content';
import { initLocalization } from '@/services/localizationService';
import type { Language } from '@/utils/setLanguage';

/**
 * Fetches both languages and the common content from the API, then sets up i18next.
 * Both languages are loaded up front so switching needs no further request.
 */
export async function loadContent(language: Language): Promise<void> {
    const [cs, en, common] = await Promise.all([
        fetchTranslations('cs'),
        fetchTranslations('en'),
        fetchCommonContent(),
    ]);

    setCommonContent(common);
    initLocalization(language, { cs, en });
}
