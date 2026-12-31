import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { POSES, type Pose, type PiecePose, type Vec } from './poses';

/**
 * The metallic R and the camera that tours it.
 *
 * The R is built from the three shapes of the mark on its own grid (92 x 100 units), extruded
 * into metal. This is graphic language, not the logo: the logo in the navigation stays flat.
 */

const U = 0.1; // world units per mark unit
const DEPTH = 22;
const BEVEL = 0.7; // a tight edge: machined, not polished

const AMBER = 0xffb000;
const GRAPHITE = 0x2a2b30;
const INK = 0x0b0b0c;

type Name = 'block' | 'arc' | 'slant';

// Piece centres in mark units, measured from the centre of the R, y up.
const HOME: Record<Name, [number, number]> = {
  block: [-31, 0],
  arc: [16, 24],
  slant: [18, -29],
};

function extrude(shape: THREE.Shape, cx: number, cy: number, bevel = true): THREE.ExtrudeGeometry {
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: DEPTH,
    bevelEnabled: bevel,
    bevelThickness: BEVEL,
    bevelSize: BEVEL,
    bevelOffset: -BEVEL, // the outline stays exactly the flat shape
    bevelSegments: 3,
    curveSegments: 56,
  });
  geometry.translate(-cx, -cy, -DEPTH / 2);
  geometry.scale(U, U, U);
  return geometry;
}

// The same piece as bare structure: only its edges.
function wireframe(shape: THREE.Shape, cx: number, cy: number): THREE.EdgesGeometry {
  const solid = extrude(shape, cx, cy, false);
  const edges = new THREE.EdgesGeometry(solid, 20);
  solid.dispose();
  return edges;
}

// Line drawings etched on the three layers of the Block: what each layer of the work is.
function etching(kind: 'screen' | 'table' | 'flow'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 560;
  const c = canvas.getContext('2d') as CanvasRenderingContext2D;
  c.strokeStyle = '#0b0b0c';
  c.fillStyle = '#0b0b0c';
  c.lineWidth = 7;
  c.lineJoin = 'miter';
  const box = (x: number, y: number, w: number, h: number, fill = false) => (fill ? c.fillRect(x, y, w, h) : c.strokeRect(x, y, w, h));
  const line = (x1: number, y1: number, x2: number, y2: number) => {
    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
    c.stroke();
  };
  box(40, 40, 432, 480);
  if (kind === 'screen') {
    // An application window: title bar, side menu, content.
    line(40, 104, 472, 104);
    [70, 100, 130].forEach((x) => box(x - 8, 64, 16, 16, true));
    line(150, 104, 150, 520);
    [150, 196, 242, 288].forEach((y) => box(64, y, 62, 14, true));
    box(180, 136, 262, 96);
    box(180, 262, 118, 110);
    box(324, 262, 118, 110);
    box(180, 402, 262, 20, true);
    box(180, 446, 170, 20, true);
  } else if (kind === 'table') {
    // A business system: rows and columns that agree.
    box(40, 40, 432, 76, true);
    [116, 197, 278, 359, 440].forEach((y) => line(40, y, 472, y));
    [148, 256, 364].forEach((x) => line(x, 116, x, 520));
    [
      [64, 148, 60],
      [172, 148, 44],
      [280, 229, 60],
      [388, 229, 52],
      [64, 310, 48],
      [280, 310, 36],
      [172, 391, 60],
      [388, 391, 44],
      [64, 472, 56],
      [280, 472, 60],
    ].forEach(([x, y, w]) => box(x, y, w, 16, true));
  } else {
    // Automation: work flowing from step to step, with one decision in the middle.
    const node = (x: number, y: number, fill = false) => box(x - 44, y - 30, 88, 60, fill);
    node(256, 110, true);
    node(130, 280);
    node(382, 280);
    node(256, 450, true);
    line(256, 140, 256, 196);
    line(130, 196, 382, 196);
    line(130, 196, 130, 250);
    line(382, 196, 382, 250);
    line(130, 310, 130, 368);
    line(382, 310, 382, 368);
    line(130, 368, 382, 368);
    line(256, 368, 256, 420);
    c.beginPath();
    c.moveTo(240, 400);
    c.lineTo(256, 420);
    c.lineTo(272, 400);
    c.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

// Shapes are drawn in mark units with the R centred on the origin (x - 46, 50 - y).
function blockShape(y0 = -50, y1 = 50): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-46, y0);
  s.lineTo(-16, y0);
  s.lineTo(-16, y1);
  s.lineTo(-46, y1);
  s.closePath();
  return s;
}

function arcShape(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-10, -2);
  s.lineTo(16, -2);
  s.absarc(16, 24, 26, -Math.PI / 2, Math.PI / 2, false);
  s.lineTo(-10, 50);
  s.closePath();
  return s;
}

function slantShape(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-10, -50);
  s.lineTo(46, -50);
  s.lineTo(14, -8);
  s.lineTo(-10, -8);
  s.closePath();
  return s;
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const mixVec = (a: Vec, b: Vec, t: number): Vec => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
const mixPiece = (a: PiecePose, b: PiecePose, t: number): PiecePose => ({
  p: mixVec(a.p, b.p, t),
  r: mixVec(a.r, b.r, t),
  s: mix(a.s, b.s, t),
});

function poseAt(progress: number): Omit<Pose, 'at'> {
  const p = clamp01(progress);
  let i = 0;
  while (i < POSES.length - 2 && p > POSES[i + 1].at) i += 1;
  const a = POSES[i];
  const b = POSES[i + 1];
  const t = ease(clamp01((p - a.at) / Math.max(1e-6, b.at - a.at)));
  return {
    cam: mixVec(a.cam, b.cam, t),
    look: mixVec(a.look, b.look, t),
    rigPos: mixVec(a.rigPos, b.rigPos, t),
    rigRot: mixVec(a.rigRot, b.rigRot, t),
    rigScale: mix(a.rigScale, b.rigScale, t),
    block: mixPiece(a.block, b.block, t),
    arc: mixPiece(a.arc, b.arc, t),
    slant: mixPiece(a.slant, b.slant, t),
    slabs: mix(a.slabs, b.slabs, t),
    rings: mix(a.rings, b.rings, t),
    render: mix(a.render, b.render, t),
    tee: mix(a.tee, b.tee, t),
    gloom: mix(a.gloom, b.gloom, t),
    warm: mix(a.warm, b.warm, t),
    drift: mix(a.drift, b.drift, t),
    free: mix(a.free, b.free, t),
  };
}

export type Anchor = { x: number; y: number; alpha: number };

export type Engine = {
  setProgress: (progress: number) => void;
  setIntro: (value: number) => void;
  setPointer: (x: number, y: number) => void;
  resize: () => void;
  frame: (seconds: number) => { slabs: Anchor[]; rings: Anchor[]; nodes: Anchor[]; warm: number };
  dispose: () => void;
};

export function createEngine(canvas: HTMLCanvasElement): Engine {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setClearColor(INK, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  // Neutral tone mapping keeps amber saturated in the highlights.
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.localClippingEnabled = true;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(INK, 31, 54);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.03).texture;
  scene.environment = environment;
  room.dispose();

  // Everything below this plane is rendered metal. Above it, only structure.
  const cut = new THREE.Plane(new THREE.Vector3(0, -1, 0), 1e4);

  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(-6, 9, 10);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xffffff, 0.8);
  rim.position.set(8, -3, 6);
  scene.add(rim);
  const coolKey = new THREE.Color(0xffffff);
  const warmKey = new THREE.Color(0xffe2b8);

  // Matte, machined metal: equipment, not jewellery.
  const amber = new THREE.MeshStandardMaterial({
    color: AMBER,
    metalness: 1,
    roughness: 0.44,
    envMapIntensity: 0.9,
    clippingPlanes: [cut],
  });
  const graphite = new THREE.MeshStandardMaterial({ color: GRAPHITE, metalness: 1, roughness: 0.5, envMapIntensity: 1.1 });
  const wire = new THREE.LineBasicMaterial({ color: 0xf5f3ee, transparent: true, opacity: 0, fog: false });
  const link = new THREE.LineBasicMaterial({ color: 0xffb000, transparent: true, opacity: 0, fog: false });

  const rig = new THREE.Group();
  scene.add(rig);

  // Each piece is a group at its home position, so it turns about its own centre.
  const groups = {} as Record<Name, THREE.Group>;
  for (const name of ['block', 'arc', 'slant'] as Name[]) {
    const group = new THREE.Group();
    groups[name] = group;
    rig.add(group);
  }

  const geometries: THREE.BufferGeometry[] = [];
  const keep = <T extends THREE.BufferGeometry>(g: T) => {
    geometries.push(g);
    return g;
  };

  // Block: one solid, and the same volume as three layers for the Technology station.
  const blockSolid = new THREE.Mesh(keep(extrude(blockShape(), HOME.block[0], HOME.block[1])), amber);
  groups.block.add(blockSolid);
  const third = 100 / 3;
  const slabs = [-1, 0, 1].map((i) => {
    const y0 = -50 + (i + 1) * third;
    const mesh = new THREE.Mesh(keep(extrude(blockShape(y0, y0 + third), HOME.block[0], y0 + third / 2)), amber);
    mesh.visible = false;
    groups.block.add(mesh);
    return mesh;
  });

  // Arc: the piece itself, and two rings behind it for the Growth station.
  const arcGeometry = keep(extrude(arcShape(), HOME.arc[0], HOME.arc[1]));
  groups.arc.add(new THREE.Mesh(arcGeometry, amber));
  const rings = [1, 2].map(() => {
    const mesh = new THREE.Mesh(arcGeometry, graphite);
    mesh.visible = false;
    groups.arc.add(mesh);
    return mesh;
  });

  groups.slant.add(new THREE.Mesh(keep(extrude(slantShape(), HOME.slant[0], HOME.slant[1])), amber));

  // The same three pieces as structure, and the tree that holds them: root, then one branch each.
  const wires = [
    new THREE.LineSegments(keep(wireframe(blockShape(), HOME.block[0], HOME.block[1])), wire),
    new THREE.LineSegments(keep(wireframe(arcShape(), HOME.arc[0], HOME.arc[1])), wire),
    new THREE.LineSegments(keep(wireframe(slantShape(), HOME.slant[0], HOME.slant[1])), wire),
  ];
  groups.block.add(wires[0]);
  groups.arc.add(wires[1]);
  groups.slant.add(wires[2]);
  const ROOT: Vec = [-8.4, 5.6, 0];
  const branchPositions = new Float32Array(3 * 3 * 2 * 2);
  const branchGeometry = keep(new THREE.BufferGeometry());
  branchGeometry.setAttribute('position', new THREE.BufferAttribute(branchPositions, 3));
  const branches = new THREE.LineSegments(branchGeometry, link);
  branches.frustumCulled = false;
  rig.add(branches);

  // The line that does the rendering.
  const scanMaterial = new THREE.MeshBasicMaterial({ color: 0xf5f3ee, transparent: true, opacity: 0, fog: false });
  const scan = new THREE.Mesh(keep(new THREE.BoxGeometry(30, 0.035, 0.035)), scanMaterial);
  scene.add(scan);

  // What each layer of the Block is, etched on its face.
  const etchings = (['screen', 'table', 'flow'] as const).map((kind) => etching(kind));
  const etchMaterials = etchings.map(
    (map) => new THREE.MeshBasicMaterial({ map, transparent: true, opacity: 0, depthWrite: false, fog: false }),
  );
  const faceGeometry = keep(new THREE.PlaneGeometry(2.5, 2.74));
  slabs.forEach((mesh, index) => {
    const face = new THREE.Mesh(faceGeometry, etchMaterials[index]);
    face.position.set(0, 0, (DEPTH / 2 + BEVEL) * U + 0.012);
    mesh.add(face);
  });

  // The T that lives in the gaps (guidelines, page 3): light, sitting just inside the metal.
  const teeMaterial = new THREE.MeshBasicMaterial({ color: 0xf5f3ee, transparent: true, opacity: 0, fog: false });
  const teeDepth = (DEPTH - 6) * U;
  const upright = new THREE.Mesh(keep(new THREE.BoxGeometry(5.2 * U, 100 * U, teeDepth)), teeMaterial);
  upright.position.set(-13 * U, 0, 0);
  const crossbar = new THREE.Mesh(keep(new THREE.BoxGeometry(24.4 * U, 5.2 * U, teeDepth)), teeMaterial);
  crossbar.position.set(2 * U, -5 * U, 0);
  const tee = new THREE.Group();
  tee.add(upright, crossbar);
  tee.visible = false;
  rig.add(tee);

  // Dust in the air. It gives the camera something to move through, so the dark is never flat.
  const DUST = 520;
  const dustPositions = new Float32Array(DUST * 3);
  let seed = 7;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (let i = 0; i < DUST; i += 1) {
    dustPositions[i * 3] = (random() - 0.5) * 70;
    dustPositions[i * 3 + 1] = (random() - 0.5) * 40;
    dustPositions[i * 3 + 2] = (random() - 0.5) * 64 - 6;
  }
  const dustGeometry = keep(new THREE.BufferGeometry());
  dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
  const dustMaterial = new THREE.PointsMaterial({
    color: 0xffd08a,
    size: 0.085,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  });
  const dust = new THREE.Points(dustGeometry, dustMaterial);
  dust.frustumCulled = false;
  scene.add(dust);

  const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 200);
  const target = new THREE.Vector3();
  const probe = new THREE.Vector3();

  let width = 1;
  let height = 1;
  let progress = 0;
  let intro = 1;
  let pointerX = 0;
  let pointerY = 0;
  let easedX = 0;
  let easedY = 0;

  function resize() {
    const parent = canvas.parentElement;
    width = parent?.clientWidth || window.innerWidth;
    height = parent?.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, width < 760 ? 1.75 : 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  function project(object: THREE.Object3D, local: Vec, alpha: number): Anchor {
    probe.set(local[0], local[1], local[2]);
    object.localToWorld(probe);
    probe.project(camera);
    return { x: (probe.x * 0.5 + 0.5) * width, y: (-probe.y * 0.5 + 0.5) * height, alpha };
  }

  function frame(seconds: number) {
    const state = poseAt(progress);
    const aspect = width / height;

    // On tall screens the R sits in the upper half, centred and smaller, and the words go below it.
    const wide = clamp01((aspect - 0.85) / 0.55);
    const follow = 1 - state.free;
    const fit = mix(1, mix(0.56, 1, wide), follow);
    const rigX = mix(state.rigPos[0], state.rigPos[0] * wide, follow);
    const rigY = state.rigPos[1] + (1 - wide) * 3.1 * follow;

    easedX += (pointerX - easedX) * 0.05;
    easedY += (pointerY - easedY) * 0.05;
    const lean = follow * 0.09;

    rig.position.set(rigX, rigY, state.rigPos[2]);
    rig.rotation.set(state.rigRot[0] + easedY * lean, state.rigRot[1] + easedX * lean * 1.6, state.rigRot[2]);
    rig.scale.setScalar(state.rigScale * fit);

    const spread = 1 + intro * 0.9;
    (['block', 'arc', 'slant'] as Name[]).forEach((name, index) => {
      const piece = state[name];
      const group = groups[name];
      const floatY = Math.sin(seconds * 0.6 + index * 2.1) * 0.22 * state.drift;
      const floatR = Math.sin(seconds * 0.45 + index * 1.7) * 0.1 * state.drift;
      group.position.set(
        HOME[name][0] * U + piece.p[0] * spread,
        HOME[name][1] * U + piece.p[1] * spread + floatY,
        piece.p[2] * spread,
      );
      group.rotation.set(piece.r[0] + floatR, piece.r[1] + floatR * 0.6 + intro * 0.5 * (index - 1), piece.r[2]);
      group.scale.setScalar(piece.s);
    });

    // Rendering: a line rises through the R. Below it, metal. Above it, the structure it came from.
    const rendered = state.render;
    const unseen = 1 - rendered;
    const reach0 = 7.4 * state.rigScale * fit;
    const level = rigY + mix(-reach0, reach0, rendered);
    cut.constant = rendered > 0.999 ? 1e4 : level;
    wire.opacity = Math.min(1, unseen * 1.6) * 0.9;
    link.opacity = Math.min(1, unseen * 1.6) * 0.8;
    wires.forEach((mesh) => {
      mesh.visible = unseen > 0.002;
    });
    branches.visible = unseen > 0.002;
    if (branches.visible) {
      // An elbow from the root to each piece: across, then down, like a tree drawn in a document.
      (['block', 'arc', 'slant'] as Name[]).forEach((name, index) => {
        const g = groups[name].position;
        const o = index * 12;
        branchPositions.set([ROOT[0], ROOT[1], ROOT[2], g.x, ROOT[1], g.z], o);
        branchPositions.set([g.x, ROOT[1], g.z, g.x, g.y, g.z], o + 6);
      });
      branchGeometry.attributes.position.needsUpdate = true;
    }
    scan.position.set(rigX, level, 3.2);
    scanMaterial.opacity = Math.sin(Math.PI * rendered) * 0.9;
    scan.visible = scanMaterial.opacity > 0.01;

    // Technology: the solid Block hands over to its three layers as they separate.
    const open = state.slabs;
    blockSolid.visible = open < 0.002;
    slabs.forEach((mesh, index) => {
      const i = index - 1;
      mesh.visible = open >= 0.002;
      mesh.position.set(i * 0.42 * open, i * (third * U + 0.95 * open), i * -0.3 * open);
      mesh.rotation.set(0, i * 0.3 * open, 0);
      etchMaterials[index].opacity = clamp01((open - 0.35) / 0.5) * 0.92;
    });

    // Growth: two rings grow out from behind the Arc.
    const reach = state.rings;
    rings.forEach((mesh, index) => {
      const k = index + 1;
      mesh.visible = reach >= 0.002;
      mesh.scale.setScalar(1 + k * 0.36 * reach);
      mesh.position.set(0, 0, -k * 1.5 * reach);
    });

    // Faces tilted up to the ceiling catch too much light and wash out. Hold them back.
    const tilt = clamp01(Math.abs(state.rigRot[0]) / (Math.PI / 2));
    amber.envMapIntensity = 0.9 * (1 - 0.5 * tilt);

    // The T shows only while the R is whole.
    tee.visible = state.tee > 0.002;
    teeMaterial.opacity = state.tee;

    dust.rotation.y = seconds * 0.012 + progress * 0.9;
    dust.position.y = Math.sin(seconds * 0.07) * 0.6;

    key.color.copy(coolKey).lerp(warmKey, state.warm);
    // A face leaning back catches the key light head on. Ease the light off while the R is tilted.
    key.intensity = (2.1 + state.warm * 0.5) * (1 - 0.85 * clamp01(tilt * 4));
    renderer.toneMappingExposure = (1 + state.warm * 0.12) * (1 - state.gloom * 0.5);
    // The room leans with the R while it rises, so its faces keep the same amber they have upright.
    scene.environmentRotation.set(state.rigRot[0] * follow + easedY * 0.1, 0.64 + Math.sin(progress * 9) * 0.12 + easedX * 0.12, 0);

    camera.position.set(state.cam[0], state.cam[1], state.cam[2]);
    target.set(state.look[0], state.look[1], state.look[2]);
    camera.lookAt(target);
    camera.updateMatrixWorld();
    rig.updateMatrixWorld(true);

    renderer.render(scene, camera);

    // Screen positions for the small labels that sit beside the layers and the rings.
    const slabAnchors = slabs.map((mesh) => project(mesh, [1.9, 0, 1.2], open));
    const ringAnchors = [
      project(groups.arc, [2.9, 1.2, 1.3], reach),
      project(rings[0], [2.3, 2.2, 0], reach),
      project(rings[1], [1.6, 2.6, 0], reach),
    ];
    const nodeAlpha = Math.min(1, unseen * 1.6);
    const nodeAnchors = [
      project(rig, ROOT, nodeAlpha),
      project(groups.block, [0, 0, 0], nodeAlpha),
      project(groups.arc, [0, 0, 0], nodeAlpha),
      project(groups.slant, [0, 0, 0], nodeAlpha),
    ];
    return { slabs: slabAnchors, rings: ringAnchors, nodes: nodeAnchors, warm: state.warm };
  }

  resize();
  renderer.compile(scene, camera);

  return {
    setProgress(value) {
      progress = value;
    },
    setIntro(value) {
      intro = value;
    },
    setPointer(x, y) {
      pointerX = x;
      pointerY = y;
    },
    resize,
    frame,
    dispose() {
      geometries.forEach((g) => g.dispose());
      amber.dispose();
      graphite.dispose();
      teeMaterial.dispose();
      dustMaterial.dispose();
      wire.dispose();
      link.dispose();
      scanMaterial.dispose();
      etchMaterials.forEach((m) => m.dispose());
      etchings.forEach((t) => t.dispose());
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
