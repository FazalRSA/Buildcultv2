import { Faq, Section, SectionHeader } from '../../components/ui';
import { FAQ, HOME_SECTIONS } from '../../content/home';

export function Questions() {
  return (
    <Section bordered>
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <SectionHeader title={HOME_SECTIONS.faq.title} />
        <Faq items={FAQ} label={HOME_SECTIONS.faq.label} />
      </div>
    </Section>
  );
}
