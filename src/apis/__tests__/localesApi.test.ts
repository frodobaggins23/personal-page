import { fetchCommonContent, fetchTranslations } from '@/apis/localesApi';

function jsonResponse(body: string, contentType = 'application/json; charset=utf-8'): Response {
    return new Response(body, { status: 200, headers: { 'Content-Type': contentType } });
}

describe('fetchTranslations', () => {
    it('requests the language slug and returns the parsed object', async () => {
        const fetchFn = vi.fn<typeof fetch>().mockResolvedValue(jsonResponse('{"shared":{}}'));

        const translations = await fetchTranslations('en', { env: 'dev', fetchFn });

        expect(fetchFn).toHaveBeenCalledWith('/api/dev/en', expect.anything());
        expect(translations).toEqual({ shared: {} });
    });

    it('rejects a response that is not JSON', async () => {
        const fetchFn = vi
            .fn<typeof fetch>()
            .mockResolvedValue(jsonResponse('<html>', 'text/html'));

        await expect(fetchTranslations('cs', { env: 'dev', fetchFn })).rejects.toThrow(
            /text\/html/,
        );
    });

    it('rejects JSON that is not an object', async () => {
        const fetchFn = vi.fn<typeof fetch>().mockResolvedValue(jsonResponse('["a"]'));

        await expect(fetchTranslations('cs', { env: 'dev', fetchFn })).rejects.toThrow(/object/);
    });

    it('rejects a failed response', async () => {
        const fetchFn = vi.fn<typeof fetch>().mockResolvedValue(new Response('', { status: 503 }));

        await expect(fetchTranslations('cs', { env: 'dev', fetchFn })).rejects.toMatchObject({
            status: 503,
        });
    });
});

describe('fetchCommonContent', () => {
    it('requests the common slug and returns the parsed object', async () => {
        const fetchFn = vi.fn<typeof fetch>().mockResolvedValue(jsonResponse('{"projects":[]}'));

        const common = await fetchCommonContent({ env: 'prod', fetchFn });

        expect(fetchFn).toHaveBeenCalledWith('/api/prod/common', expect.anything());
        expect(common).toEqual({ projects: [] });
    });
});
