import { ApiError, apiGet, buildApiPath } from '@/apis/apiClient';

describe('buildApiPath', () => {
    it('puts the environment and slug under /api', () => {
        expect(buildApiPath('dev', 'profile')).toBe('/api/dev/profile');
        expect(buildApiPath('prod', 'projects/moje-hory')).toBe('/api/prod/projects/moje-hory');
    });

    it('rejects an empty slug or one with a leading slash', () => {
        expect(() => buildApiPath('dev', '')).toThrow();
        expect(() => buildApiPath('dev', '/profile')).toThrow();
    });
});

describe('apiGet', () => {
    it('sends a GET to the environment path and returns the response', async () => {
        const response = new Response('ok', { status: 200 });
        const fetchFn = vi.fn<typeof fetch>().mockResolvedValue(response);
        const signal = new AbortController().signal;

        const result = await apiGet('profile', { env: 'prod', fetchFn, signal });

        expect(result).toBe(response);
        expect(fetchFn).toHaveBeenCalledWith('/api/prod/profile', { method: 'GET', signal });
    });

    it('throws an ApiError with the status when the response is not ok', async () => {
        const fetchFn = vi.fn<typeof fetch>().mockResolvedValue(new Response('', { status: 404 }));

        const request = apiGet('profile', { env: 'dev', fetchFn });

        await expect(request).rejects.toBeInstanceOf(ApiError);
        await expect(request).rejects.toMatchObject({ status: 404 });
    });
});
