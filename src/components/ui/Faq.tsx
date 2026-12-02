import type { QuestionAnswer } from '../../content/types';

interface FaqProps {
  items: QuestionAnswer[];
  /** Names the group for assistive technology, e.g. "Questions about this service". */
  label: string;
}

/**
 * Questions and answers a visitor can open one at a time, with the same questions published as
 * FAQPage structured data. The structured data is built from the same list, so it can never say
 * something the page does not show.
 */
export function Faq({ items, label }: FaqProps) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <div aria-label={label} role="group" className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.q} className="faq-item group">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-base font-medium text-fg sm:text-lg [&::-webkit-details-marker]:hidden">
            <span>{item.q}</span>
            <span aria-hidden="true" className="faq-mark shrink-0 font-mono text-cyan">
              +
            </span>
          </summary>
          <p className="max-w-[65ch] pb-6 leading-relaxed text-muted">{item.a}</p>
        </details>
      ))}
      {/* "<" is escaped so no answer can close the script element early. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
    </div>
  );
}
