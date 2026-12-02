import type { ButtonHTMLAttributes, MouseEventHandler, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Variant = 'primary' | 'secondary';

const variantClass = (variant: Variant) => (variant === 'primary' ? 'btn-primary' : 'btn-secondary');

interface ButtonLinkProps {
  to?: string;
  href?: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

/** A link that looks like a button. `to` is an internal route, `href` is any other address. */
export function ButtonLink({ to, href, variant = 'primary', children, className = '', onClick }: ButtonLinkProps) {
  const classes = `btn ${variantClass(variant)} ${className}`.trim();
  if (to !== undefined) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }
  const external = href !== undefined && /^https?:\/\//i.test(href);
  return (
    <a
      href={href}
      className={classes}
      onClick={onClick}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant };

/** A real button with the same look as `ButtonLink`. */
export function Button({ variant = 'primary', type = 'button', className = '', children, ...rest }: ButtonProps) {
  return (
    <button type={type} className={`btn ${variantClass(variant)} ${className}`.trim()} {...rest}>
      {children}
    </button>
  );
}
