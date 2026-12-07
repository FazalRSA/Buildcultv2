import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../../content/axiom';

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
  'block border border-white/25 bg-black/85 px-3 py-2 font-mono text-[10px] sm:text-xs uppercase tracking-[0.1em] text-white hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors text-center';

/**
 * Your company at the centre, joined to the four things Axiom builds around it. The four links are
 * real links in a list, so the diagram reads and works without WebGL: there it is a plain grid.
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
    if (!container || !surface || !centreEl || nodeEls.length !== SERVICES.length || !supportsWebGL()) return;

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

  const placed = live ? 'absolute left-0 top-0 w-max max-w-[6.75rem] sm:max-w-[11rem] will-change-transform' : '';

  return (
    <div
      ref={box}
      className={`relative w-full border border-white/10 bg-neutral-950/60 ${live ? 'aspect-square sm:aspect-[5/4] overflow-hidden' : 'p-5 sm:p-8'}`}
    >
      <canvas ref={canvas} aria-hidden="true" className={live ? 'absolute inset-0 size-full' : 'hidden'} />
      <nav aria-label="What Axiom builds around your company" className={live ? '' : 'space-y-4'}>
        <p
          ref={centre}
          className={`${placed} border-2 border-accent bg-black px-4 py-2 font-sans font-black uppercase tracking-tight text-xs sm:text-base text-white text-center whitespace-nowrap`}
        >
          Your company
        </p>
        <ul className={live ? '' : 'grid grid-cols-1 sm:grid-cols-2 gap-3'}>
          {SERVICES.map((service, i) => (
            <li
              key={service.slug}
              ref={(el) => {
                labels.current[i] = el;
              }}
              className={placed}
            >
              <Link to={`/${service.slug}`} className={labelLink}>
                {service.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
