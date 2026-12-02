interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  lede?: string;
  as?: 'h1' | 'h2' | 'h3';
  id?: string;
  align?: 'left' | 'centre';
}

const sizes = {
  h1: 'text-4xl sm:text-6xl',
  h2: 'text-3xl sm:text-5xl',
  h3: 'text-2xl sm:text-3xl',
} as const;

/** Eyebrow, title and lede for the top of a section. */
export function SectionHeader({ eyebrow, title, lede, as: Heading = 'h2', id, align = 'left' }: SectionHeaderProps) {
  const centred = align === 'centre';
  return (
    <div className={`space-y-4 ${centred ? 'text-center mx-auto' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Heading id={id} className={`h-display text-fg ${sizes[Heading]}`}>
        {title}
      </Heading>
      {lede && (
        <p className={`text-muted text-base sm:text-lg leading-relaxed max-w-[65ch] ${centred ? 'mx-auto' : ''}`}>{lede}</p>
      )}
    </div>
  );
}
