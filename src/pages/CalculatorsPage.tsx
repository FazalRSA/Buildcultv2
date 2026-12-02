import { createElement, Fragment } from 'react';
import PageShell from '../components/axiom/PageShell';
import ScenarioCalculator from '../components/axiom/ScenarioCalculator';
import { Section } from '../components/ui';
import { SCENARIOS } from '../content/axiom';
import { CALCULATORS_PAGE } from '../content/pages';

export default function CalculatorsPage() {
  return (
    <PageShell eyebrow={CALCULATORS_PAGE.eyebrow} title={CALCULATORS_PAGE.title} lede={CALCULATORS_PAGE.lede} meta={{ ...CALCULATORS_PAGE.seo, path: '/calculators' }}>
      {SCENARIOS.map((scenario, i) => (
        <Fragment key={scenario.id}>
          <Section id={scenario.id} bordered={i > 0} className="scroll-mt-16">
            {createElement(ScenarioCalculator, {
              title: scenario.title,
              blurb: scenario.blurb,
              defaults: scenario.defaults,
            })}
          </Section>
        </Fragment>
      ))}
    </PageShell>
  );
}
