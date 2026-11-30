import { useEffect, useRef } from 'react';

/** A public path (bundled images) or raw data (images fetched from the API). */
type ImageSource = { src: string; data?: never } | { data: Blob; src?: never };

type ContentImageProps = ImageSource & {
    /** Accessible name, from the locale files. */
    alt: string;
    /** Intrinsic size in px; lets the browser reserve space before the file loads. */
    width: number;
    height: number;
    className?: string;
};

export function ContentImage({ src, data, alt, width, height, className = '' }: ContentImageProps) {
    const imageRef = useRef<HTMLImageElement>(null);

    // Set on the element, not via state, so every object URL is revoked with the effect that made it.
    useEffect(() => {
        const image = imageRef.current;
        if (!data || !image) {
            return;
        }
        const objectUrl = URL.createObjectURL(data);
        image.src = objectUrl;
        return () => URL.revokeObjectURL(objectUrl);
    }, [data]);

    return (
        <img
            ref={imageRef}
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading="lazy"
            decoding="async"
            className={className}
        />
    );
}
