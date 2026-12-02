import IsoShapes from '../../components/axiom/IsoShapes';
import { Section, SectionHeader } from '../../components/ui';
import { INDUSTRIES } from '../../content/home';

export function Industries() {
  const all = [...INDUSTRIES.named, ...INDUSTRIES.suggested];
  return (
    <Section>
      <div className="flex items-center justify-between gap-10">
        <SectionHeader eyebrow={INDUSTRIES.eyebrow} title={INDUSTRIES.headline} lede={INDUSTRIES.intro} />
        <IsoShapes shape="ring" className="hidden w-48 shrink-0 lg:block" />
      </div>
      <ul className="mt-12 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-3 lg:grid-cols-4">
        {all.map((name) => (
          <li key={name} className="min-w-0 break-words rounded-xl border border-line bg-card px-4 py-4 text-sm font-medium text-fg sm:text-base">
            {name}
          </li>
        ))}
      </ul>
    </Section>
  );
}
