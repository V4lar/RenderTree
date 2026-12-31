import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/**
 * The metallic R.
 *
 * Three extruded pieces on the mark grid (92 x 100, see brand/tokens/spacing.json).
 * Rules this file keeps, from the working decisions in README.md:
 *  - the pieces always face the viewer. They move by offset and depth only, never by rotation;
 *  - when assembled, the gaps are exactly the gaps of the mark;
 *  - amber metal on ink surfaces, dark metal on paper surfaces. Amber never sits on paper at rest.
 *
 * One world unit is one CSS pixel on the z = 0 plane, so a piece docked at z = 0
 * lines up with the DOM slot it belongs to.
 */

export type PieceName = 'block' | 'arc' | 'slant';
export type AnchorName = 'hero' | 'technology' | 'growth' | 'impact' | 'method' | 'contact';

type Box = { x: number; y: number; w: number; h: number };
type Target = { x: number; y: number; s: number; z: number };
type Rect = { left: number; top: number; width: number; height: number };

// Piece boxes in mark units, y down, as in the SVG artwork.
const PIECES: Record<PieceName, Box> = {
  block: { x: 0, y: 0, w: 30, h: 100 },
  arc: { x: 36, y: 0, w: 52, h: 52 },
  slant: { x: 36, y: 58, w: 56, h: 42 },
};
const NAMES: PieceName[] = ['block', 'arc', 'slant'];
const MARK_W = 92;
const MARK_H = 100;

const DEPTH = 18;
const BEVEL = 1.3;

const ENV_BASE = 0.64;
const ENV_SWING = 0.1;

const AMBER = new THREE.Color('#ffb000');
const INK_METAL = new THREE.Color('#232428');

function shapeFor(name: PieceName): THREE.Shape {
  const shape = new THREE.Shape();
  // y up here, so every y is 100 minus the SVG y.
  if (name === 'block') {
    shape.moveTo(0, 0);
    shape.lineTo(30, 0);
    shape.lineTo(30, 100);
    shape.lineTo(0, 100);
  } else if (name === 'arc') {
    shape.moveTo(36, 48);
    shape.lineTo(62, 48);
    shape.absarc(62, 74, 26, -Math.PI / 2, Math.PI / 2, false);
    shape.lineTo(36, 100);
  } else {
    shape.moveTo(36, 0);
    shape.lineTo(92, 0);
    shape.lineTo(60, 42);
    shape.lineTo(36, 42);
  }
  shape.closePath();
  return shape;
}

function geometryFor(name: PieceName): THREE.ExtrudeGeometry {
  const geometry = new THREE.ExtrudeGeometry(shapeFor(name), {
    depth: DEPTH,
    bevelEnabled: true,
    bevelThickness: BEVEL,
    bevelSize: BEVEL,
    // Pull the bevel inwards so the outline stays exactly the flat shape.
    bevelOffset: -BEVEL,
    bevelSegments: 5,
    curveSegments: 64,
  });
  const box = PIECES[name];
  const cx = box.x + box.w / 2;
  const cy = MARK_H - (box.y + box.h / 2);
  // Centre on the piece, and put the front face on z = 0.
  geometry.translate(-cx, -cy, -(DEPTH + BEVEL));
  return geometry;
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smoother = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

function assembled(rect: Rect): Record<PieceName, Target> {
  const s = Math.min(rect.width / MARK_W, rect.height / MARK_H);
  const ox = rect.left + (rect.width - MARK_W * s) / 2;
  const oy = rect.top + (rect.height - MARK_H * s) / 2;
  const out = {} as Record<PieceName, Target>;
  for (const name of NAMES) {
    const p = PIECES[name];
    out[name] = { x: ox + (p.x + p.w / 2) * s, y: oy + (p.y + p.h / 2) * s, s, z: 0 };
  }
  return out;
}

function away(vw: number, vh: number): Record<PieceName, Target> {
  const s = (vh * 0.4) / MARK_H;
  return {
    block: { x: -vh * 0.32, y: vh * 0.42, s, z: 220 },
    arc: { x: vw + vh * 0.42, y: vh * 0.22, s, z: 260 },
    slant: { x: vw + vh * 0.46, y: vh * 0.8, s, z: 180 },
  };
}

function solo(rect: Rect, name: PieceName, vw: number, vh: number): Record<PieceName, Target> {
  const out = away(vw, vh);
  const p = PIECES[name];
  const s = Math.min(rect.width / p.w, rect.height / p.h);
  out[name] = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, s, z: 0 };
  return out;
}

function apart(rect: Rect, spread: number): Record<PieceName, Target> {
  const out = assembled(rect);
  const w = MARK_W * out.block.s;
  const h = MARK_H * out.block.s;
  // Kept small enough that every piece stays inside the hero at any screen shape.
  out.block.x -= w * 0.09 * spread;
  out.block.y += h * 0.04 * spread;
  out.block.z = -260 * spread;
  out.arc.y -= h * 0.05 * spread;
  out.arc.z = 110 * spread;
  out.slant.x += w * 0.03 * spread;
  out.slant.y += h * 0.07 * spread;
  out.slant.z = 30 * spread;
  return out;
}

type Key = {
  enter: number;
  leave: number;
  targets: Record<PieceName, Target>;
  tone: number; // 0 amber, 1 ink metal
  lift: number;
};

export type Stage = {
  update: (scrollY: number) => void;
  resize: () => void;
  setIntro: (value: number) => void;
  setPointer: (x: number, y: number) => void;
  dispose: () => void;
};

export function createStage(
  canvas: HTMLCanvasElement,
  anchors: Record<AnchorName, HTMLElement>,
  track: HTMLElement,
): Stage {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  // Neutral tone mapping keeps amber saturated in the highlights. ACES washes it towards white.
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.03).texture;
  scene.environment = environment;
  room.dispose();

  const key = new THREE.DirectionalLight(0xffffff, 1.5);
  key.position.set(-0.5, 0.9, 1);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xffffff, 0.7);
  rim.position.set(0.9, -0.3, 0.6);
  scene.add(rim);

  const material = new THREE.MeshStandardMaterial({
    color: AMBER.clone(),
    metalness: 1,
    roughness: 0.34,
    envMapIntensity: 0.96,
  });

  const meshes = {} as Record<PieceName, THREE.Mesh>;
  for (const name of NAMES) {
    const mesh = new THREE.Mesh(geometryFor(name), material);
    mesh.frustumCulled = false;
    meshes[name] = mesh;
    scene.add(mesh);
  }

  const FOV = 22;
  const camera = new THREE.PerspectiveCamera(FOV, 1, 10, 20000);
  let vw = 1;
  let vh = 1;
  let intro = 1;
  let pointerX = 0;
  let pointerY = 0;
  let easedX = 0;
  let easedY = 0;

  function resize() {
    vw = window.innerWidth;
    vh = window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(vw, vh, false);
    const distance = vh / 2 / Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    camera.aspect = vw / vh;
    camera.position.set(0, 0, distance);
    camera.far = distance * 4;
    camera.updateProjectionMatrix();
  }

  function keysFor(scrollY: number): Key[] {
    const rect = (name: AnchorName) => anchors[name].getBoundingClientRect();
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    const trackLength = Math.max(1, track.offsetHeight - vh);
    const hold = vh * 0.22;
    const centre = (r: Rect) => Math.min(maxScroll, Math.max(0, r.top + r.height / 2 + scrollY - vh / 2));

    const hero = rect('hero');
    const technology = rect('technology');
    const growth = rect('growth');
    const impact = rect('impact');
    const method = rect('method');
    const contact = rect('contact');

    const docked = (r: Rect, targets: Record<PieceName, Target>, tone: number): Key => {
      const c = centre(r);
      return { enter: c - hold, leave: c + hold, targets, tone, lift: 150 };
    };

    const base: Key[] = [
      { enter: 0, leave: 0, targets: apart(hero, 1 + intro * 0.8), tone: 0, lift: 0 },
      { enter: trackLength * 0.72, leave: trackLength, targets: assembled(hero), tone: 0, lift: 0 },
      docked(technology, solo(technology, 'block', vw, vh), 0),
      docked(growth, solo(growth, 'arc', vw, vh), 0),
      docked(impact, solo(impact, 'slant', vw, vh), 0),
      docked(method, assembled(method), 1),
      docked(contact, assembled(contact), 0),
    ];
    // The last key has nothing after it: once reached, it holds.
    base[base.length - 1].leave = Number.POSITIVE_INFINITY;

    // Keep the keys in order, then give long empty stretches an "away" key,
    // so pieces leave quickly instead of drifting across the content.
    const keys: Key[] = [base[0]];
    for (let i = 1; i < base.length; i += 1) {
      const previous = keys[keys.length - 1];
      const next = base[i];
      if (next.enter < previous.leave + 40) {
        const middle = (previous.leave + next.enter) / 2;
        previous.leave = middle - 20;
        next.enter = middle + 20;
      }
      const span = next.enter - previous.leave;
      const flight = vh * 0.55;
      if (i > 1 && span > flight * 2.2) {
        keys.push({
          enter: previous.leave + flight,
          leave: next.enter - flight,
          targets: away(vw, vh),
          tone: previous.tone,
          lift: 150,
        });
      }
      keys.push(next);
    }
    return keys;
  }

  function update(scrollY: number) {
    const keys = keysFor(scrollY);
    let a = keys[keys.length - 1];
    let b = a;
    let t = 0;
    for (let i = 0; i < keys.length - 1; i += 1) {
      if (scrollY < keys[i + 1].enter) {
        a = keys[i];
        b = keys[i + 1];
        t = clamp01((scrollY - a.leave) / Math.max(1, b.enter - a.leave));
        break;
      }
    }
    const e = smoother(t);
    const lift = Math.sin(Math.PI * e) * Math.max(a.lift, b.lift) * (a.lift && b.lift ? 1 : 0);

    for (const name of NAMES) {
      const from = a.targets[name];
      const to = b.targets[name];
      const mesh = meshes[name];
      const s = mix(from.s, to.s, e);
      mesh.position.set(mix(from.x, to.x, e) - vw / 2, vh / 2 - mix(from.y, to.y, e), mix(from.z, to.z, e) + lift);
      mesh.scale.setScalar(s);
    }

    // The colour changes early in the flight, so a piece is never caught half-way for long.
    material.color.copy(AMBER).lerp(INK_METAL, mix(a.tone, b.tone, smoother(clamp01((e - 0.1) / 0.45))));

    // Reflections travel with the scroll and lean towards the pointer. The pieces themselves never turn.
    easedX += (pointerX - easedX) * 0.06;
    easedY += (pointerY - easedY) * 0.06;
    // The swing is narrow on purpose: wide enough to read as metal, narrow enough to stay amber.
    scene.environmentRotation.set(easedY * 0.12, ENV_BASE + Math.sin(scrollY * 0.0021) * ENV_SWING + easedX * 0.14, 0);
    key.position.set(-0.5 + easedX * 0.8, 0.9 - easedY * 0.5, 1);

    renderer.render(scene, camera);
  }

  resize();
  // Warm up: compile the shaders before the canvas is shown.
  renderer.compile(scene, camera);

  return {
    update,
    resize,
    setIntro(value) {
      intro = value;
    },
    setPointer(x, y) {
      pointerX = x;
      pointerY = y;
    },
    dispose() {
      for (const name of NAMES) meshes[name].geometry.dispose();
      material.dispose();
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
