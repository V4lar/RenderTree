import { DRAWINGS, type DrawingName } from './drawings';

// One of the six service drawings, as an inline SVG that takes the text colour.
// Each stroke is its own path of length 1, so the motion layer can draw the lines one after another.
export function Drawing({ name, className }: { name: DrawingName; className?: string }) {
  const drawing = DRAWINGS[name];
  const strokes = drawing.stroke.split(/(?=M)/).map((d) => d.trim());
  return (
    <svg className={className} viewBox="0 0 96 96" fill="none" aria-hidden="true" focusable="false" data-drawing>
      {strokes.map((d) => (
        <path key={d} d={d} pathLength={1} stroke="currentColor" strokeWidth="2.5" strokeLinejoin="miter" />
      ))}
      <path d={drawing.fill} fill="currentColor" data-drawing-fill />
    </svg>
  );
}
