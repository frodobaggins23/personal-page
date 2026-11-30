export interface Point {
    x: number;
    y: number;
}

/**
 * Nearest dot of a grid centered in the box (dots at `size / 2 + k * spacing`), so a spot
 * drawn around it always covers whole dots. The result may lie outside the box near its edges.
 */
export function snapToDotGrid(
    point: Point,
    box: { width: number; height: number },
    spacing: number,
): Point {
    const snap = (value: number, size: number) =>
        size / 2 + Math.round((value - size / 2) / spacing) * spacing;
    return { x: snap(point.x, box.width), y: snap(point.y, box.height) };
}
