import { Link } from 'react-router-dom';
import { FOOTER_GROUPS, SITE } from '../content/site';
import { Wordmark } from './ui';

export default function Footer() {
  return (
    <footer className="border-t border-line bg-black">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
          <div className="space-y-4">
            <Link to="/" aria-label="Axiom Operations, home" className="inline-flex min-h-11 items-center rounded-md">
              <Wordmark className="text-3xl" />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted">{SITE.tagline}</p>
          </div>
          <nav aria-label="Footer" className="grid gap-8 sm:grid-cols-3">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.heading}>
                <h2 className="eyebrow mb-3">{group.heading}</h2>
                <ul className="m-0 list-none space-y-1 p-0">
                  {group.links.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="inline-flex min-h-11 items-center text-sm text-muted transition-colors duration-150 ease-out-strong [@media(hover:hover)_and_(pointer:fine)]:hover:text-fg"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-12 border-t border-line pt-6 text-sm text-muted">
          © {new Date().getFullYear()} {SITE.name}
        </div>
      </div>
    </footer>
  );
}
