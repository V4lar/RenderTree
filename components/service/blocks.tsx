import type { CSSProperties, ReactNode } from 'react';
import b from './blocks.module.css';

// The pieces a tour screen is built from. They are small, real interface parts, not icons:
// a title bar, rows, cards, a chart, a chat. Each one arrives as an outline first and is filled in after,
// in step with the scroll (--p on the screen, --a for when this piece starts, --i for its place inside the piece).

export type Block =
  | { t: 'bar'; title: string }
  | { t: 'title'; text: string }
  | { t: 'note'; text: string }
  | { t: 'rows'; items: string[]; tick?: boolean | number[]; strike?: boolean }
  | { t: 'hero'; label?: string; tall?: boolean }
  | { t: 'cards'; labels: string[]; pick?: number | 'all' }
  | { t: 'button'; label: string }
  | { t: 'tabs'; labels: string[] }
  | { t: 'bars'; labels?: string[]; mode?: 'up' | 'down' | 'target' }
  | { t: 'table'; head: string[]; rows: string[][] }
  | { t: 'chat'; msgs: ['them' | 'us', string][] }
  | { t: 'nodes'; labels: string[]; linked?: boolean }
  | { t: 'brand' }
  | { t: 'film'; edit?: boolean }
  | { t: 'calendar' }
  | { t: 'toast'; text: string }
  | { t: 'store'; name: string };

const at = (i: number) => ({ '--i': i }) as CSSProperties;
const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(' ');

function draw(block: Block): ReactNode {
  switch (block.t) {
    case 'bar':
      return (
        <div className={cx(b.bar, b.it)}>
          <span>{block.title}</span>
          <i />
          <i />
        </div>
      );
    case 'title':
      return <p className={cx(b.title, b.it)}>{block.text}</p>;
    case 'note':
      return <p className={cx(b.note, b.it)}>{block.text}</p>;
    case 'rows':
      return (
        <ul className={b.rows}>
          {block.items.map((item, i) => {
            const ticked = block.tick === true || (Array.isArray(block.tick) && block.tick.includes(i));
            return (
              <li key={item} className={cx(b.it, block.strike && b.strike)} style={at(i)}>
                {block.tick !== undefined && <i className={cx(b.tick, ticked && b.on)} />}
                <span>{item}</span>
              </li>
            );
          })}
        </ul>
      );
    case 'hero':
      return <div className={cx(b.hero, b.it, block.tall && b.tall)}>{block.label && <span>{block.label}</span>}</div>;
    case 'cards':
      return (
        <div className={b.cards} style={{ '--n': block.labels.length } as CSSProperties}>
          {block.labels.map((label, i) => (
            <div key={label} className={cx(b.card, b.it, (block.pick === 'all' || block.pick === i) && b.pick)} style={at(i)}>
              <span>{label}</span>
              <i />
              <i />
            </div>
          ))}
        </div>
      );
    case 'button':
      return <div className={cx(b.button, b.it)}>{block.label}</div>;
    case 'tabs':
      return (
        <div className={cx(b.tabs, b.it)}>
          {block.labels.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
      );
    case 'bars': {
      const mode = block.mode ?? 'up';
      const heights = mode === 'down' ? [100, 78, 60, 44, 30, 20] : [24, 38, 50, 64, 80, 100];
      const count = block.labels ? block.labels.length : heights.length;
      const shown = block.labels ? heights.filter((_, i) => i % Math.floor(heights.length / count) === 0).slice(0, count) : heights;
      return (
        <div className={cx(b.chart, b.it)}>
          <div className={b.bars}>
            {shown.map((height, i) => (
              <i key={i} className={cx((mode === 'down' ? i === 0 : i === shown.length - 1) && b.signal)} style={{ '--h': `${height}%`, '--i': i } as CSSProperties} />
            ))}
            {mode === 'target' && <em>Target</em>}
          </div>
          {block.labels && (
            <div className={b.axis}>
              {block.labels.map((label) => (
                <span key={label}>{label}</span>
              ))}
            </div>
          )}
        </div>
      );
    }
    case 'table':
      return (
        <div className={cx(b.table, b.it)} style={{ '--c': block.head.length } as CSSProperties}>
          {block.head.map((cell, i) => (
            <b key={`h${i}`}>{cell}</b>
          ))}
          {block.rows.map((row, r) =>
            row.map((cell, c) => (
              <span key={`${r}-${c}`} className={cx(b.it, (cell === 'Yes' || cell === 'Done') && b.good)} style={at(r + 1)}>
                {cell}
              </span>
            )),
          )}
        </div>
      );
    case 'chat':
      return (
        <div className={b.chat}>
          {block.msgs.map(([who, text], i) => (
            <p key={text} className={cx(b.msg, b.it, who === 'us' && b.us)} style={at(i * 2)}>
              {text}
            </p>
          ))}
        </div>
      );
    case 'nodes':
      return (
        <div className={cx(b.nodes, block.linked !== false && b.linked)}>
          {block.labels.map((label, i) => (
            <span key={label} className={b.it} style={at(i * 1.5)}>
              {label}
            </span>
          ))}
        </div>
      );
    case 'brand':
      return (
        <div className={cx(b.brand, b.it)}>
          <b>Aa</b>
          <i className={b.mark} />
          <span>
            <i />
            <i />
            <i />
          </span>
        </div>
      );
    case 'film':
      return (
        <div className={cx(b.film, b.it, block.edit && b.edit)}>
          <div>
            {[1, 2, 3].map((n) => (
              <i key={n} style={at(n)}>
                {n}
              </i>
            ))}
          </div>
          <p>
            <i />
            <i />
            <i />
            <i />
          </p>
        </div>
      );
    case 'calendar':
      return (
        <div className={cx(b.calendar, b.it)}>
          {Array.from({ length: 28 }, (_, i) => (
            <i key={i} className={cx([1, 3, 8, 11, 15, 17, 24, 26].includes(i) && b.on, i === 22 && b.signal)} style={at(i / 4)} />
          ))}
        </div>
      );
    case 'toast':
      return <p className={cx(b.toast, b.it)}>{block.text}</p>;
    default:
      return (
        <div className={cx(b.store, b.it)}>
          <i />
          <div>
            <b>{block.name}</b>
            <span>Business</span>
          </div>
          <em>Get</em>
        </div>
      );
  }
}

/** A column of blocks. Each starts a little after the one before, within the share of the scroll given to this page. */
export function Blocks({ blocks, from = 0, span = 0.7 }: { blocks: Block[]; from?: number; span?: number }) {
  return (
    <>
      {blocks.map((block, index) => (
        <div key={index} className={cx(b.block, block.t === 'toast' && b.float)} style={{ '--a': (from + (span * index) / blocks.length).toFixed(3) } as CSSProperties}>
          {draw(block)}
        </div>
      ))}
    </>
  );
}
