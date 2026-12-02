import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface TextLinkProps {
  to: string;
  children: ReactNode;
  /** `accent` is cyan text, `plain` is the body colour. */
  tone?: 'accent' | 'plain';
  className?: string;
}

const hoverOnly = '[@media(hover:hover)_and_(pointer:fine)]';

/** A link that reads as text, with an arrow that nudges 2px right on hover. */
export function TextLink({ to, children, tone = 'accent', className = '' }: TextLinkProps) {
  return (
    <Link
      to={to}
      className={`group inline-flex min-h-11 items-center gap-2 py-2 text-sm font-medium transition-[color,transform] duration-150 ease-out-strong active:scale-[0.98] ${
        tone === 'accent' ? `text-cyan ${hoverOnly}:hover:text-fg` : `text-fg ${hoverOnly}:hover:text-cyan`
      } ${className}`.trim()}
    >
      <span>{children}</span>
      <ArrowRight
        aria-hidden="true"
        strokeWidth={1.75}
        className={`size-4 shrink-0 transition-transform duration-150 ease-out-strong motion-reduce:transition-none ${hoverOnly}:group-hover:translate-x-0.5`}
      />
    </Link>
  );
}
