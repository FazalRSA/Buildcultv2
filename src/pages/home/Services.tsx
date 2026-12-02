import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PillarIcon, Section, SectionHeader } from '../../components/ui';
import { SERVICES_TEASER } from '../../content/home';
import { PILLARS, pillarPath } from '../../content/pillars';
import { TextLink } from './TextLink';

const hoverOnly = '[@media(hover:hover)_and_(pointer:fine)]';

interface ServicesProps {
  /** The text of the link in the open panel. */
  serviceLink: string;
}

export function Services({ serviceLink }: ServicesProps) {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  // The panel fades in after a click or tap, never after a key press.
  const fromPointer = useRef(false);
  const reduce = useReducedMotion();
  const base = useId();
  const panelId = `${base}-panel`;
  const pillar = PILLARS[selected];

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = PILLARS.length - 1;
    const next =
      event.key === 'ArrowRight' || event.key === 'ArrowDown'
        ? (index + 1) % PILLARS.length
        : event.key === 'ArrowLeft' || event.key === 'ArrowUp'
          ? (index - 1 + PILLARS.length) % PILLARS.length
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? last
              : -1;
    if (next < 0) return;
    event.preventDefault();
    fromPointer.current = false;
    setSelected(next);
    tabs.current[next]?.focus();
  };

  return (
    <Section bordered>
      <SectionHeader eyebrow={SERVICES_TEASER.eyebrow} title={SERVICES_TEASER.headline} lede={SERVICES_TEASER.lede} />
      <div className="mt-12 grid gap-4 lg:grid-cols-[17rem_1fr] lg:gap-8">
        <div
          role="tablist"
          aria-label={SERVICES_TEASER.eyebrow}
          className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0"
        >
          {PILLARS.map((item, index) => {
            const active = index === selected;
            return (
              <button
                key={item.slug}
                ref={(el) => {
                  tabs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`${base}-tab-${index}`}
                aria-selected={active}
                aria-controls={panelId}
                tabIndex={active ? 0 : -1}
                onClick={() => {
                  fromPointer.current = true;
                  setSelected(index);
                }}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={`flex min-h-11 shrink-0 items-center gap-3 rounded-md border px-4 text-left text-sm font-medium text-fg transition-[background-color,border-color] duration-150 ease-out-strong active:scale-[0.97] lg:w-full ${
                  active ? 'border-cyan bg-card' : `border-line ${hoverOnly}:hover:bg-card`
                }`}
              >
                <PillarIcon name={item.icon} className={`size-5 shrink-0 ${active ? 'text-cyan' : 'text-fg'}`} />
                <span className="whitespace-nowrap">{item.short}</span>
              </button>
            );
          })}
        </div>
        <div
          role="tabpanel"
          id={panelId}
          aria-labelledby={`${base}-tab-${selected}`}
          tabIndex={0}
          className="min-w-0 rounded-xl border border-line bg-card p-6 sm:p-8"
        >
          <div key={pillar.slug}>
            <motion.div
              initial={fromPointer.current && !reduce ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.15, ease: [0.23, 1, 0.32, 1] }}
              className="space-y-5"
            >
              <h3 className="h-display text-balance text-2xl text-fg sm:text-3xl">{pillar.name}</h3>
              <p className="max-w-[60ch] leading-relaxed text-muted">{pillar.teaser}</p>
              <ul className="list-none space-y-2.5 p-0">
                {pillar.deliverables.slice(0, 3).map((item) => (
                  <li key={item.title} className="flex items-start gap-3 text-fg">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan" />
                    <span>{item.title}</span>
                  </li>
                ))}
              </ul>
              <TextLink to={pillarPath(pillar.slug)}>{serviceLink}</TextLink>
            </motion.div>
          </div>
        </div>
      </div>
      <div className="mt-8">
        <TextLink to="/services" tone="plain">
          {SERVICES_TEASER.allLabel}
        </TextLink>
      </div>
    </Section>
  );
}
