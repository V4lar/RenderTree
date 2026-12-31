import { DRAWINGS, type DrawingName } from './drawings';

// One of the six service drawings, as an inline SVG that takes the text colour.
export function Drawing({ name, className }: { name: DrawingName; className?: string }) {
  const drawing = DRAWINGS[name];
  return (
    <svg className={className} viewBox="0 0 96 96" fill="none" aria-hidden="true" focusable="false">
      <path d={drawing.stroke} stroke="currentColor" strokeWidth="2" strokeLinejoin="miter" />
      <path d={drawing.fill} fill="currentColor" />
    </svg>
  );
}
