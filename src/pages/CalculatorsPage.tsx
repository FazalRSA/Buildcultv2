import { createElement, Fragment } from 'react';
import PageShell from '../components/axiom/PageShell';
import ScenarioCalculator from '../components/axiom/ScenarioCalculator';
import { Section } from '../components/ui';
import { SCENARIOS } from '../content/axiom';
import { CALCULATORS_PAGE as P } from '../content/pages';

export default function CalculatorsPage() {
  return (
    <PageShell eyebrow={P.eyebrow} title={P.title} lede={P.lede} meta={{ ...P.seo, path: '/calculators' }}>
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
