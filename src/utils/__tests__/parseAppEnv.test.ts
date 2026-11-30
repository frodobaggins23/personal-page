import { parseAppEnv } from '@/utils/parseAppEnv';

describe('parseAppEnv', () => {
    it('accepts dev and prod', () => {
        expect(parseAppEnv('dev')).toBe('dev');
        expect(parseAppEnv('prod')).toBe('prod');
    });

    it('rejects a missing value', () => {
        expect(() => parseAppEnv(undefined)).toThrow(/VITE_APP_ENV/);
    });

    it('rejects an unknown value', () => {
        expect(() => parseAppEnv('staging')).toThrow(/"staging"/);
    });
});
