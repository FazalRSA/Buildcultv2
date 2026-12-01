import type { ReactNode } from 'react';
import Navigation from '../Navigation';
import Footer from '../Footer';

interface PageShellProps {
  eyebrow: string;
  title: string;
  lede: string;
  children: ReactNode;
}

/** The frame for every Axiom page: navigation, one h1, the page's content and the footer. */
export default function PageShell({ eyebrow, title, lede, children }: PageShellProps) {
  return (
    <div className="min-h-screen bg-brutal-black text-white overflow-x-hidden">
      <Navigation />
      <main className="pt-32 sm:pt-40 pb-24 sm:pb-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-20">
          <header className="space-y-5 max-w-3xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent">{eyebrow}</p>
            <h1 className="font-sans font-black uppercase tracking-tight text-4xl sm:text-6xl leading-[0.95]">{title}</h1>
            <p className="text-white/75 leading-relaxed text-base sm:text-lg">{lede}</p>
          </header>
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}
