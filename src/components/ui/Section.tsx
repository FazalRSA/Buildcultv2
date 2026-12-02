import type { ReactNode } from 'react';

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  bordered?: boolean;
}

/** A full-width band with the standard column inside. */
export function Section({ id, children, className = '', bordered = false }: SectionProps) {
  return (
    <section id={id} className={`py-20 sm:py-28 ${bordered ? 'border-t border-line' : ''} ${className}`.trim()}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8">{children}</div>
    </section>
  );
}
