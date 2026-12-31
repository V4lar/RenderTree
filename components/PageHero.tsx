import { Piece } from '@/components/Logo';

/** The opening of an inner page: ink, one message, one shape from the mark as the amber signal. */
export function PageHero({
  label,
  lines,
  body,
  piece,
  children,
}: {
  label: string;
  lines: readonly string[];
  body: string;
  piece: 'block' | 'arc' | 'slant';
  children?: React.ReactNode;
}) {
  return (
    <header className="page-hero">
      <div className={`page-hero-shape page-hero-${piece}`} aria-hidden="true">
        <div data-drift>
          <Piece name={piece} tone="amber" />
        </div>
      </div>
      <div className="page-hero-text">
        <p className="label dim" data-reveal="rise" data-first>
          {label}
        </p>
        <h1 className="display page-hero-title" data-reveal="lines" data-first>
          {lines.map((line) => (
            <span key={line} className="mask">
              <span data-text={line}>{line}</span>
            </span>
          ))}
        </h1>
        <p className="lede dim page-hero-body" data-reveal="rise" data-first>
          {body}
        </p>
        {children}
      </div>
    </header>
  );
}
