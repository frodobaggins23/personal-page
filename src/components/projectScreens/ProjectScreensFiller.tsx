import type { PointerEvent } from 'react';
import { useRef } from 'react';

import { snapToDotGrid } from '@/utils/snapToDotGrid';

// Mirrors the spacing of the `dot-grid` utility in theme.css.
const DOT_SPACING = 18;

/**
 * Purely decorative panel in place of the screenshots for a project without its own.
 * A circle of orange dots follows the mouse and slides out of view past the edges.
 * Desktop only: on mobile the page goes straight on to the next section.
 */
export function ProjectScreensFiller() {
    const spotRef = useRef<HTMLDivElement>(null);

    // Written straight to the style so following the mouse never re-renders.
    const moveSpot = (event: PointerEvent<HTMLDivElement>) => {
        const spot = spotRef.current;
        if (event.pointerType !== 'mouse' || !spot) {
            return;
        }
        const rect = spot.getBoundingClientRect();
        const { x, y } = snapToDotGrid(
            { x: event.clientX - rect.left, y: event.clientY - rect.top },
            { width: rect.width, height: rect.height },
            DOT_SPACING,
        );
        spot.style.setProperty('--spot-x', `${x}px`);
        spot.style.setProperty('--spot-y', `${y}px`);
    };

    return (
        <div
            aria-hidden="true"
            onPointerMove={moveSpot}
            className="dot-grid group relative hidden h-20 overflow-hidden rounded-panel border border-card-border bg-surface lg:block"
        >
            <div
                ref={spotRef}
                className="dot-grid dot-grid-spot absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none"
            />
        </div>
    );
}
