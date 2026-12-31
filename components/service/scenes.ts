// The drawings for the service tours. Each step of a service has one scene: a small line drawing that
// is first drawn as structure, then filled in, the same order the rest of the site follows.
// A scene is a list of plain shapes on a 400 by 300 field. Each shape has a start time (a) between 0 and 1,
// and the tour's scroll position decides how far through the scene we are.

export type Tone = 'paper' | 'dim' | 'amber';

export type Shape =
  | { k: 'line'; x1: number; y1: number; x2: number; y2: number; a: number; tone?: Tone }
  | { k: 'rect'; x: number; y: number; w: number; h: number; a: number; tone?: Tone }
  | { k: 'path'; d: string; a: number; tone?: Tone }
  | { k: 'fill'; x: number; y: number; w: number; h: number; a: number; tone?: Tone }
  | { k: 'bar'; x: number; y: number; w: number; h: number; a: number; tone?: Tone }
  | { k: 'text'; x: number; y: number; text: string; a: number; anchor?: 'start' | 'middle' | 'end'; size?: number; tone?: Tone };

export type Scene =
  | { kind: 'list'; title: string; labels: string[]; pick?: number }
  | { kind: 'device'; device: 'phone' | 'browser' | 'desk'; filled?: boolean; caption: string }
  | { kind: 'flow'; labels: string[]; caption?: string }
  | { kind: 'table'; caption: string }
  | { kind: 'chart'; caption: string; mode?: 'up' | 'down' | 'target' }
  | { kind: 'calendar'; caption: string }
  | { kind: 'frames'; caption: string; edit?: boolean }
  | { kind: 'brand'; caption: string }
  | { kind: 'signal'; labels: string[] }
  | { kind: 'split'; labels: string[]; pick: number | 'all'; caption: string }
  | { kind: 'handover'; labels: string[]; to: string };

type Pen = {
  line: (x1: number, y1: number, x2: number, y2: number, a: number, tone?: Tone) => void;
  rect: (x: number, y: number, w: number, h: number, a: number, tone?: Tone) => void;
  path: (d: string, a: number, tone?: Tone) => void;
  fill: (x: number, y: number, w: number, h: number, a: number, tone?: Tone) => void;
  bar: (x: number, y: number, w: number, h: number, a: number, tone?: Tone) => void;
  text: (x: number, y: number, text: string, a: number, anchor?: 'start' | 'middle' | 'end', size?: number, tone?: Tone) => void;
};

const caption = (pen: Pen, text: string) => pen.text(200, 284, text, 0.55, 'middle');

const draw: { [K in Scene['kind']]: (pen: Pen, scene: Extract<Scene, { kind: K }>) => void } = {
  // A sheet where the points are written down, then ticked.
  list(pen, scene) {
    pen.rect(70, 22, 260, 250, 0);
    pen.text(88, 50, scene.title, 0.08);
    pen.line(88, 60, 312, 60, 0.12);
    scene.labels.forEach((label, i) => {
      const y = 92 + i * 44;
      pen.rect(88, y - 12, 16, 16, 0.16 + i * 0.07);
      pen.text(116, y, label, 0.2 + i * 0.07);
      pen.line(116, y + 10, 312, y + 10, 0.22 + i * 0.07, 'dim');
      if (scene.pick === undefined || scene.pick === i) pen.fill(91, y - 9, 10, 10, 0.58 + i * 0.08, 'amber');
    });
  },

  // A screen. First as a wireframe, later filled in.
  device(pen, scene) {
    const wire = !scene.filled;
    const t = wire ? 1 : 0.35; // a filled screen draws its frame quickly, then spends its time filling
    if (scene.device === 'phone') {
      pen.rect(145, 10, 110, 244, 0);
      pen.line(185, 22, 215, 22, 0.08 * t);
      pen.rect(155, 36, 90, 18, 0.14 * t);
      pen.rect(155, 60, 90, 72, 0.2 * t);
      if (wire) pen.path('M155 60L245 132M245 60L155 132', 0.3, 'dim');
      pen.rect(155, 140, 42, 40, 0.34 * t);
      pen.rect(203, 140, 42, 40, 0.4 * t);
      pen.line(155, 192, 245, 192, 0.46 * t);
      pen.line(155, 203, 222, 203, 0.5 * t);
      pen.rect(155, 222, 90, 20, 0.54 * t);
      if (!wire) {
        pen.fill(155, 36, 90, 18, 0.3, 'dim');
        pen.fill(155, 60, 90, 72, 0.4, 'paper');
        pen.fill(155, 140, 42, 40, 0.5, 'dim');
        pen.fill(203, 140, 42, 40, 0.56, 'dim');
        pen.fill(190, 226, 20, 12, 0.7, 'amber');
      }
    } else if (scene.device === 'browser') {
      pen.rect(40, 30, 320, 222, 0);
      pen.line(40, 52, 360, 52, 0.08 * t);
      [50, 62, 74].forEach((x) => pen.rect(x, 38, 6, 6, 0.1 * t));
      pen.line(56, 70, 120, 70, 0.16 * t);
      pen.line(270, 70, 344, 70, 0.18 * t, 'dim');
      pen.rect(56, 84, 288, 76, 0.22 * t);
      if (wire) pen.path('M56 84L344 160M344 84L56 160', 0.32, 'dim');
      [56, 156, 256].forEach((x, i) => pen.rect(x, 172, 88, 64, (0.38 + i * 0.06) * t));
      if (!wire) {
        pen.fill(56, 84, 288, 76, 0.3, 'paper');
        [56, 156, 256].forEach((x, i) => pen.fill(x, 172, 88, 64, 0.45 + i * 0.07, 'dim'));
        pen.fill(68, 136, 52, 14, 0.72, 'amber');
      }
    } else {
      pen.rect(40, 30, 320, 222, 0);
      pen.line(110, 30, 110, 252, 0.08 * t);
      [0, 1, 2, 3].forEach((i) => pen.line(54, 56 + i * 18, 96, 56 + i * 18, (0.12 + i * 0.03) * t, 'dim'));
      [124, 200, 276].forEach((x, i) => pen.rect(x, 46, 66, 40, (0.2 + i * 0.05) * t));
      pen.rect(124, 98, 218, 84, 0.36 * t);
      [0, 1, 2].forEach((i) => pen.line(124, 198 + i * 16, 342, 198 + i * 16, (0.44 + i * 0.04) * t, 'dim'));
      if (wire) pen.path('M132 168L170 148L205 156L245 126L285 134L334 110', 0.5, 'dim');
      if (!wire) {
        pen.fill(124, 46, 66, 40, 0.3, 'dim');
        pen.fill(200, 46, 66, 40, 0.37, 'dim');
        pen.fill(276, 46, 66, 40, 0.44, 'amber');
        pen.path('M132 168L170 148L205 156L245 126L285 134L334 110', 0.55, 'amber');
        [0, 1, 2].forEach((i) => pen.fill(124, 192 + i * 16, 120 + i * 30, 5, 0.66 + i * 0.05, 'dim'));
      }
    }
    caption(pen, scene.caption);
  },

  // Boxes joined by lines: something passes from one to the next.
  flow(pen, scene) {
    const n = scene.labels.length;
    const w = n > 3 ? 74 : 96;
    const h = 48;
    const xs = scene.labels.map((_, i) => 40 + w / 2 + (i * (320 - w)) / (n - 1));
    const ys = scene.labels.map((_, i) => (i % 2 === 0 ? 88 : 186));
    scene.labels.forEach((label, i) => {
      const a = i * (0.5 / n);
      pen.rect(xs[i] - w / 2, ys[i] - h / 2, w, h, a);
      pen.text(xs[i], ys[i] + 3.5, label, a + 0.06, 'middle', n > 3 ? 8.5 : 10);
      if (i < n - 1) {
        const mid = (xs[i] + xs[i + 1]) / 2;
        pen.path(`M${xs[i] + w / 2} ${ys[i]}H${mid}V${ys[i + 1]}H${xs[i + 1] - w / 2}`, a + 0.1, 'dim');
        pen.fill(mid - 3, (ys[i] + ys[i + 1]) / 2 - 3, 6, 6, 0.6 + i * (0.3 / n), 'amber');
      }
    });
    pen.fill(xs[n - 1] - w / 2, ys[n - 1] + h / 2 + 4, w, 4, 0.9, 'amber');
    if (scene.caption) caption(pen, scene.caption);
  },

  // Rows of records, checked one line at a time.
  table(pen, scene) {
    pen.rect(46, 34, 286, 212, 0);
    pen.fill(46, 34, 286, 26, 0.1, 'dim');
    pen.line(140, 34, 140, 246, 0.12);
    pen.line(236, 34, 236, 246, 0.16);
    [1, 2, 3, 4].forEach((i) => pen.line(46, 60 + i * 37.2, 332, 60 + i * 37.2, 0.18 + i * 0.03, 'dim'));
    [0, 1, 2, 3, 4].forEach((row) => {
      [58, 152, 248].forEach((x, column) => pen.fill(x, 75 + row * 37.2, 38 + ((row + column) % 3) * 12, 6, 0.34 + row * 0.07 + column * 0.02, 'paper'));
      pen.rect(344, 70 + row * 37.2, 14, 14, 0.3 + row * 0.05, 'dim');
      pen.fill(347, 73 + row * 37.2, 8, 8, 0.56 + row * 0.08, 'amber');
    });
    caption(pen, scene.caption);
  },

  // Bars and a line: something counted.
  chart(pen, scene) {
    const mode = scene.mode ?? 'up';
    let heights = [40, 62, 80, 104, 128, 160];
    if (mode === 'down') heights = heights.slice().reverse();
    pen.path('M56 30V244H350', 0);
    heights.forEach((height, i) => {
      const signal = mode === 'down' ? i === 0 : i === heights.length - 1;
      pen.bar(76 + i * 46, 244 - height, 28, height, 0.18 + i * 0.07, signal ? 'amber' : 'dim');
    });
    if (mode === 'up') pen.path(`M${heights.map((height, i) => `${90 + i * 46} ${236 - height}`).join('L')}`, 0.62);
    if (mode === 'target') {
      pen.line(56, 104, 350, 104, 0.6, 'amber');
      pen.text(348, 96, 'Target', 0.66, 'end', 9, 'amber');
    }
    caption(pen, scene.caption);
  },

  // A month. Days fill as the work is planned into them.
  calendar(pen, scene) {
    const x0 = 74;
    const y0 = 40;
    const c = 36;
    pen.rect(x0, y0, c * 7, c * 5.5, 0);
    pen.line(x0, y0 + c / 2, x0 + c * 7, y0 + c / 2, 0.06);
    for (let i = 1; i < 7; i += 1) pen.line(x0 + i * c, y0 + c / 2, x0 + i * c, y0 + c * 5.5, 0.08 + i * 0.02, 'dim');
    for (let i = 1; i < 5; i += 1) pen.line(x0, y0 + c / 2 + i * c, x0 + c * 7, y0 + c / 2 + i * c, 0.12 + i * 0.02, 'dim');
    [1, 3, 8, 11, 15, 17, 22, 26, 31, 33].forEach((cell, i) => {
      const col = cell % 7;
      const row = Math.floor(cell / 7);
      pen.fill(x0 + col * c + 6, y0 + c / 2 + row * c + 6, c - 12, c - 12, 0.36 + i * 0.05, cell === 22 ? 'amber' : 'dim');
    });
    caption(pen, scene.caption);
  },

  // Storyboard panels above, the edit below.
  frames(pen, scene) {
    [0, 1, 2].forEach((i) => {
      const x = 40 + i * 113;
      pen.rect(x, 40, 94, 62, i * 0.1);
      pen.text(x + 6, 52, String(i + 1), 0.06 + i * 0.1, 'start', 8, 'dim');
      pen.line(x, 114, x + 94, 114, 0.16 + i * 0.1, 'dim');
      pen.line(x, 124, x + 60, 124, 0.2 + i * 0.1, 'dim');
    });
    pen.path('M52 92L72 70L92 92', 0.14);
    pen.path('M190 58L208 71L190 84Z', 0.24);
    pen.path('M278 90H348M300 90V64', 0.34);
    pen.rect(40, 170, 320, 40, 0.4);
    [118, 204, 286].forEach((x, i) => pen.line(x, 170, x, 210, 0.46 + i * 0.04));
    pen.fill(40, 170, 78, 40, 0.56, 'dim');
    pen.fill(204, 170, 82, 40, 0.64, 'dim');
    if (scene.edit) {
      pen.fill(118, 170, 86, 40, 0.72, 'amber');
      pen.fill(202, 160, 3, 60, 0.82, 'paper');
    } else {
      pen.fill(118, 170, 86, 40, 0.72, 'paper');
    }
    caption(pen, scene.caption);
  },

  // A brand sheet: the name, the mark in its clear space, colour and type.
  brand(pen, scene) {
    pen.rect(46, 26, 308, 232, 0);
    pen.text(66, 104, 'Aa', 0.12, 'start', 64);
    pen.rect(232, 46, 96, 96, 0.2, 'dim');
    pen.path('M246 94a34 34 0 1 0 68 0a34 34 0 1 0 -68 0', 0.3);
    pen.line(66, 158, 334, 158, 0.38, 'dim');
    [0, 1, 2].forEach((i) => pen.rect(66 + i * 58, 174, 46, 46, 0.42 + i * 0.05));
    pen.fill(66, 174, 46, 46, 0.62, 'amber');
    pen.fill(124, 174, 46, 46, 0.68, 'paper');
    pen.fill(182, 174, 46, 46, 0.74, 'dim');
    pen.line(250, 184, 334, 184, 0.5, 'dim');
    pen.line(250, 198, 316, 198, 0.54, 'dim');
    pen.line(250, 212, 328, 212, 0.58, 'dim');
    caption(pen, scene.caption);
  },

  // A monitor: the line keeps moving and each check reports in.
  signal(pen, scene) {
    pen.rect(46, 30, 308, 108, 0);
    pen.path('M58 92H112L126 52L142 124L158 72L170 92H236L248 62L262 92H342', 0.14, 'amber');
    scene.labels.forEach((label, i) => {
      const y = 176 + i * 32;
      pen.text(58, y, label, 0.36 + i * 0.08);
      pen.line(58, y + 10, 342, y + 10, 0.38 + i * 0.08, 'dim');
      pen.rect(328, y - 11, 14, 14, 0.4 + i * 0.08);
      pen.fill(331, y - 8, 8, 8, 0.62 + i * 0.1, 'amber');
    });
  },

  // Options side by side. One is kept.
  split(pen, scene) {
    const n = scene.labels.length;
    const w = n === 2 ? 132 : 96;
    const gap = n === 2 ? 36 : 16;
    const x0 = (400 - (n * w + (n - 1) * gap)) / 2;
    scene.labels.forEach((label, i) => {
      const x = x0 + i * (w + gap);
      const kept = scene.pick === 'all' || scene.pick === i;
      pen.rect(x, 50, w, 170, i * 0.1);
      pen.text(x + 10, 72, label, 0.08 + i * 0.1, 'start', n === 2 ? 10 : 8.5);
      pen.line(x + 10, 82, x + w - 10, 82, 0.12 + i * 0.1, 'dim');
      [0, 1, 2].forEach((row) => pen.fill(x + 10, 104 + row * 26, (w - 20) * (0.9 - ((row + i) % 3) * 0.22), 8, 0.3 + i * 0.08 + row * 0.04, 'dim'));
      if (kept) {
        pen.rect(x - 5, 45, w + 10, 180, 0.66 + i * 0.05, 'amber');
        pen.fill(x + w - 24, 192, 14, 14, 0.78 + i * 0.05, 'amber');
      }
    });
    caption(pen, scene.caption);
  },

  // What is handed over, and to whom.
  handover(pen, scene) {
    scene.labels.forEach((label, i) => {
      const x = 44 + i * 10;
      const y = 44 + i * 46;
      pen.rect(x, y, 170, 34, i * 0.1);
      pen.text(x + 12, y + 21, label, 0.08 + i * 0.1);
      pen.fill(x + 150, y + 12, 10, 10, 0.5 + i * 0.07, 'dim');
    });
    pen.path('M250 150H292M282 140L292 150L282 160', 0.5);
    pen.rect(302, 104, 68, 92, 0.6);
    pen.text(336, 154, scene.to, 0.68, 'middle');
    pen.fill(302, 200, 68, 5, 0.82, 'amber');
  },
};

export function shapes(scene: Scene): Shape[] {
  const out: Shape[] = [];
  const pen: Pen = {
    line: (x1, y1, x2, y2, a, tone) => out.push({ k: 'line', x1, y1, x2, y2, a, tone }),
    rect: (x, y, w, h, a, tone) => out.push({ k: 'rect', x, y, w, h, a, tone }),
    path: (d, a, tone) => out.push({ k: 'path', d, a, tone }),
    fill: (x, y, w, h, a, tone) => out.push({ k: 'fill', x, y, w, h, a, tone }),
    bar: (x, y, w, h, a, tone) => out.push({ k: 'bar', x, y, w, h, a, tone }),
    text: (x, y, text, a, anchor, size, tone) => out.push({ k: 'text', x, y, text, a, anchor, size, tone }),
  };
  (draw[scene.kind] as (pen: Pen, scene: Scene) => void)(pen, scene);
  return out;
}
