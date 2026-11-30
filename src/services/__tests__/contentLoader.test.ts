import i18n from 'i18next';

import { fetchCommonContent, fetchTranslations } from '@/apis/localesApi';
import { getCommonContent } from '@/config/content';
import { loadContent } from '@/services/contentLoader';
import type { CommonContent } from '@/types/content';

vi.mock('@/apis/localesApi', () => ({
    fetchTranslations: vi.fn(),
    fetchCommonContent: vi.fn(),
}));

const cs = { shared: { greeting: 'Ahoj' } };
const en = { shared: { greeting: 'Hello' } };
const common = { projects: [] } as unknown as CommonContent;

describe('loadContent', () => {
    beforeEach(() => {
        vi.mocked(fetchTranslations).mockImplementation(async (language) =>
            language === 'cs' ? cs : en,
        );
        vi.mocked(fetchCommonContent).mockResolvedValue(common);
    });

    it('fetches both languages and the common content', async () => {
        await loadContent('en');

        expect(fetchTranslations).toHaveBeenCalledWith('cs');
        expect(fetchTranslations).toHaveBeenCalledWith('en');
        expect(fetchCommonContent).toHaveBeenCalled();
    });

    it('initialises i18next in the given language with both languages loaded', async () => {
        await loadContent('en');

        expect(i18n.language).toBe('en');
        expect(i18n.t('shared.greeting')).toBe('Hello');
        expect(i18n.getFixedT('cs')('shared.greeting')).toBe('Ahoj');
    });

    it('stores the common content outside i18next', async () => {
        await loadContent('cs');

        expect(getCommonContent()).toBe(common);
        expect(i18n.hasResourceBundle('cs', 'common')).toBe(false);
    });

    it('rejects when any resource fails to load', async () => {
        vi.mocked(fetchCommonContent).mockRejectedValue(new Error('offline'));

        await expect(loadContent('cs')).rejects.toThrow('offline');
    });
});
