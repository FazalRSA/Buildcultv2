import { Fragment, type CSSProperties } from 'react';

interface PipelineDiagramProps {
  stages: string[];
  label: string;
}

/** A numbered row of stages joined by lines, a column on small screens. */
export function PipelineDiagram({ stages, label }: PipelineDiagramProps) {
  return (
    <ol aria-label={label} className="flex flex-col items-stretch lg:flex-row lg:items-stretch list-none p-0 m-0">
      {stages.map((stage, index) => (
        <Fragment key={`${index}-${stage}`}>
          {index > 0 && (
            <li
              aria-hidden="true"
              style={{ '--stream-distance': '32px' } as CSSProperties}
              className="relative self-center bg-line w-px h-8 lg:w-8 lg:h-px lg:self-center shrink-0"
            >
              <span className="stream-dot" />
            </li>
          )}
          <li className="min-w-0 lg:flex-1 border border-line bg-card rounded-lg p-4">
            <span className="block font-mono text-xs text-cyan mb-2">{String(index + 1).padStart(2, '0')}</span>
            <span className="block text-sm text-fg leading-snug break-words">{stage}</span>
          </li>
        </Fragment>
      ))}
    </ol>
  );
}
