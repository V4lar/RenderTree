// Six line drawings, one per group of services. Three for Technology, three for Growth.
// All sit on a 96 by 96 grid with one stroke weight and square corners.
// The tour etches them on the metal; the pages draw them as SVG. Same paths in both places.

export type DrawingName = 'software' | 'systems' | 'automation' | 'brand' | 'content' | 'campaigns';

export const DRAWINGS: Record<DrawingName, { stroke: string; fill: string }> = {
  // An application window: title bar, side menu, content.
  software: {
    stroke: 'M8 12H88V84H8Z M8 26H88 M30 26V84 M38 34H80V50H38Z M38 58H56V76H38Z M62 58H80V76H62Z',
    fill: 'M13 17h4v4h-4z M20 17h4v4h-4z M27 17h4v4h-4z M13 33h12v3H13z M13 41h12v3H13z M13 49h12v3H13z',
  },
  // A business system: rows and columns that agree.
  systems: {
    stroke: 'M8 12H88V84H8Z M8 41H88 M8 55H88 M8 69H88 M32 27V84 M60 27V84',
    fill: 'M8 12H88V27H8Z M14 32h10v3H14z M38 32h14v3H38z M66 47h12v3H66z M14 47h8v3h-8z M38 61h10v3H38z M66 61h14v3H66z M14 75h12v3H14z M66 75h8v3h-8z',
  },
  // Automation: work passing from step to step.
  automation: {
    stroke: 'M14 42H30V54H14Z M66 42H82V54H66Z M48 22V32 M22 32H74 M22 32V42 M74 32V42 M22 54V64 M74 54V64 M22 64H74 M48 64V74 M43 69L48 74L53 69',
    fill: 'M40 10H56V22H40Z M40 74H56V86H40Z',
  },
  // A brand sheet: the mark in its clear space, the colours, the type.
  brand: {
    stroke: 'M8 12H88V84H8Z M20 22H50V50H20Z M14 22H56 M14 50H56 M20 16V56 M50 16V56 M29 36a6 6 0 1 0 12 0a6 6 0 1 0 -12 0 M40 62H54V76H40Z M60 62H74V76H60Z',
    fill: 'M20 62H34V76H20Z M62 24h20v3H62z M62 32h14v3H62z M62 40h18v3H62z',
  },
  // Production: a frame, a play mark and the edit under it.
  content: {
    stroke: 'M8 12H88V62H8Z M8 72H88V84H8Z M30 72V84 M54 72V84 M72 72V84',
    fill: 'M41 27L59 37L41 47Z M30 72H54V84H30Z',
  },
  // A campaign: what was spent against what came back, rising.
  campaigns: {
    stroke: 'M12 12V84H88 M22 62H32V84H22Z M40 50H50V84H40Z M58 38H68V84H58Z M17 52L45 38L63 26L81 14',
    fill: 'M76 26H86V84H76Z M78 11h6v6h-6z M42 35h6v6h-6z M60 23h6v6h-6z M14 49h6v6h-6z',
  },
};
