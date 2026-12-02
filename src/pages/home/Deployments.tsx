import { GlowCard, PipelineDiagram, Section, SectionHeader } from '../../components/ui';
import { DEPLOYMENTS, DEPLOYMENTS_PAGE } from '../../content/deployments';
import { DEPLOYMENTS_TEASER } from '../../content/home';
import { LIBRARY } from '../../content/resources';
import { TextLink } from './TextLink';

const phantom = LIBRARY.find((item) => item.id === 'phantom-api');

const smallLabel = 'font-mono text-xs uppercase tracking-[0.12em] text-fg';

export function Deployments() {
  return (
    <Section bordered>
      <SectionHeader eyebrow={DEPLOYMENTS_TEASER.eyebrow} title={DEPLOYMENTS_TEASER.headline} lede={DEPLOYMENTS_TEASER.lede} />
      <ul className="mt-12 grid list-none grid-cols-1 gap-5 p-0 lg:grid-cols-3">
        {DEPLOYMENTS.map((item) => (
          <li key={item.id} className="flex">
            <GlowCard className="w-full">
              <div className="flex h-full flex-col gap-5">
                <h3 className="h-display text-balance text-xl text-fg sm:text-2xl">{item.title}</h3>
                <div className="space-y-1.5">
                  <p className={smallLabel}>{DEPLOYMENTS_PAGE.beforeLabel}</p>
                  <p className="leading-relaxed text-muted">{item.before}</p>
                </div>
                <div className="space-y-1.5">
                  <p className={smallLabel}>{DEPLOYMENTS_PAGE.howLabel}</p>
                  <p className="leading-relaxed text-muted">{item.how}</p>
                </div>
                <div className="mt-auto space-y-2 pt-1">
                  <p className={smallLabel}>{DEPLOYMENTS_PAGE.stackLabel}</p>
                  <ul className="flex list-none flex-wrap gap-2 p-0">
                    {item.stack.map((tool) => (
                      <li key={tool} className="rounded border border-line px-2 py-1 font-mono text-xs text-fg">
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </GlowCard>
          </li>
        ))}
      </ul>
      {phantom && (
        <div className="mt-12 space-y-4">
          <p className="text-sm font-medium text-fg">{phantom.title}</p>
          <PipelineDiagram stages={phantom.stages} label={phantom.title} />
        </div>
      )}
      <div className="mt-8">
        <TextLink to="/deployments">{DEPLOYMENTS_TEASER.linkLabel}</TextLink>
      </div>
    </Section>
  );
}
