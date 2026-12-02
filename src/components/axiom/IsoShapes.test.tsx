import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import IsoShapes, { SHAPES, cubeCentre, drawOrder, type ShapeName } from './IsoShapes';

describe('IsoShapes', () => {
  it.each(Object.keys(SHAPES) as ShapeName[])('%s draws three faces per cube and is hidden from assistive technology', (shape) => {
    const { container } = render(<IsoShapes shape={shape} />);
    const svg = container.querySelector('svg') as SVGSVGElement;
    expect(svg.getAttribute('aria-hidden')).toBe('true');
    expect(svg.querySelectorAll('polygon')).toHaveLength(SHAPES[shape].length * 3);
    expect(svg.textContent).toBe('');
    expect(svg.getAttribute('viewBox')?.split(' ').map(Number).every(Number.isFinite)).toBe(true);
  });

  it('no shape puts two cubes in the same place, and no cube floats', () => {
    for (const cubes of Object.values(SHAPES)) {
      const keys = cubes.map(([x, y, z]) => `${x},${y},${z}`);
      expect(new Set(keys).size).toBe(keys.length);
      for (const [x, y, z] of cubes) {
        if (z > 0) expect(keys).toContain(`${x},${y},${z - 1}`);
      }
    }
  });

  it('draws farther and lower cubes first, so nearer ones cover them', () => {
    const order = drawOrder([[1, 1, 0, 'grey'], [0, 0, 1, 'violet'], [0, 0, 0, 'violet']]);
    expect(order.map(([x, y, z]) => `${x}${y}${z}`)).toEqual(['000', '001', '110']);
  });

  it('a higher cube sits higher on the page', () => {
    expect(cubeCentre([0, 0, 1])[1]).toBeLessThan(cubeCentre([0, 0, 0])[1]);
  });
});
