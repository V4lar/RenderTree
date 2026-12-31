import { ARC, BLOCK, SLANT, WORDMARK } from './logo-paths';

type Tone = 'ink' | 'paper' | 'amber';

const fill: Record<Tone, string> = {
  ink: 'var(--ink)',
  paper: 'var(--paper)',
  amber: 'var(--amber)',
};

/**
 * The Built R. Three solid shapes; the space between them draws the T.
 * Each piece carries a data attribute so the motion layer can address it later.
 */
export function Mark({ tone = 'ink', className }: { tone?: Tone; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 92 100" role="img" aria-label="RenderTree" fill={fill[tone]}>
      <path data-piece="block" d={BLOCK} />
      <path data-piece="arc" d={ARC} />
      <path data-piece="slant" d={SLANT} />
    </svg>
  );
}

/**
 * Lockup: mark plus wordmark, as supplied in guidelines v1.1.
 * Allowed pairs: ink/ink on paper, amber/paper on ink, ink/ink on amber.
 */
export function Logo({
  mark = 'ink',
  word = 'ink',
  className,
}: {
  mark?: Tone;
  word?: Tone;
  className?: string;
}) {
  return (
    <svg className={className} viewBox="0 0 564.4 100" role="img" aria-label="RenderTree">
      <g fill={fill[mark]}>
        <path d={BLOCK} />
        <path d={ARC} />
        <path d={SLANT} />
      </g>
      <path fill={fill[word]} d={WORDMARK} />
    </svg>
  );
}
