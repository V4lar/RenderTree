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
const BEVEL = 1.2;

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

function extrude(shape: THREE.Shape, cx: number, cy: number): THREE.ExtrudeGeometry {
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: DEPTH,
    bevelEnabled: true,
    bevelThickness: BEVEL,
    bevelSize: BEVEL,
    bevelOffset: -BEVEL, // the outline stays exactly the flat shape
    bevelSegments: 4,
    curveSegments: 56,
  });
  geometry.translate(-cx, -cy, -DEPTH / 2);
  geometry.scale(U, U, U);
  return geometry;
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
  frame: (seconds: number) => { slabs: Anchor[]; rings: Anchor[]; warm: number };
  dispose: () => void;
};

export function createEngine(canvas: HTMLCanvasElement): Engine {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setClearColor(INK, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  // Neutral tone mapping keeps amber saturated in the highlights.
  renderer.toneMapping = THREE.NeutralToneMapping;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(INK, 31, 54);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.03).texture;
  scene.environment = environment;
  room.dispose();

  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(-6, 9, 10);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xffffff, 0.8);
  rim.position.set(8, -3, 6);
  scene.add(rim);
  const coolKey = new THREE.Color(0xffffff);
  const warmKey = new THREE.Color(0xffd08a);

  const amber = new THREE.MeshStandardMaterial({ color: AMBER, metalness: 1, roughness: 0.32, envMapIntensity: 0.98 });
  const graphite = new THREE.MeshStandardMaterial({ color: GRAPHITE, metalness: 1, roughness: 0.4, envMapIntensity: 1.1 });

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

    // Technology: the solid Block hands over to its three layers as they separate.
    const open = state.slabs;
    blockSolid.visible = open < 0.002;
    slabs.forEach((mesh, index) => {
      const i = index - 1;
      mesh.visible = open >= 0.002;
      mesh.position.set(i * 0.42 * open, i * (third * U + 0.95 * open), i * -0.3 * open);
      mesh.rotation.set(0, i * 0.34 * open, 0);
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
    amber.envMapIntensity = 0.98 * (1 - 0.5 * tilt);

    // The T shows only while the R is whole.
    tee.visible = state.tee > 0.002;
    teeMaterial.opacity = state.tee;

    dust.rotation.y = seconds * 0.012 + progress * 0.9;
    dust.position.y = Math.sin(seconds * 0.07) * 0.6;

    key.color.copy(coolKey).lerp(warmKey, state.warm);
    // A face leaning back catches the key light head on. Ease the light off while the R is tilted.
    key.intensity = (1.6 + state.warm * 0.7) * (1 - 0.85 * clamp01(tilt * 4));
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
    return { slabs: slabAnchors, rings: ringAnchors, warm: state.warm };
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
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
