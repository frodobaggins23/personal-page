import { fetchProfilePhoto } from '@/apis/profileApi';

function imageResponse(contentType: string, status = 200): Response {
    return new Response('image-bytes', {
        status,
        headers: { 'Content-Type': contentType },
    });
}

describe('fetchProfilePhoto', () => {
    it('requests the profile slug and returns the image data', async () => {
        const fetchFn = vi.fn<typeof fetch>().mockResolvedValue(imageResponse('image/webp'));

        const photo = await fetchProfilePhoto({ env: 'dev', fetchFn });

        expect(fetchFn).toHaveBeenCalledWith('/api/dev/profile', expect.anything());
        expect(await photo.text()).toBe('image-bytes');
    });

    it('rejects a response that is not an image', async () => {
        const fetchFn = vi.fn<typeof fetch>().mockResolvedValue(imageResponse('text/html'));

        await expect(fetchProfilePhoto({ env: 'dev', fetchFn })).rejects.toThrow(/text\/html/);
    });

    it('rejects a failed response', async () => {
        const fetchFn = vi.fn<typeof fetch>().mockResolvedValue(imageResponse('image/webp', 500));

        await expect(fetchProfilePhoto({ env: 'dev', fetchFn })).rejects.toMatchObject({
            status: 500,
        });
    });
});
