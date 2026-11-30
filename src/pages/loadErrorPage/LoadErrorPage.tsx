import { RotateCw } from 'lucide-react';

import { Container } from '@/components/container/Container';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { loadErrorText } from '@/pages/loadErrorPage/loadErrorText';
import type { Language } from '@/utils/setLanguage';

interface LoadErrorPageProps {
    language: Language;
    onRetry: () => void;
}

/** Rendered instead of the app when the content could not be fetched from the API. */
export function LoadErrorPage({ language, onRetry }: LoadErrorPageProps) {
    const text = loadErrorText[language];
    useDocumentTitle(text.title);

    return (
        <main>
            <Container className="flex flex-col gap-4 py-16 lg:gap-5 lg:py-28">
                <h1 className="m-0 text-[2.875rem] leading-none font-bold tracking-tight lg:text-[clamp(2.875rem,6.4vw,5.5rem)] lg:leading-[0.95] lg:tracking-[-0.03em]">
                    {text.title}
                </h1>
                <p className="m-0 max-w-155 text-lg leading-normal text-fg-muted lg:text-[1.375rem]">
                    {text.body}
                </p>
                <button
                    type="button"
                    onClick={onRetry}
                    className="inline-flex min-h-12 cursor-pointer items-center gap-2 self-start rounded-btn border-0 bg-accent px-5 font-bold text-on-accent"
                >
                    <RotateCw size={18} strokeWidth={2.4} aria-hidden="true" />
                    {text.retry}
                </button>
            </Container>
        </main>
    );
}
