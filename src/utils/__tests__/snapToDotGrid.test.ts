import { snapToDotGrid } from '@/utils/snapToDotGrid';

// A centered grid: dots sit at width / 2 + k * spacing (and the same vertically).
const box = { width: 200, height: 100 };
const spacing = 18;

describe('snapToDotGrid', () => {
    it('keeps a point that is already on the center dot', () => {
        expect(snapToDotGrid({ x: 100, y: 50 }, box, spacing)).toEqual({ x: 100, y: 50 });
    });

    it('snaps to the nearest dot after the center', () => {
        expect(snapToDotGrid({ x: 105, y: 47 }, box, spacing)).toEqual({ x: 100, y: 50 });
        expect(snapToDotGrid({ x: 110, y: 61 }, box, spacing)).toEqual({ x: 118, y: 68 });
    });

    it('snaps to the nearest dot before the center', () => {
        expect(snapToDotGrid({ x: 80, y: 30 }, box, spacing)).toEqual({ x: 82, y: 32 });
    });

    it('may snap to a dot past the edge, so the spot slides out of view', () => {
        expect(snapToDotGrid({ x: 199, y: 99 }, box, spacing)).toEqual({ x: 208, y: 104 });
    });
});
