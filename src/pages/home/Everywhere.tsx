import IsoShapes from '../../components/axiom/IsoShapes';
import { Section, SectionHeader } from '../../components/ui';
import { EVERYWHERE } from '../../content/home';

export function Everywhere() {
  return (
    <Section bordered>
      <div className="grid items-center gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        <div className="space-y-8">
          <SectionHeader eyebrow={EVERYWHERE.eyebrow} title={EVERYWHERE.headline} />
          <div className="space-y-4">
            {EVERYWHERE.paragraphs.map((paragraph) => (
              <p key={paragraph} className="max-w-[62ch] leading-relaxed text-muted sm:text-lg">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
        <IsoShapes shape="field" className="mx-auto w-64 sm:w-80 lg:w-full lg:max-w-sm" />
      </div>
    </Section>
  );
}
