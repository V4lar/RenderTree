import type { CSSProperties } from 'react';
import { shapes, type Scene } from './scenes';
import s from './service-tour.module.css';

// One scene as SVG. Every shape carries its own start time; the tour sets how far along the scene is.
export function SceneView({ scene }: { scene: Scene }) {
  return (
    <svg className={s.sceneSvg} viewBox="0 0 400 300" aria-hidden="true" focusable="false">
      {shapes(scene).map((shape, index) => {
        const tone = s[shape.tone ?? 'paper'];
        const time = { '--a': Math.min(shape.a, 0.92).toFixed(3) } as CSSProperties;
        switch (shape.k) {
          case 'line':
            return <path key={index} d={`M${shape.x1} ${shape.y1}L${shape.x2} ${shape.y2}`} pathLength={1} className={`${s.stroke} ${tone}`} style={time} />;
          case 'rect':
            return (
              <path
                key={index}
                d={`M${shape.x} ${shape.y}h${shape.w}v${shape.h}h${-shape.w}Z`}
                pathLength={1}
                className={`${s.stroke} ${tone}`}
                style={time}
              />
            );
          case 'path':
            return <path key={index} d={shape.d} pathLength={1} className={`${s.stroke} ${tone}`} style={time} />;
          case 'fill':
            return <rect key={index} x={shape.x} y={shape.y} width={shape.w} height={shape.h} className={`${s.fill} ${tone}`} style={time} />;
          case 'bar':
            return <rect key={index} x={shape.x} y={shape.y} width={shape.w} height={shape.h} className={`${s.bar} ${tone}`} style={time} />;
          default:
            return (
              <text
                key={index}
                x={shape.x}
                y={shape.y}
                textAnchor={shape.anchor ?? 'start'}
                fontSize={shape.size ?? 10}
                className={`${shape.size && shape.size > 20 ? s.big : s.text} ${tone}`}
                style={time}
              >
                {shape.size && shape.size > 20 ? shape.text : shape.text.toUpperCase()}
              </text>
            );
        }
      })}
    </svg>
  );
}
