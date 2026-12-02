import { Link } from 'react-router-dom';
import PageShell from './PageShell';
import ScenarioCalculator from './ScenarioCalculator';
import { CONTACT_EMAIL } from '../../config';
import { ENGAGEMENTS, GUARANTEE_STEPS, SCENARIOS, SERVICES, type ServiceDetail } from '../../content/axiom';

const cardLink = 'block border-2 border-white/20 hover:border-accent p-6 sm:p-8 space-y-3 transition-colors';

export function ServicesIndexPage() {
  return (
    <PageShell
      eyebrow="Services"
      title="Four things we build around your company."
      lede="Automations, training, talent and systems. Each one starts from an audit of how your company works today."
    >
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/15 border border-white/15">
        {SERVICES.map((service) => (
          <li key={service.slug} className="bg-brutal-black">
            <Link to={`/${service.slug}`} className={cardLink}>
              <h2 className="font-sans font-black uppercase tracking-tight text-2xl">{service.name}</h2>
              <p className="text-white/70 leading-relaxed">{service.summary}</p>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Read more</span>
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}

export function ServiceDetailPage({ service }: { service: ServiceDetail }) {
  return (
    <PageShell eyebrow="Service" title={service.name} lede={service.summary}>
      <section aria-labelledby="includes-heading" className="space-y-8 max-w-3xl">
        <h2 id="includes-heading" className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">What is included</h2>
        <ul className="space-y-4">
          {service.includes.map((item) => (
            <li key={item} className="flex gap-4 border-t border-white/15 pt-4 text-white/85 leading-relaxed">
              <span aria-hidden="true" className="text-accent">—</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-white/65 leading-relaxed">
          Scope and price are agreed after a first conversation. <Link to="/pricing" className="text-accent underline">See how engagements are priced</Link>.
        </p>
      </section>
    </PageShell>
  );
}

export function CalculatorsPage() {
  return (
    <PageShell
      eyebrow="Calculators"
      title="What it costs now, and with agents."
      lede="Change the inputs to match your operation. The people you keep and the agents you add are both counted. The starting figures are assumptions; replace them with your own."
    >
      <div className="space-y-20">
        {SCENARIOS.map((scenario) => (
          <div id={scenario.id} key={scenario.id}>
            <ScenarioCalculator title={scenario.title} blurb={scenario.blurb} defaults={scenario.defaults} />
          </div>
        ))}
      </div>
    </PageShell>
  );
}

export function CaseStudiesPage() {
  return (
    <PageShell
      eyebrow="Case studies"
      title="We built the AI department at Hollywoodbets."
      lede="We trained 100 heads of department to use AI in their own work and put automations into production."
    >
      <p className="max-w-3xl text-white/70 leading-relaxed">
        We embedded in the company, audited its workflows, built the automations and trained its leaders before handing over. More detail will be published here as the client approves it.
      </p>
    </PageShell>
  );
}

export function GuaranteePage() {
  return (
    <PageShell
      eyebrow="Guarantee"
      title="Save at least a third, or we refund it."
      lede="The one-third is measured against the baseline you sign at kickoff, not against a projection."
    >
      <ol className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-px bg-white/15 border border-white/15">
        {GUARANTEE_STEPS.map((item) => (
          <li key={item.step} className="bg-[#060606] p-6 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">{item.step}</p>
            <h2 className="font-sans font-bold text-lg">{item.title}</h2>
            <p className="text-sm text-white/70 leading-relaxed">{item.body}</p>
          </li>
        ))}
      </ol>
      <div className="max-w-3xl space-y-4 text-white/75 leading-relaxed">
        <p>If measured savings at month 12 fall short of the agreed baseline by the margin in the signed engagement, the shortfall is refunded.</p>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Draft terms: to be confirmed with counsel before the guarantee is offered.</p>
      </div>
    </PageShell>
  );
}

export function PricingPage() {
  return (
    <PageShell
      eyebrow="Pricing"
      title="Scoped first, then priced."
      lede="Every engagement starts with a baseline and a written scope. No figure is published until it has been confirmed."
    >
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/15 border border-white/15">
        {ENGAGEMENTS.map((item) => (
          <li key={item.name} className="bg-[#060606] p-6 sm:p-8 space-y-3">
            <h2 className="font-sans font-black uppercase tracking-tight text-xl">{item.name}</h2>
            <p className="text-white/70 leading-relaxed">{item.includes}</p>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">Priced after scoping</p>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}

export function AboutPage() {
  return (
    <PageShell
      eyebrow="About Axiom"
      title="We build AI departments inside large companies."
      lede="We know what it takes to build AI at a large enterprise from the ground up: seeding teams, deploying champions, auditing workflows, building automations and tracking the time they save."
    >
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/15 border border-white/15">
        {[
          ['We embed', 'We work inside your company, alongside your teams, until the department runs without us.'],
          ['We measure', 'Every automation is tracked by the time it saves, so you can see what the programme returns.'],
          ['We hand off', 'We seed AI knowledge at every level and leave once your company is well versed.'],
        ].map(([title, body]) => (
          <li key={title} className="bg-[#060606] p-6 sm:p-8 space-y-3">
            <h2 className="font-sans font-black uppercase tracking-tight text-lg">{title}</h2>
            <p className="text-white/70 leading-relaxed">{body}</p>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}

export function ContactPage() {
  return (
    <PageShell
      eyebrow="Contact"
      title="Start with a workflow audit."
      lede="Tell us about your company and the work you want to speed up. We will show you how much time you could save."
    >
      <div className="max-w-3xl space-y-6 text-white/80 leading-relaxed">
        {CONTACT_EMAIL ? (
          <p>
            Email{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent underline">{CONTACT_EMAIL}</a>.
          </p>
        ) : (
          <p>Our contact address is being set up. Check back soon, or use the calculators to prepare your figures in the meantime.</p>
        )}
        <p>
          <Link to="/calculators" className="text-accent underline">Prepare your figures in the calculators</Link>
        </p>
      </div>
    </PageShell>
  );
}
