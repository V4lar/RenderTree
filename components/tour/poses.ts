/**
 * The tour, as a list of poses along the scroll.
 *
 * `at` is scroll progress through the tour, from 0 to 1. Between two poses every value is
 * interpolated, so the whole tour is one continuous move with no cuts.
 *
 * Coordinates: the R is 9.2 wide and 10 tall, centred on the rig origin, y up, z towards the viewer.
 * Piece offsets (`p`) are measured from each piece's home position inside the R.
 */

export type Vec = [number, number, number];
export type PiecePose = { p: Vec; r: Vec; s: number };

export type Pose = {
  at: number;
  cam: Vec; // camera position
  look: Vec; // camera target
  rigPos: Vec;
  rigRot: Vec;
  rigScale: number;
  block: PiecePose;
  arc: PiecePose;
  slant: PiecePose;
  slabs: number; // 0 to 1: the Block opens into three layers
  rings: number; // 0 to 1: the Arc sends out two rings
  render: number; // 0: a wireframe tree, the unseen. 1: solid metal, the seen.
  tee: number; // 0 to 1: the T lights up in the gaps
  gloom: number; // 0 to 1: the light drops
  warm: number; // 0 to 1: light warmth
  drift: number; // 0 to 1: how much the pieces float on their own
  free: number; // 0: the rig follows the screen shape. 1: the pose is used exactly as written.
};

const home: PiecePose = { p: [0, 0, 0], r: [0, 0, 0], s: 1 };

const base: Omit<Pose, 'at'> = {
  cam: [0, 0, 26],
  look: [0, 0, 0],
  rigPos: [6, 0, 0],
  rigRot: [0, -0.4, 0],
  rigScale: 0.9,
  block: home,
  arc: home,
  slant: home,
  slabs: 0,
  rings: 0,
  render: 1,
  tee: 0,
  gloom: 0,
  warm: 0,
  drift: 0.12,
  free: 0,
};

const pose = (at: number, change: Partial<Omit<Pose, 'at'>> = {}): Pose => ({ ...base, ...change, at });

// The gap between the stem and the bowl, in rig units. The Method flight runs through it.
const GAP_X = -1.3;

// Where the other two pieces wait, far back in the haze, while one piece has the stage.
// The numbers are rig-local; they are chosen so the pieces land behind and to the right on screen.
const techArc: PiecePose = { p: [21.8, 1.5, -4.3], r: [0.25, -0.9, 0.3], s: 0.8 };
const techSlant: PiecePose = { p: [21.6, -1, -5.5], r: [-0.3, 0.8, -0.25], s: 0.8 };
const growthBlock: PiecePose = { p: [-5.9, -2, -24.3], r: [0, -0.6, 0], s: 0.8 };
const growthSlant: PiecePose = { p: [-7.4, -9, -24], r: [-0.3, 0.9, -0.25], s: 0.8 };

const blockForward: PiecePose = { p: [2.7, 0, 1.6], r: [0, 0, 0], s: 1 };
const arcForward: PiecePose = { p: [-1.6, -2.4, 2], r: [0, 0, 0], s: 1 };
const flat: Partial<Omit<Pose, 'at'>> = { rigPos: [0, 0, 0], rigRot: [-Math.PI / 2, 0, 0], rigScale: 1, free: 1, drift: 0 };

// The gap station: the Block and the Arc stand apart, and the Slant is nowhere.
const gapBlock = (x: number): PiecePose => ({ p: [-x, 0, 0], r: [0, 0.55, 0], s: 1 });
const gapArc = (x: number): PiecePose => ({ p: [x, 0.4, 0], r: [0, -0.55, 0], s: 1 });
const gapSlant: PiecePose = { p: [6, -4, -40], r: [0.4, 0.3, -0.6], s: 0.8 };

export const POSES: Pose[] = [
  // Start: the pieces are apart, floating.
  pose(0, {
    cam: [0, 0, 28],
    rigRot: [0, -0.34, 0],
    block: { p: [-2.4, 0.9, -5], r: [0.4, 1.0, 0.28], s: 1 },
    arc: { p: [1.0, 1.3, 2.6], r: [-0.55, -0.9, 0.4], s: 1 },
    slant: { p: [1.7, -1.3, -2], r: [0.65, 0.6, -0.55], s: 1 },
    drift: 1,
    render: 0,
  }),
  // The first scroll renders it: structure becomes metal from the ground up, while the pieces close in.
  pose(0.022, {
    cam: [0, 0, 27.6],
    rigRot: [0, -0.37, 0],
    block: { p: [-1.8, 0.7, -3.8], r: [0.3, 0.76, 0.21], s: 1 },
    arc: { p: [0.75, 1.0, 2.0], r: [-0.42, -0.68, 0.3], s: 1 },
    slant: { p: [1.3, -1.0, -1.5], r: [0.5, 0.45, -0.42], s: 1 },
    drift: 0.8,
    render: 0,
  }),
  pose(0.08, { rigRot: [0, -0.46, 0] }),

  // The mark: it turns to face you, and the T lights up in the space between the shapes.
  pose(0.115, { cam: [0, 0, 24.5], rigRot: [0, -0.14, 0], drift: 0 }),
  pose(0.13, { cam: [0, 0, 24], rigRot: [0, -0.1, 0], tee: 1, gloom: 0.45, drift: 0 }),
  pose(0.16, { cam: [0, 0, 23.6], rigRot: [0, -0.02, 0], tee: 1, gloom: 0.45, drift: 0 }),
  pose(0.18, { cam: [0, 0, 25], rigRot: [0, 0.12, 0] }),

  // Technology: the Block steps forward. It is what everything stands on.
  pose(0.25, {
    cam: [0, 0.4, 27],
    rigPos: [5.2, 0, 0],
    rigRot: [0.06, 0.34, 0],
    block: blockForward,
    arc: techArc,
    slant: techSlant,
  }),
  // It opens into the three layers of the work, and turns to face the viewer so each drawing can be read.
  pose(0.29, {
    cam: [0, 0.8, 28],
    rigPos: [5.2, 0, 0],
    rigRot: [0.07, 0.02, 0],
    block: blockForward,
    arc: techArc,
    slant: techSlant,
    slabs: 1,
  }),
  pose(0.34, {
    cam: [0, 0.8, 28],
    rigPos: [5.2, 0, 0],
    rigRot: [0.07, -0.24, 0],
    block: blockForward,
    arc: techArc,
    slant: techSlant,
    slabs: 1,
  }),

  // Growth: the Arc comes forward. It is what people see first.
  pose(0.42, {
    cam: [0, 0, 25],
    rigPos: [4.2, 0, 0],
    rigRot: [-0.06, -0.42, 0],
    block: growthBlock,
    arc: arcForward,
    slant: growthSlant,
    warm: 0.6,
  }),
  // It sends out rings: reach.
  pose(0.46, {
    cam: [0, 0, 31],
    rigPos: [5.6, 0, 0],
    rigRot: [-0.04, -0.12, 0],
    block: growthBlock,
    arc: arcForward,
    slant: growthSlant,
    rings: 1,
    warm: 1,
  }),
  pose(0.5, {
    cam: [0, 0, 31],
    rigPos: [5.6, 0, 0],
    rigRot: [-0.04, -0.24, 0],
    block: growthBlock,
    arc: arcForward,
    slant: growthSlant,
    rings: 1,
    warm: 1,
  }),

  // The gap: two pieces, bought separately, standing apart in poor light. Nothing joins them.
  pose(0.545, {
    cam: [0, 0, 30],
    rigPos: [7.4, 0.6, 0],
    rigRot: [0, -0.22, 0],
    block: gapBlock(1.6),
    arc: gapArc(1.8),
    slant: gapSlant,
    gloom: 0.7,
    drift: 0.5,
  }),
  pose(0.595, {
    cam: [0, 0, 30.5],
    rigPos: [7.4, 0.6, 0],
    rigRot: [0, -0.1, 0],
    block: gapBlock(2.4),
    arc: gapArc(2.8),
    slant: gapSlant,
    gloom: 0.8,
    drift: 0.5,
  }),

  // One result: the Block and the Arc come home, then the Slant drives in along its own edge.
  pose(0.635, {
    cam: [0, 0, 26],
    rigRot: [0, -0.5, 0],
    slant: { p: [5.2, -6.8, 0], r: [0, 0, -0.18], s: 1 },
    warm: 0.4,
  }),
  pose(0.665, { cam: [0, 0, 25.5], rigRot: [0, -0.36, 0], warm: 0.3 }),
  pose(0.705, { cam: [0, -0.4, 24.5], rigRot: [0.04, -0.16, 0], warm: 0.3 }),

  // Method: the R lies down and the camera flies through the gap between its pieces.
  pose(0.735, { ...flat, cam: [GAP_X, 3.2, 10.5], look: [GAP_X, -1.1, 0] }),
  pose(0.755, { ...flat, cam: [GAP_X, -0.5, 6.6], look: [GAP_X, -0.9, -6] }),
  pose(0.895, { ...flat, cam: [GAP_X, -0.5, -2.4], look: [GAP_X, -0.9, -14], warm: 0.5 }),

  // Out of the gap and up: the R half risen, seen from above its shoulder.
  pose(0.93, {
    cam: [-2.5, 8, 19],
    look: [1.5, 0, 0],
    rigPos: [3.6, 0, 0],
    rigRot: [-0.85, -0.2, 0],
    rigScale: 0.95,
    free: 0.5,
    drift: 0,
  }),
  // It stands back up for the last word.
  pose(0.965, { cam: [0, 0, 25], rigRot: [0, -0.42, 0], warm: 0.4 }),
  pose(1, { cam: [0, 0, 24.5], rigRot: [0, -0.26, 0], warm: 0.4 }),
];

// Where each station begins, for the rail and for jump links.
export const STATIONS = [0, 0.19, 0.36, 0.505, 0.715, 0.93];
