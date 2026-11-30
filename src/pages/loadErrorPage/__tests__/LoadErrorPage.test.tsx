import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { LoadErrorPage } from '@/pages/loadErrorPage/LoadErrorPage';
import { loadErrorText } from '@/pages/loadErrorPage/loadErrorText';

describe('LoadErrorPage', () => {
    it.each(['cs', 'en'] as const)('explains the failure in %s', (language) => {
        render(<LoadErrorPage language={language} onRetry={() => {}} />);
        const text = loadErrorText[language];

        expect(screen.getByRole('heading', { level: 1, name: text.title })).toBeInTheDocument();
        expect(screen.getByText(text.body)).toBeInTheDocument();
        expect(document.title).toBe(text.title);
    });

    it('retries from the button', async () => {
        const onRetry = vi.fn();
        render(<LoadErrorPage language="en" onRetry={onRetry} />);

        await userEvent.click(screen.getByRole('button', { name: loadErrorText.en.retry }));

        expect(onRetry).toHaveBeenCalledTimes(1);
    });
});
