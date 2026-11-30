export type AppEnv = 'dev' | 'prod';

const APP_ENVS: readonly string[] = ['dev', 'prod'] satisfies AppEnv[];

/** Validates `VITE_APP_ENV` (from `.env`, or `process.env` on the server) at startup. */
export function parseAppEnv(value: string | undefined): AppEnv {
    if (value === undefined || !APP_ENVS.includes(value)) {
        throw new Error(
            `VITE_APP_ENV must be one of ${APP_ENVS.join(', ')}, got ${JSON.stringify(value)}.`,
        );
    }
    return value as AppEnv;
}
