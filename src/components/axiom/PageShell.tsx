import type { ReactNode } from 'react';
import Navigation from '../Navigation';
import Footer from '../Footer';
import { usePageMeta } from '../../lib/usePageMeta';

interface PageShellProps {
  eyebrow: string;
  title: string;
  lede: string;
  children: ReactNode;
  meta?: { title?: string; description?: string; path?: string };
  aside?: ReactNode;
}

/** The frame for every Axiom page: navigation, one h1, the page's content and the footer. */
export default function PageShell({ eyebrow, title, lede, children, meta, aside }: PageShellProps) {
  usePageMeta({
    title: meta?.title ?? title,
    description: meta?.description ?? lede,
    path: meta?.path,
  });

  return (
    <div className="min-h-screen overflow-x-hidden bg-black text-fg">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-fg focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-black"
      >
        Skip to content
      </a>
      <Navigation />
      <main id="main">
        <div className="grid-lines border-b border-line pt-32 pb-16 sm:pt-40 sm:pb-24">
          <div className={`mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 ${aside ? 'lg:grid-cols-2' : ''}`}>
            <header className="max-w-3xl space-y-5 lg:max-w-none">
              <p className="eyebrow">{eyebrow}</p>
              <h1 className="h-display text-4xl text-fg sm:text-6xl">{title}</h1>
              <p className="max-w-[65ch] text-base leading-relaxed text-muted sm:text-lg">{lede}</p>
            </header>
            {aside && <div className="min-w-0">{aside}</div>}
          </div>
        </div>
        {children}
      </main>
      <Footer />
    </div>
  );
}
