import type { ApiRequestOptions } from '@/apis/apiClient';
import { apiGet } from '@/apis/apiClient';

const PROFILE_SLUG = 'profile';

/** The profile photo, served by the API as the raw image. */
export async function fetchProfilePhoto(options?: ApiRequestOptions): Promise<Blob> {
    const response = await apiGet(PROFILE_SLUG, options);
    const contentType = response.headers.get('Content-Type') ?? '';
    if (!contentType.startsWith('image/')) {
        throw new Error(`Expected an image from /${PROFILE_SLUG}, got "${contentType}".`);
    }
    return response.blob();
}
