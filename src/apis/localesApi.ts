import type { ApiRequestOptions } from '@/apis/apiClient';
import { apiGet } from '@/apis/apiClient';
import type { CommonContent } from '@/types/content';
import type { Language } from '@/utils/setLanguage';

/** One language's i18next `translation` namespace. */
export type TranslationResource = Record<string, unknown>;

function isJsonObject(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

async function fetchJsonObject(
    slug: string,
    options?: ApiRequestOptions,
): Promise<Record<string, unknown>> {
    const response = await apiGet(slug, options);
    const contentType = response.headers.get('Content-Type') ?? '';
    if (!contentType.startsWith('application/json')) {
        throw new Error(`Expected JSON from /${slug}, got "${contentType}".`);
    }
    const body: unknown = await response.json();
    if (!isJsonObject(body)) {
        throw new Error(`Expected a JSON object from /${slug}.`);
    }
    return body;
}

/** Text that differs between languages (`GET /api/{env}/cs|en`). */
export function fetchTranslations(
    language: Language,
    options?: ApiRequestOptions,
): Promise<TranslationResource> {
    return fetchJsonObject(language, options);
}

/** Content identical in both languages (`GET /api/{env}/common`). Its shape is trusted. */
export async function fetchCommonContent(options?: ApiRequestOptions): Promise<CommonContent> {
    return (await fetchJsonObject('common', options)) as unknown as CommonContent;
}
