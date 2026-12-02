import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'li' | 'article';
  to?: string;
}

/** A card whose border turns to a cyan and violet gradient on hover and focus. */
export function GlowCard({ children, className = '', as: Tag = 'div', to }: GlowCardProps) {
  return (
    <Tag className={`glow-card ${className}`.trim()}>
      {to ? (
        <Link to={to} className="glow-card-inner block h-full">
          {children}
        </Link>
      ) : (
        <div className="glow-card-inner">{children}</div>
      )}
    </Tag>
  );
}
