import { createElement } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { GlowCard } from "./ui";
import {
  LIBRARY,
  RESOURCE_INDUSTRIES,
  RESOURCE_TECH,
  RESOURCES_PAGE,
} from "../content/resources";
import { getPillar, pillarPath } from "../content/pillars";

const WORDS = RESOURCES_PAGE;

const chipBase =
  "inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-md border px-4 text-sm " +
  "transition-[background-color,border-color,color,transform] duration-150 ease-out-strong active:scale-[0.97]";
const chipOff =
  "border-line text-muted [@media(hover:hover)_and_(pointer:fine)]:hover:border-muted [@media(hover:hover)_and_(pointer:fine)]:hover:text-fg";
const chipOn = "border-cyan text-fg bg-card";

interface FilterGroupProps {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}

function FilterGroup({ label, options, value, onChange }: FilterGroupProps) {
  const choices = ["", ...options];
  return (
    <div role="group" aria-label={label} className="space-y-2">
      <p
        aria-hidden="true"
        className="font-mono text-xs uppercase tracking-[0.16em] text-muted"
      >
        {label}
      </p>
      <div className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 pr-10 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pr-0">
        {choices.map((choice) => {
          const pressed = choice === value;
          return (
            <button
              key={choice || "all"}
              type="button"
              aria-pressed={pressed}
              onClick={() => onChange(choice)}
              className={`${chipBase} ${pressed ? chipOn : chipOff}`}
            >
              {choice || WORDS.allLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** The architecture library: two filters (combined with AND), mirrored into the URL query. */
export default function LibraryGrid() {
  const [params, setParams] = useSearchParams();
  const rawIndustry = params.get("industry") ?? "";
  const rawTech = params.get("tech") ?? "";
  const industry = RESOURCE_INDUSTRIES.includes(rawIndustry) ? rawIndustry : "";
  const tech = RESOURCE_TECH.includes(rawTech) ? rawTech : "";

  const update = (next: { industry?: string; tech?: string }) => {
    const nextIndustry = next.industry ?? industry;
    const nextTech = next.tech ?? tech;
    const query = new URLSearchParams();
    if (nextIndustry) query.set("industry", nextIndustry);
    if (nextTech) query.set("tech", nextTech);
    setParams(query, { replace: true });
  };

  const items = LIBRARY.filter(
    (item) =>
      (!industry || item.industries.includes(industry)) &&
      (!tech || item.tech.includes(tech)),
  );
  const filtered = Boolean(industry || tech);
  const clear = () => update({ industry: "", tech: "" });

  return (
    <div className="space-y-8">
      <h2 className="h-display text-2xl text-fg sm:text-3xl">{WORDS.libraryHeading}</h2>
      <p className="max-w-[65ch] text-sm leading-relaxed text-muted">
        {WORDS.tagNote}
      </p>
      <div className="space-y-5">
        <FilterGroup
          label={WORDS.industryLabel}
          options={RESOURCE_INDUSTRIES}
          value={industry}
          onChange={(v) => update({ industry: v })}
        />
        <FilterGroup
          label={WORDS.techLabel}
          options={RESOURCE_TECH}
          value={tech}
          onChange={(v) => update({ tech: v })}
        />
      </div>
      <div className="flex min-h-11 flex-wrap items-center gap-x-5 gap-y-2">
        <p
          aria-live="polite"
          data-testid="library-count"
          className="font-mono text-sm text-fg"
        >
          {items.length}{" "}
          {items.length === 1 ? WORDS.countLabel.one : WORDS.countLabel.other}
        </p>
        {filtered && (
          <button
            type="button"
            onClick={clear}
            className="inline-flex min-h-11 items-center text-sm text-cyan underline underline-offset-4 transition-transform duration-150 ease-out-strong active:scale-[0.97]"
          >
            {WORDS.clearLabel}
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl border border-line bg-card p-8 text-center sm:p-12">
          <h3 className="h-display text-2xl text-fg">{WORDS.emptyTitle}</h3>
          <p className="mx-auto mt-3 max-w-[50ch] text-base leading-relaxed text-muted">
            {WORDS.emptyBody}
          </p>
          <button
            type="button"
            onClick={clear}
            className="btn btn-secondary mt-6"
          >
            {WORDS.clearLabel}
          </button>
        </div>
      ) : (
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const pillar = getPillar(item.pillar);
            return createElement(
              GlowCard,
              { key: item.id, as: "li", className: "flex" },
              <div className="flex h-full flex-col gap-5">
                <span
                  className={`self-start rounded-md border px-2.5 py-1 font-mono text-xs uppercase tracking-[0.12em] ${
                    item.kind === "deployment"
                      ? "border-cyan/40 text-cyan"
                      : "border-line text-muted"
                  }`}
                >
                  {WORDS.kindLabels[item.kind]}
                </span>
                <h3 className="font-display text-xl font-bold tracking-[-0.04em] text-fg">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-muted">
                  {item.summary}
                </p>
                <ul
                  className="flex flex-wrap gap-2"
                  aria-label={`${WORDS.industryLabel}, ${WORDS.techLabel}`}
                >
                  {item.industries.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md border border-line bg-black px-2.5 py-1 font-mono text-xs text-fg"
                    >
                      {tag}
                    </li>
                  ))}
                  {item.tech.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md border border-cyan/50 px-2.5 py-1 font-mono text-xs text-cyan"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto space-y-3 pt-1">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                    {WORDS.stagesLabel}
                  </p>
                  <ol className="list-none p-0">
                    {item.stages.map((stage, index) => (
                      <li
                        key={stage}
                        className="relative pb-3 pl-8 text-sm leading-snug text-fg last:pb-0 before:absolute before:left-[11px] before:top-6 before:bottom-0 before:w-px before:bg-line last:before:hidden"
                      >
                        <span className="absolute left-0 top-0 flex size-6 items-center justify-center rounded-full border border-line bg-card font-mono text-[11px] text-cyan">
                          {index + 1}
                        </span>
                        <span className="block pt-0.5">{stage}</span>
                      </li>
                    ))}
                  </ol>
                  <p className="border-t border-line pt-4 text-sm text-muted">
                    {WORDS.serviceLabel}{" "}
                    <Link
                      to={pillarPath(pillar.slug)}
                      className="inline-flex min-h-11 items-center gap-1.5 font-medium text-cyan underline-offset-4 [@media(hover:hover)_and_(pointer:fine)]:hover:underline"
                    >
                      {pillar.name}
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4"
                        strokeWidth={1.75}
                      />
                    </Link>
                  </p>
                </div>
              </div>,
            );
          })}
        </ul>
      )}
    </div>
  );
}
