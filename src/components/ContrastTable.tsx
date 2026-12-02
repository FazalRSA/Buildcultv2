import type { ContrastRow } from '../content/types';

interface ContrastTableProps {
  rows: ContrastRow[];
  /** Names the table for assistive technology. */
  caption: string;
  oldWayLabel: string;
  axiomLabel: string;
  /** Text for the empty corner cell above the topics. */
  topicLabel?: string;
}

const label = 'font-mono text-xs uppercase tracking-[0.14em]';

/**
 * "The usual way against ours". It is one real table. Below `md` each row is restyled to a stacked
 * card; the table roles are written out so that the changed display values do not remove the
 * table semantics for a screen reader, and nothing is rendered twice.
 */
export function ContrastTable({ rows, caption, oldWayLabel, axiomLabel, topicLabel = 'Topic' }: ContrastTableProps) {
  return (
    <table role="table" className="block w-full border-collapse text-left md:table">
      <caption className="sr-only">{caption}</caption>
      <thead role="rowgroup" className="sr-only md:not-sr-only md:table-header-group">
        <tr role="row" className="md:table-row">
          <th role="columnheader" scope="col" className="px-0 py-3 md:w-[16%] md:pr-6">
            <span className="sr-only">{topicLabel}</span>
          </th>
          <th role="columnheader" scope="col" className={`${label} px-0 py-3 font-medium text-muted md:w-[38%] md:pr-8`}>
            {oldWayLabel}
          </th>
          <th role="columnheader" scope="col" className={`${label} py-3 pl-5 font-medium text-cyan`}>
            {axiomLabel}
          </th>
        </tr>
      </thead>
      <tbody role="rowgroup" className="block space-y-4 md:table-row-group md:space-y-0">
        {rows.map((row) => (
          <tr
            key={row.topic}
            role="row"
            className="block rounded-xl border border-line bg-card p-5 md:table-row md:rounded-none md:border-0 md:border-t md:bg-transparent md:p-0"
          >
            <th
              role="rowheader"
              scope="row"
              className="block pb-3 text-left font-display text-lg font-bold tracking-[-0.03em] text-fg md:table-cell md:py-6 md:pr-6 md:align-top"
            >
              {row.topic}
            </th>
            <td
              role="cell"
              data-label={oldWayLabel}
              className="block pb-4 text-[15px] leading-relaxed text-muted before:mb-1 before:block before:content-[attr(data-label)] before:font-mono before:text-xs before:uppercase before:tracking-[0.14em] md:table-cell md:py-6 md:pb-6 md:pr-8 md:align-top md:before:hidden"
            >
              {row.oldWay}
            </td>
            <td
              role="cell"
              data-label={axiomLabel}
              className="block border-l-2 border-cyan pl-4 text-[15px] leading-relaxed text-fg before:mb-1 before:block before:font-mono before:text-xs before:uppercase before:tracking-[0.14em] before:text-cyan before:content-[attr(data-label)] md:table-cell md:py-6 md:pl-5 md:align-top md:before:hidden"
            >
              {row.axiom}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
