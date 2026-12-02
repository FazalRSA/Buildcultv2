interface WordmarkProps {
  className?: string;
}

/** The lowercase "axiom." mark. The full stop is cyan. */
export function Wordmark({ className = '' }: WordmarkProps) {
  return (
    <span
      role="img"
      aria-label="Axiom Operations"
      className={`font-wordmark font-bold text-white tracking-[-0.06em] leading-none select-none ${className}`}
    >
      <span aria-hidden="true">axiom</span>
      <span aria-hidden="true" className="text-cyan">.</span>
    </span>
  );
}
