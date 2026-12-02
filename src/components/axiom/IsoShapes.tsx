/**
 * Abstract isometric shapes, drawn as vector cubes. Decoration only: hidden from assistive
 * technology, no text. Colours are the brand orange, a teal opposite it, and a warm off-white,
 * each as a light top face and two darker sides so the blocks read as solid on the black ground.
 */
type Hue = 'orange' | 'teal' | 'bone';
/** One cube: grid position x, y, height level z, and its colour. */
type Cube = [number, number, number, Hue];

const FACES: Record<Hue, { top: string; left: string; right: string }> = {
  orange: { top: '#ff3200', left: '#b82400', right: '#701600' },
  teal: { top: '#2bb5a8', left: '#12786f', right: '#0a4a45' },
  bone: { top: '#ece6dc', left: '#a39d92', right: '#5f5a52' },
};

const HALF_W = 24;
const HALF_H = 12;
const HEIGHT = 24;

export const SHAPES = {
  /** Steps climbing to the right. */
  stairs: [
    [0, 2, 0, 'bone'], [1, 2, 0, 'bone'], [2, 2, 0, 'teal'],
    [1, 1, 0, 'bone'], [1, 1, 1, 'bone'], [2, 1, 0, 'teal'], [2, 1, 1, 'teal'],
    [2, 0, 0, 'orange'], [2, 0, 1, 'orange'], [2, 0, 2, 'orange'],
  ],
  /** A tall block with two lower ones beside it. */
  tower: [
    [0, 0, 0, 'teal'], [0, 0, 1, 'teal'], [0, 0, 2, 'teal'], [0, 0, 3, 'orange'],
    [1, 0, 0, 'bone'], [1, 0, 1, 'bone'],
    [0, 1, 0, 'bone'],
    [2, 1, 0, 'orange'],
  ],
  /** Loose blocks on a floor, some stacked. */
  field: [
    [0, 0, 0, 'bone'], [2, 0, 0, 'teal'], [2, 0, 1, 'teal'],
    [1, 1, 0, 'orange'], [3, 1, 0, 'bone'],
    [0, 2, 0, 'teal'], [2, 2, 0, 'bone'], [2, 2, 1, 'orange'],
    [3, 3, 0, 'teal'],
  ],
  /** A ring of blocks round an empty centre. */
  ring: [
    [0, 0, 0, 'bone'], [1, 0, 0, 'teal'], [2, 0, 0, 'bone'],
    [0, 1, 0, 'orange'], [2, 1, 0, 'orange'], [2, 1, 1, 'orange'],
    [0, 2, 0, 'bone'], [0, 2, 1, 'teal'], [1, 2, 0, 'teal'], [2, 2, 0, 'bone'],
  ],
} satisfies Record<string, Cube[]>;

export type ShapeName = keyof typeof SHAPES;

/** Where a cube's top face is centred on the page. */
export function cubeCentre([x, y, z]: Cube | [number, number, number]): [number, number] {
  return [(x - y) * HALF_W, (x + y) * HALF_H - z * HEIGHT];
}

/** Cubes in the order they must be drawn so nearer ones cover farther ones. */
export function drawOrder(cubes: Cube[]): Cube[] {
  return [...cubes].sort((a, b) => a[0] + a[1] - (b[0] + b[1]) || a[2] - b[2]);
}

const points = (list: Array<[number, number]>) => list.map(([px, py]) => `${px},${py}`).join(' ');

export default function IsoShapes({ shape, className = '' }: { shape: ShapeName; className?: string }) {
  const cubes = drawOrder(SHAPES[shape] as Cube[]);
  const centres = cubes.map(cubeCentre);
  const minX = Math.min(...centres.map(([cx]) => cx)) - HALF_W;
  const maxX = Math.max(...centres.map(([cx]) => cx)) + HALF_W;
  const minY = Math.min(...centres.map(([, cy]) => cy)) - HALF_H;
  const maxY = Math.max(...centres.map(([, cy]) => cy)) + HALF_H + HEIGHT;
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={`${minX - 2} ${minY - 2} ${maxX - minX + 4} ${maxY - minY + 4}`}
      className={className}
    >
      {cubes.map((cube, i) => {
        const [cx, cy] = centres[i];
        const face = FACES[cube[3]];
        return (
          <g key={`${cube[0]}-${cube[1]}-${cube[2]}`} stroke="#050505" strokeWidth="1" strokeLinejoin="round">
            <polygon fill={face.left} points={points([[cx - HALF_W, cy], [cx, cy + HALF_H], [cx, cy + HALF_H + HEIGHT], [cx - HALF_W, cy + HEIGHT]])} />
            <polygon fill={face.right} points={points([[cx + HALF_W, cy], [cx, cy + HALF_H], [cx, cy + HALF_H + HEIGHT], [cx + HALF_W, cy + HEIGHT]])} />
            <polygon fill={face.top} points={points([[cx, cy - HALF_H], [cx + HALF_W, cy], [cx, cy + HALF_H], [cx - HALF_W, cy]])} />
          </g>
        );
      })}
    </svg>
  );
}
