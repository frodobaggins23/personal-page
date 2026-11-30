import type { CommonContent, ProjectCommon, ProjectSlug } from '@/types/content';

let commonContent: CommonContent | null = null;

/** Called once by `loadContent` before the first render. */
export function setCommonContent(content: CommonContent): void {
    commonContent = content;
}

export function getCommonContent(): CommonContent {
    if (!commonContent) {
        throw new Error('Common content is not loaded yet; call loadContent() before rendering.');
    }
    return commonContent;
}

export function getProjectSlugs(): ProjectSlug[] {
    return getCommonContent().projects.map((project) => project.slug);
}

export function findProject(slug: string | undefined): ProjectCommon | undefined {
    return getCommonContent().projects.find((project) => project.slug === slug);
}
