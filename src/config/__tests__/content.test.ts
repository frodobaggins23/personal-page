import type { CommonContent } from '@/types/content';

const common = {
    projects: [{ slug: 'moje-hory' }, { slug: 'agent-rules' }],
} as unknown as CommonContent;

// The content is module state, so every test starts from a fresh module.
async function importContent() {
    vi.resetModules();
    return import('@/config/content');
}

describe('content', () => {
    it('throws when read before it is loaded', async () => {
        const { getCommonContent } = await importContent();

        expect(() => getCommonContent()).toThrow(/not loaded/);
    });

    it('returns the content once it is set', async () => {
        const { getCommonContent, setCommonContent } = await importContent();

        setCommonContent(common);

        expect(getCommonContent()).toBe(common);
    });

    it('lists project slugs and finds a project by slug', async () => {
        const { findProject, getProjectSlugs, setCommonContent } = await importContent();

        setCommonContent(common);

        expect(getProjectSlugs()).toEqual(['moje-hory', 'agent-rules']);
        expect(findProject('agent-rules')).toBe(common.projects[1]);
        expect(findProject('missing')).toBeUndefined();
        expect(findProject(undefined)).toBeUndefined();
    });
});
