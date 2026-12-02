import AxiomGuarantee from '../../components/AxiomGuarantee';
import AxiomRoiCalculator from '../../components/AxiomRoiCalculator';
import { Section, SectionHeader } from '../../components/ui';
import { HOME_SECTIONS } from '../../content/home';

export function Savings() {
  return (
    <Section id="savings" bordered className="scroll-mt-20 bg-card">
      <div className="space-y-20 sm:space-y-24">
        <SectionHeader
          eyebrow={HOME_SECTIONS.savings.eyebrow}
          title={HOME_SECTIONS.savings.headline}
          lede={HOME_SECTIONS.savings.lede}
        />
        <AxiomRoiCalculator />
        <AxiomGuarantee />
      </div>
    </Section>
  );
}
