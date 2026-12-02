import { Link } from 'react-router-dom';
import PageShell from '../components/axiom/PageShell';
import { CtaBand, GlowCard, Section, SectionHeader } from '../components/ui';
import { ABOUT } from '../content/about';
import { SERVICE_PAGE_WORDS } from '../content/pages';

export default function AboutPage() {
  return (
    <PageShell eyebrow={ABOUT.eyebrow} title={ABOUT.title} lede={ABOUT.lede} meta={{ ...ABOUT.seo, path: '/about' }}>
      <Section>
        <div className="max-w-[65ch] space-y-6">
          {ABOUT.story.map((paragraph) => (
            <p key={paragraph} className="text-[17px] leading-relaxed text-fg sm:text-lg">
              {paragraph}
            </p>
          ))}
        </div>
      </Section>
      <Section bordered>
        <ul className="grid gap-6 md:grid-cols-3">
          {ABOUT.principles.map((principle) => (
            <li key={principle.title} className="flex">
              <GlowCard className="w-full">
                <div className="space-y-3">
                  <h2 className="h-display text-2xl text-fg">{principle.title}</h2>
                  <p className="text-[15px] leading-relaxed text-muted">{principle.text}</p>
                </div>
              </GlowCard>
            </li>
          ))}
        </ul>
      </Section>
      <Section bordered>
        <div className="space-y-10">
          <SectionHeader title={ABOUT.industriesHeading} lede={ABOUT.industriesIntro} />
          <ul className="flex flex-wrap gap-3">
            {ABOUT.industries.map((name) => (
              <li key={name}>
                <Link
                  to={`/resources?industry=${encodeURIComponent(name)}`}
                  className="inline-flex min-h-11 items-center rounded-md border border-line px-4 text-[15px] text-fg transition-[background-color,border-color,transform] duration-150 ease-out-strong active:scale-[0.97] motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:hover:border-muted [@media(hover:hover)_and_(pointer:fine)]:hover:bg-card"
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <CtaBand heading={SERVICE_PAGE_WORDS.ctaHeading} body={SERVICE_PAGE_WORDS.ctaBody} label={SERVICE_PAGE_WORDS.ctaLabel} />
    </PageShell>
  );
}
