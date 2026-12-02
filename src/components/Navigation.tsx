import { Fragment, useEffect, useId, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { CTA, NAV, type NavEntry, type NavLinkItem } from '../content/site';
import { ButtonLink, Wordmark } from './ui';

type MenuEntry = Extract<NavEntry, { kind: 'menu' }>;

const triggerClass =
  'inline-flex min-h-11 items-center gap-1.5 rounded-md px-3 text-sm font-medium text-muted ' +
  'transition-colors duration-150 ease-out-strong';
const triggerHover = '[@media(hover:hover)_and_(pointer:fine)]:hover:text-fg';

/** One link inside a dropdown or the mobile panel. Links with a hash are never marked as the current page. */
function MenuLink({ item, onNavigate, showDescription = true }: { item: NavLinkItem; onNavigate: () => void; showDescription?: boolean }) {
  const className = ({ isActive }: { isActive?: boolean }) =>
    `flex min-h-11 flex-col justify-center rounded-lg px-3 py-2 transition-colors duration-150 ease-out-strong ` +
    `[@media(hover:hover)_and_(pointer:fine)]:hover:bg-black ${isActive ? 'bg-black' : ''}`;
  const body = (
    <>
      <span className="block text-sm font-medium text-fg">{item.label}</span>
      {showDescription && item.description && <span className="mt-0.5 block text-sm leading-snug text-muted">{item.description}</span>}
    </>
  );
  if (item.to.includes('#')) {
    return (
      <Link to={item.to} onClick={onNavigate} className={className({})}>
        {body}
      </Link>
    );
  }
  return (
    <NavLink to={item.to} end onClick={onNavigate} className={className}>
      {body}
    </NavLink>
  );
}

function Dropdown({
  entry,
  open,
  onToggle,
  onNavigate,
  buttonRef,
}: {
  entry: MenuEntry;
  open: boolean;
  onToggle: () => void;
  onNavigate: () => void;
  buttonRef: (el: HTMLButtonElement | null) => void;
}) {
  const panelId = useId();
  const reduce = useReducedMotion();
  return (
    <div className="relative" data-nav-menu>
      <button
        type="button"
        ref={buttonRef}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={onToggle}
        className={`${triggerClass} ${triggerHover} ${open ? 'text-fg' : ''}`}
      >
        {entry.label}
        <ChevronDown
          aria-hidden="true"
          size={16}
          className={`transition-transform duration-150 ease-out-strong ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <motion.div
          id={panelId}
          initial={reduce ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.15, ease: [0.23, 1, 0.32, 1] }}
          className="absolute left-0 top-full mt-2 w-[22rem] max-w-[calc(100vw-2rem)] rounded-xl border border-line bg-card p-2 shadow-[0_16px_48px_rgba(0,0,0,0.6)]"
        >
          <ul className="m-0 list-none p-0">
            {entry.items.map((item) => (
              <li key={item.to}>
                <MenuLink item={item} onNavigate={onNavigate} />
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </div>
  );
}

export default function Navigation() {
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const buttons = useRef<Record<string, HTMLButtonElement | null>>({});
  const menuButton = useRef<HTMLButtonElement | null>(null);
  const mobileId = useId();
  const mobilePanel = useRef<HTMLDivElement | null>(null);

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    if (!openMenu && !mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (openMenu) {
        const button = buttons.current[openMenu];
        setOpenMenu(null);
        button?.focus();
      } else {
        setMobileOpen(false);
        menuButton.current?.focus();
      }
    };
    const onPointerDown = (event: Event) => {
      if (openMenu && !(event.target as Element | null)?.closest?.('[data-nav-menu]')) setOpenMenu(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [openMenu, mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // The page behind the menu cannot be reached with Tab or a screen reader while it is open.
    const behind = Array.from(document.querySelectorAll('main, footer'));
    behind.forEach((el) => el.setAttribute('inert', ''));
    mobilePanel.current?.querySelector<HTMLElement>('a')?.focus();
    return () => {
      document.body.style.overflow = previous;
      behind.forEach((el) => el.removeAttribute('inert'));
    };
  }, [mobileOpen]);

  // The menu is only for narrow screens: close it if the window grows past the point where it hides.
  useEffect(() => {
    if (!mobileOpen || typeof window.matchMedia !== 'function') return;
    const query = window.matchMedia('(min-width: 1024px)');
    const onChange = () => {
      if (query.matches) setMobileOpen(false);
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, [mobileOpen]);

  return (
    <>
      <header className="glass fixed inset-x-0 top-0 z-50 h-16 border-x-0 border-t-0 border-b border-line">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link to="/" aria-label="Axiom Operations, home" className="inline-flex min-h-11 items-center rounded-md" onClick={closeAll}>
          <Wordmark className="text-2xl" />
        </Link>

        <nav aria-label="Main" className="hidden flex-1 items-center justify-center gap-1 lg:flex">
          {NAV.map((entry) =>
            entry.kind === 'menu' ? (
              <Fragment key={entry.label}>
                <Dropdown
                  entry={entry}
                  open={openMenu === entry.label}
                  onToggle={() => setOpenMenu(openMenu === entry.label ? null : entry.label)}
                  onNavigate={closeAll}
                  buttonRef={(el) => {
                    buttons.current[entry.label] = el;
                  }}
                />
              </Fragment>
            ) : (
              <NavLink
                key={entry.label}
                to={entry.to}
                end
                className={({ isActive }) =>
                  `${triggerClass} ${triggerHover} ${isActive ? 'text-fg' : ''}`
                }
              >
                {entry.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ButtonLink to={CTA.login.to} variant="secondary">
            {CTA.login.label}
          </ButtonLink>
          <ButtonLink to={CTA.audit.to} variant="primary">
            {CTA.audit.label}
          </ButtonLink>
        </div>

        <button
          type="button"
          ref={menuButton}
          aria-expanded={mobileOpen}
          aria-controls={mobileOpen ? mobileId : undefined}
          aria-label={mobileOpen ? 'Close menu' : 'Menu'}
          onClick={() => setMobileOpen((value) => !value)}
          className="inline-flex size-11 items-center justify-center rounded-md border border-line text-fg transition-[background-color,transform] duration-150 ease-out-strong active:scale-[0.97] lg:hidden"
        >
          {mobileOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
        </button>
        </div>
      </header>
      {mobileOpen && (
        <div
          id={mobileId}
          ref={mobilePanel}
          className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col overflow-y-auto overscroll-contain bg-black px-5 py-6 sm:px-8 lg:hidden"
        >
          <nav aria-label="Mobile" className="flex-1 space-y-8">
            {NAV.map((entry) =>
              entry.kind === 'menu' ? (
                <div key={entry.label}>
                  <h2 className="eyebrow mb-2 px-3">{entry.label}</h2>
                  <ul className="m-0 list-none p-0">
                    {entry.items.map((item) => (
                      <li key={item.to}>
                        <MenuLink item={item} onNavigate={closeAll} showDescription={false} />
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div key={entry.label}>
                  <NavLink
                    to={entry.to}
                    end
                    onClick={closeAll}
                    className={({ isActive }) =>
                      `flex min-h-11 items-center rounded-lg px-3 py-2 text-base font-medium ${isActive ? 'text-cyan' : 'text-fg'}`
                    }
                  >
                    {entry.label}
                  </NavLink>
                </div>
              ),
            )}
          </nav>
          <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6">
            <ButtonLink to={CTA.login.to} variant="secondary" onClick={closeAll}>
              {CTA.login.label}
            </ButtonLink>
            <ButtonLink to={CTA.audit.to} variant="primary" onClick={closeAll}>
              {CTA.audit.label}
            </ButtonLink>
          </div>
        </div>
      )}
    </>
  );
}
