/**
 * Abstract isometric shapes, drawn as vector cubes. Decoration only: hidden from assistive
 * technology, no text. Colours are cyan, violet and a neutral grey, each as a light top face and two
 * darker sides so the blocks read as solid on the black ground.
 */
export type Hue = 'cyan' | 'violet' | 'grey';
/** One cube: grid position x, y, height level z, and its colour. */
type Cube = [number, number, number, Hue];

const FACES: Record<Hue, { top: string; left: string; right: string }> = {
  cyan: { top: '#00DFD8', left: '#00928d', right: '#005a57' },
  violet: { top: '#7928CA', left: '#561d90', right: '#361259' },
  grey: { top: '#EDEDED', left: '#888888', right: '#333333' },
};

const HALF_W = 24;
const HALF_H = 12;
const HEIGHT = 24;

export const SHAPES = {
  /** Steps climbing to the right. */
  stairs: [
    [0, 2, 0, 'grey'], [1, 2, 0, 'grey'], [2, 2, 0, 'violet'],
    [1, 1, 0, 'grey'], [1, 1, 1, 'grey'], [2, 1, 0, 'violet'], [2, 1, 1, 'violet'],
    [2, 0, 0, 'cyan'], [2, 0, 1, 'cyan'], [2, 0, 2, 'cyan'],
  ],
  /** A tall block with two lower ones beside it. */
  tower: [
    [0, 0, 0, 'violet'], [0, 0, 1, 'violet'], [0, 0, 2, 'violet'], [0, 0, 3, 'cyan'],
    [1, 0, 0, 'grey'], [1, 0, 1, 'grey'],
    [0, 1, 0, 'grey'],
    [2, 1, 0, 'cyan'],
  ],
  /** Loose blocks on a floor, some stacked. */
  field: [
    [0, 0, 0, 'grey'], [2, 0, 0, 'violet'], [2, 0, 1, 'violet'],
    [1, 1, 0, 'cyan'], [3, 1, 0, 'grey'],
    [0, 2, 0, 'violet'], [2, 2, 0, 'grey'], [2, 2, 1, 'cyan'],
    [3, 3, 0, 'violet'],
  ],
  /** A ring of blocks round an empty centre. */
  ring: [
    [0, 0, 0, 'grey'], [1, 0, 0, 'violet'], [2, 0, 0, 'grey'],
    [0, 1, 0, 'cyan'], [2, 1, 0, 'cyan'], [2, 1, 1, 'cyan'],
    [0, 2, 0, 'grey'], [0, 2, 1, 'violet'], [1, 2, 0, 'violet'], [2, 2, 0, 'grey'],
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
          <g key={`${cube[0]}-${cube[1]}-${cube[2]}`} stroke="#000000" strokeWidth="1" strokeLinejoin="round">
            <polygon fill={face.left} points={points([[cx - HALF_W, cy], [cx, cy + HALF_H], [cx, cy + HALF_H + HEIGHT], [cx - HALF_W, cy + HEIGHT]])} />
            <polygon fill={face.right} points={points([[cx + HALF_W, cy], [cx, cy + HALF_H], [cx, cy + HALF_H + HEIGHT], [cx + HALF_W, cy + HEIGHT]])} />
            <polygon fill={face.top} points={points([[cx, cy - HALF_H], [cx + HALF_W, cy], [cx, cy + HALF_H], [cx - HALF_W, cy]])} />
          </g>
        );
      })}
    </svg>
  );
}
