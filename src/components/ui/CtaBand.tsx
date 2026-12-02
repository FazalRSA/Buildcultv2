import { ButtonLink } from './ButtonLink';

interface CtaBandProps {
  heading: string;
  body: string;
  label: string;
  to?: string;
}

/** The closing call to action at the foot of a page. It leads to the stack audit unless told otherwise. */
export function CtaBand({ heading, body, label, to = '/audit' }: CtaBandProps) {
  return (
    <section className="border-t border-line">
      <div className="grid-lines">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-5 py-20 sm:px-8 sm:py-28 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-4">
            <h2 className="h-display text-3xl text-fg sm:text-5xl">{heading}</h2>
            <p className="max-w-[60ch] text-base leading-relaxed text-muted sm:text-lg">{body}</p>
          </div>
          <ButtonLink to={to} className="shrink-0">
            {label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
