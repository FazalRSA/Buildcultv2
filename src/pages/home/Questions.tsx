import { Faq, Section, SectionHeader } from '../../components/ui';
import { FAQ } from '../../content/home';

interface QuestionsProps {
  title: string;
  label: string;
}

export function Questions({ title, label }: QuestionsProps) {
  return (
    <Section bordered>
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <SectionHeader title={title} />
        <Faq items={FAQ} label={label} />
      </div>
    </Section>
  );
}
