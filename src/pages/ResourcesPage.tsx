import { createElement } from "react";
import { Check } from "lucide-react";
import PageShell from "../components/axiom/PageShell";
import LibraryGrid from "../components/LibraryGrid";
import {
  CtaBand,
  GlowCard,
  LeadForm,
  Section,
  SectionHeader,
} from "../components/ui";
import { LEAD_MAGNETS, RESOURCES_PAGE } from "../content/resources";
import { SERVICE_PAGE_WORDS } from "../content/pages";

const W = RESOURCES_PAGE;

export default function ResourcesPage() {
  return (
    <PageShell
      eyebrow={W.eyebrow}
      title={W.title}
      lede={W.lede}
      meta={{ ...W.seo, path: "/resources" }}
    >
      <Section>
        <LibraryGrid />
      </Section>
      <Section id="blueprints" bordered>
        <div className="space-y-12">
          <SectionHeader
            eyebrow={W.blueprints.eyebrow}
            title={W.blueprints.heading}
            lede={W.blueprints.lede}
          />
          <ul className="grid gap-5 lg:grid-cols-3">
            {LEAD_MAGNETS.map((magnet) =>
              createElement(
                GlowCard,
                { key: magnet.id, as: "li", className: "flex" },
                <div className="flex h-full flex-col gap-5">
                  <h3 className="font-display text-xl font-bold tracking-[-0.04em] text-fg">
                    {magnet.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-muted">
                    {magnet.summary}
                  </p>
                  <p className="text-sm text-muted">
                    <span className="font-mono text-xs uppercase tracking-[0.16em]">
                      {W.blueprints.audienceLabel}
                    </span>
                    <span className="mt-1 block text-fg">
                      {magnet.audience}
                    </span>
                  </p>
                  <div className="space-y-3">
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                      {W.blueprints.contentsLabel}
                    </p>
                    <ul className="space-y-2">
                      {magnet.contents.map((line) => (
                        <li
                          key={line}
                          className="flex items-start gap-2.5 text-sm leading-snug text-fg"
                        >
                          <Check
                            aria-hidden="true"
                            className="mt-0.5 size-4 shrink-0 text-cyan"
                            strokeWidth={2}
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-auto border-t border-line pt-5">
                    <LeadForm
                      source={magnet.id}
                      submitLabel={W.blueprints.submitLabel}
                      successText={W.blueprints.successText}
                      idPrefix={magnet.id}
                    />
                  </div>
                </div>,
              ),
            )}
          </ul>
        </div>
      </Section>
      <CtaBand
        heading={SERVICE_PAGE_WORDS.ctaHeading}
        body={SERVICE_PAGE_WORDS.ctaBody}
        label={SERVICE_PAGE_WORDS.ctaLabel}
      />
    </PageShell>
  );
}
