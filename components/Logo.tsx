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

const PIECE = {
  block: { d: BLOCK, box: '0 0 30 100' },
  arc: { d: ARC, box: '36 0 52 52' },
  slant: { d: SLANT, box: '36 58 56 42' },
} as const;

/** One piece of the mark on its own, as graphic language. Never a substitute for the logo. */
export function Piece({
  name,
  tone = 'amber',
  className,
}: {
  name: keyof typeof PIECE;
  tone?: Tone;
  className?: string;
}) {
  return (
    <svg className={className} viewBox={PIECE[name].box} aria-hidden="true" fill={fill[tone]}>
      <path d={PIECE[name].d} />
    </svg>
  );
}
