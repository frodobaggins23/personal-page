import { APP_ENV } from '@/config/appEnv';
import type { AppEnv } from '@/utils/parseAppEnv';

export class ApiError extends Error {
    readonly status: number;

    constructor(path: string, status: number) {
        super(`GET ${path} failed with status ${status}.`);
        this.name = 'ApiError';
        this.status = status;
    }
}

export interface ApiRequestOptions {
    env?: AppEnv;
    fetchFn?: typeof fetch;
    signal?: AbortSignal;
}

/** Relative on purpose: the SPA and the API share a domain; in dev Vite proxies `/api`. */
export function buildApiPath(env: AppEnv, slug: string): string {
    if (slug === '' || slug.startsWith('/')) {
        throw new Error(`API slug must be non-empty and relative, got ${JSON.stringify(slug)}.`);
    }
    return `/api/${env}/${slug}`;
}

/** GET `/api/{env}/{slug}`. Resolves with the response; a non-2xx status throws `ApiError`. */
export async function apiGet(
    slug: string,
    { env = APP_ENV, fetchFn = fetch, signal }: ApiRequestOptions = {},
): Promise<Response> {
    const path = buildApiPath(env, slug);
    const response = await fetchFn(path, { method: 'GET', signal });
    if (!response.ok) {
        throw new ApiError(path, response.status);
    }
    return response;
}
