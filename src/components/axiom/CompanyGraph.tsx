import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PILLARS, pillarPath } from '../../content/pillars';

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2') ?? canvas.getContext('webgl');
    if (!context) return false;
    context.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

const labelLink =
  'glass flex min-h-11 items-center justify-center rounded-md px-2.5 py-1.5 text-center font-mono text-[11px] leading-tight uppercase tracking-[0.06em] text-fg sm:px-3 sm:text-xs sm:tracking-[0.1em] ' +
  'transition-colors duration-150 ease-out-strong active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:border-cyan';

/**
 * Your company at the centre, joined to the six services Axiom offers. The six links are
 * real links in a list, so the diagram reads and works without WebGL: there it is a plain grid. The box has the same shape in both states, so nothing around it moves when the scene loads.
 * Where WebGL is available the 3D scene is loaded on demand and the same links sit over its nodes.
 */
export default function CompanyGraph() {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const centre = useRef<HTMLParagraphElement>(null);
  const labels = useRef<Array<HTMLLIElement | null>>([]);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const container = box.current;
    const surface = canvas.current;
    const centreEl = centre.current;
    const nodeEls = labels.current.filter((el): el is HTMLLIElement => el !== null);
    if (!container || !surface || !centreEl || nodeEls.length !== PILLARS.length || !supportsWebGL()) return;

    let cancelled = false;
    let handle: { dispose: () => void; setRunning: (running: boolean) => void } | null = null;
    let observer: IntersectionObserver | null = null;
    let inView = true;
    const sync = () => handle?.setRunning(inView && document.visibilityState === 'visible');
    const reduce = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    import('./CompanyGraphScene')
      .then(({ startCompanyGraph }) => {
        if (cancelled) return;
        setLive(true);
        handle = startCompanyGraph(container, surface, centreEl, nodeEls, !reduce, () => setLive(false));
        if (typeof IntersectionObserver !== 'undefined') {
          observer = new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting;
            sync();
          });
          observer.observe(container);
        }
        document.addEventListener('visibilitychange', sync);
        sync();
      })
      .catch(() => setLive(false));

    return () => {
      cancelled = true;
      observer?.disconnect();
      document.removeEventListener('visibilitychange', sync);
      handle?.dispose();
    };
  }, []);

  // Without the scene the labels must not keep the positions it gave them.
  useEffect(() => {
    if (live) return;
    centre.current?.style.removeProperty('transform');
    labels.current.forEach((el) => el?.style.removeProperty('transform'));
  }, [live]);

  const placed = live ? 'absolute left-0 top-0 w-max max-w-[6.5rem] sm:max-w-[10rem] will-change-transform' : '';

  return (
    <div
      ref={box}
      className="relative aspect-square w-full overflow-hidden rounded-xl border border-line bg-card sm:aspect-[5/4]"
    >
      <canvas ref={canvas} aria-hidden="true" className={live ? 'absolute inset-0 size-full' : 'hidden'} />
      <nav
        aria-label="What Axiom builds around your company"
        className={live ? '' : 'absolute inset-0 flex overflow-y-auto p-4 sm:p-8'}
      >
        <div className={live ? '' : 'm-auto w-full space-y-4'}>
        <p
          ref={centre}
          className={`${placed} rounded-md border-2 border-cyan bg-black px-3 py-2 text-center font-display text-xs font-bold tracking-tight whitespace-nowrap text-fg sm:px-4 sm:text-[1rem]`}
        >
          Your company
        </p>
        <ul className={live ? '' : 'grid grid-cols-2 gap-3'}>
          {PILLARS.map((pillar, i) => (
            <li
              key={pillar.slug}
              ref={(el) => {
                labels.current[i] = el;
              }}
              className={placed}
            >
              <Link to={pillarPath(pillar.slug)} className={labelLink}>
                {pillar.short}
              </Link>
            </li>
          ))}
        </ul>
        </div>
      </nav>
    </div>
  );
}
