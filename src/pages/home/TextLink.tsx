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
      className={`group inline-flex min-h-11 items-center py-2 text-sm font-medium transition-[color,transform] duration-150 ease-out-strong active:scale-[0.98] ${
        tone === 'accent' ? `text-cyan ${hoverOnly}:hover:text-fg` : `text-fg ${hoverOnly}:hover:text-cyan`
      } ${className}`.trim()}
    >
      {/* The arrow is inline, so on a link that wraps it follows the last word instead of floating at the far edge. */}
      <span>
        {children}
        <ArrowRight
          aria-hidden="true"
          strokeWidth={1.75}
          className={`ml-1.5 inline-block size-4 align-[-3px] transition-transform duration-150 ease-out-strong motion-reduce:transition-none ${hoverOnly}:group-hover:translate-x-0.5`}
        />
      </span>
    </Link>
  );
}
