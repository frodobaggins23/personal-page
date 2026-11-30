import { render, screen } from '@testing-library/react';

import { ContentImage } from '@/components/contentImage/ContentImage';

describe('ContentImage', () => {
    it('renders an image with its accessible name and intrinsic size', () => {
        render(<ContentImage src="/images/a.webp" alt="Home screen" width={396} height={851} />);

        const image = screen.getByRole('img', { name: 'Home screen' });
        expect(image).toHaveAttribute('src', '/images/a.webp');
        expect(image).toHaveAttribute('width', '396');
        expect(image).toHaveAttribute('height', '851');
    });

    it('loads lazily and decodes asynchronously', () => {
        render(<ContentImage src="/images/a.webp" alt="Home screen" width={396} height={851} />);

        const image = screen.getByRole('img', { name: 'Home screen' });
        expect(image).toHaveAttribute('loading', 'lazy');
        expect(image).toHaveAttribute('decoding', 'async');
    });

    it('applies the given class name', () => {
        render(
            <ContentImage
                src="/images/a.webp"
                alt="Home screen"
                width={396}
                height={851}
                className="rounded-panel"
            />,
        );

        expect(screen.getByRole('img', { name: 'Home screen' })).toHaveClass('rounded-panel');
    });

    describe('with image data', () => {
        const data = new Blob(['image-bytes'], { type: 'image/webp' });

        beforeEach(() => {
            // jsdom has no object URLs.
            URL.createObjectURL = vi.fn(() => 'blob:profile');
            URL.revokeObjectURL = vi.fn();
        });

        it('shows the data through an object URL', () => {
            render(<ContentImage data={data} alt="Portrait" width={640} height={640} />);

            expect(URL.createObjectURL).toHaveBeenCalledWith(data);
            expect(screen.getByRole('img', { name: 'Portrait' })).toHaveAttribute(
                'src',
                'blob:profile',
            );
        });

        it('releases the object URL on unmount', () => {
            const { unmount } = render(
                <ContentImage data={data} alt="Portrait" width={640} height={640} />,
            );

            unmount();

            expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:profile');
        });
    });
});
