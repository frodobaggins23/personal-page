import { parseAppEnv } from '@/utils/parseAppEnv';

/** Selects the API namespace (`/api/dev/...` or `/api/prod/...`). */
export const APP_ENV = parseAppEnv(import.meta.env.VITE_APP_ENV);
