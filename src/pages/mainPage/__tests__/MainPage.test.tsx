import { screen, waitFor, within } from '@testing-library/react';
import i18n from 'i18next';

import { fetchProfilePhoto } from '@/apis/profileApi';
import { getProjectSlugs } from '@/config/content';
import { MainPage } from '@/pages/mainPage/MainPage';
import { renderWithProviders } from '@/test/renderWithProviders';
import { calculateYearsOfPraxis } from '@/utils/calculateYearsOfPraxis';
import { numberToWords } from '@/utils/numberToWords';

const mockConfig = vi.hoisted(() => ({ isOpenToWork: true }));

vi.mock('@/apis/profileApi', () => ({ fetchProfilePhoto: vi.fn() }));

vi.mock('@/config/siteConfig', () => ({
    IT_START_DATE: '01-2019',
    get IS_OPEN_TO_WORK() {
        return mockConfig.isOpenToWork;
    },
}));

// Expected text is read from the locale files, so the tests survive copy changes.
const base = 'pages.mainPage';
const NOW = new Date('2026-06-15T12:00:00Z');

const yearsOfPraxis = () => {
    const count = calculateYearsOfPraxis('01-2019', NOW);
    return {
        count,
        yearsWord: numberToWords(count, 'en'),
        yearsWordAfterPo: numberToWords(count, 'en', 'afterPo'),
    };
};

describe('MainPage', () => {
    beforeEach(() => {
        // Only Date is faked: the years of praxis read the clock, user-event still needs timers.
        vi.useFakeTimers({ toFake: ['Date'] });
        vi.setSystemTime(NOW);
        // jsdom has no object URLs.
        URL.createObjectURL = vi.fn(() => 'blob:profile');
        URL.revokeObjectURL = vi.fn();
        vi.mocked(fetchProfilePhoto).mockResolvedValue(new Blob(['photo']));
    });

    afterEach(() => {
        vi.useRealTimers();
        mockConfig.isOpenToWork = true;
    });

    it('has one h1 that reads as one phrase and the four sections in order', () => {
        renderWithProviders(<MainPage />);
        const t = i18n.getFixedT('en');
        const years = yearsOfPraxis();

        const h1 = screen.getByRole('heading', { level: 1 });
        expect(h1).toHaveTextContent(new RegExp(`^${years.count}\\D`));
        expect(h1).toHaveTextContent(
            `${t(`${base}.hero.titleLine1`, years)} ${t(`${base}.hero.titleLine2`)}`,
        );
        const sections = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
        expect(sections).toEqual([
            t(`${base}.experience.title`, years),
            t(`${base}.projects.title`),
            t(`${base}.about.title`),
            t(`${base}.contact.title`),
        ]);
    });

    it('lists the four projects in card order', () => {
        renderWithProviders(<MainPage />);
        const t = i18n.getFixedT('en');

        const titles = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
        expect(getProjectSlugs()).toEqual([
            'moje-hory',
            'self-hosted',
            'agent-rules',
            'three-glasses',
        ]);
        expect(titles.slice(-4)).toEqual(
            getProjectSlugs().map((slug) => t(`pages.projectPage.projects.${slug}.card.title`)),
        );
    });

    it('wraps the project cards in the privacy and security perimeter', () => {
        renderWithProviders(<MainPage />);
        const t = i18n.getFixedT('en');
        const perimeterBase = `${base}.projects.perimeter`;

        const perimeter = within(
            screen.getByRole('group', { name: t(`${perimeterBase}.groupLabel`) }),
        );
        expect(perimeter.getAllByRole('article')).toHaveLength(4);
        expect(
            perimeter.getByRole('link', {
                name: (name) => name.startsWith(t(`${perimeterBase}.label`)),
            }),
        ).toHaveAttribute('href', '/privacy-by-design');
        // Mobile and desktop variants of the footer link; CSS shows one of them.
        const footerLinks = perimeter.getAllByRole('link', {
            name: (name) => name.includes(t(`${perimeterBase}.linkTitle`)),
        });
        expect(footerLinks).toHaveLength(2);
        footerLinks.forEach((link) => expect(link).toHaveAttribute('href', '/privacy-by-design'));
    });

    it('shows the availability badge when open to work', () => {
        renderWithProviders(<MainPage />);
        const t = i18n.getFixedT('en');

        expect(screen.getByText(t(`${base}.hero.availability.openToWork`))).toBeInTheDocument();
    });

    it('hides the availability badge when not open to work', () => {
        mockConfig.isOpenToWork = false;
        renderWithProviders(<MainPage />);
        const t = i18n.getFixedT('en');

        expect(
            screen.queryByText(t(`${base}.hero.availability.openToWork`)),
        ).not.toBeInTheDocument();
    });

    it('shows a placeholder in the photo button while the photo loads', () => {
        vi.mocked(fetchProfilePhoto).mockReturnValue(new Promise(() => {}));
        renderWithProviders(<MainPage />);
        const t = i18n.getFixedT('en');

        const button = screen.getByRole('button', { name: t(`${base}.about.photo.enlarge`) });

        expect(within(button).getByRole('img')).not.toHaveAttribute('src');
        expect(within(button).getByText(t(`${base}.about.photo.placeholderLabel`))).toBeVisible();
    });

    it('shows the fetched profile photo in the photo button', async () => {
        renderWithProviders(<MainPage />);
        const t = i18n.getFixedT('en');

        const button = screen.getByRole('button', { name: t(`${base}.about.photo.enlarge`) });

        await waitFor(() =>
            expect(within(button).getByRole('img')).toHaveAttribute('src', 'blob:profile'),
        );
    });

    it('keeps the placeholder when the photo cannot be loaded', async () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
        vi.mocked(fetchProfilePhoto).mockRejectedValue(new Error('offline'));
        renderWithProviders(<MainPage />);
        const t = i18n.getFixedT('en');

        await waitFor(() => expect(warn).toHaveBeenCalled());

        const button = screen.getByRole('button', { name: t(`${base}.about.photo.enlarge`) });
        expect(within(button).getByText(t(`${base}.about.photo.placeholderLabel`))).toBeVisible();
        warn.mockRestore();
    });

    it('opens the photo overlay with the fetched photo', async () => {
        const { default: userEvent } = await import('@testing-library/user-event');
        renderWithProviders(<MainPage />);
        const t = i18n.getFixedT('en');

        await userEvent.click(
            screen.getByRole('button', { name: t(`${base}.about.photo.enlarge`) }),
        );

        const dialog = screen.getByRole('dialog', { name: t(`${base}.about.photo.dialogLabel`) });
        await waitFor(() =>
            expect(within(dialog).getByRole('img')).toHaveAttribute('src', 'blob:profile'),
        );
        expect(fetchProfilePhoto).toHaveBeenCalledTimes(1);
    });
});
