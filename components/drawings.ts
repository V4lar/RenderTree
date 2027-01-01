// Six line drawings, one per group of services. Three for Technology, three for Growth.
// All sit on a 96 by 96 grid with one stroke weight and square corners.
// The tour etches them on the metal; the pages draw them as SVG. Same paths in both places.

export type DrawingName = 'software' | 'systems' | 'automation' | 'brand' | 'content' | 'campaigns';

export const DRAWINGS: Record<DrawingName, { stroke: string; fill: string }> = {
  // Software: a web page with a phone in front of it. The same product on both.
  software: {
    stroke: 'M56 66H10V16H72V36 M10 28H72 M18 50H44 M18 58H36 M56 36H86V84H56Z M66 42H76 M62 70H80 M62 76H74',
    fill: 'M15 20h4v4h-4z M22 20h4v4h-4z M29 20h4v4h-4z M18 36h24v6H18z M62 48h18v14H62z',
  },
  // Business systems: one system in the middle, every department joined to it.
  systems: {
    stroke: 'M38 8H58V24H38Z M38 72H58V88H38Z M8 38H24V58H8Z M72 38H88V58H72Z M48 24V36 M48 60V72 M24 48H36 M60 48H72',
    fill: 'M36 36H60V60H36Z',
  },
  // AI and automation: a processor, with a spark at work inside it.
  automation: {
    stroke:
      'M26 26H70V70H26Z M36 14V26 M48 14V26 M60 14V26 M36 70V82 M48 70V82 M60 70V82 M14 36H26 M14 48H26 M14 60H26 M70 36H82 M70 48H82 M70 60H82',
    fill: 'M48 33L52 44L63 48L52 52L48 63L44 52L33 48L44 44Z',
  },
  // Strategy and brand: a target, and the one arrow that lands in the middle of it.
  brand: {
    stroke: 'M12 54a30 30 0 1 0 60 0a30 30 0 1 0 -60 0 M25 54a17 17 0 1 0 34 0a17 17 0 1 0 -34 0 M44 52L76 20 M76 20H88 M76 20V8',
    fill: 'M36 54a6 6 0 1 0 12 0a6 6 0 1 0 -12 0',
  },
  // Creative and production: a clapperboard, open, ready for the take.
  content: {
    stroke: 'M12 42H84V82H12Z M12 38V26L84 14V26Z',
    fill: 'M24 24L36 22V34L24 36Z M48 20L60 18V30L48 32Z M72 16L84 14V26L72 28Z M40 52L58 62L40 72Z',
  },
  // Marketing: a megaphone. The message, sent out.
  campaigns: {
    stroke: 'M14 40H32L66 20V76L32 56H14Z M20 56V74H32V56 M66 12V84 M76 34L88 26 M78 48H92 M76 62L88 70',
    fill: 'M14 40H24V56H14Z',
  },
};
