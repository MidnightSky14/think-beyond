/**
 * Illusion Bowling
 * ---------------------------------------------------------------
 * Monument-Valley-artiges 3D-Rätsel mit Three.js.
 *
 * Aufbau der Datei:
 *   1. Konstanten & Palette
 *   2. Renderer, Szene, Kamera, Licht
 *   3. Geometrie-Bausteine (buildPart)
 *   4. Level laden (Geometrie, Rollbahnen, Pin, Kamera-Fit)
 *   5. Verbindungs-Erkennung im Bildschirmraum (Kern der Illusion)
 *   6. Kugel-Physik, Sturz, Sieg
 *   7. Partikel, Ton, UI
 *   8. Eingabe (Pointer/Touch) & Hauptschleife
 */

import * as THREE from "three";
import { LEVELS } from "./levels.js?v=neon11";

/* ---------------------------------------------------------- 1. Konstanten */

// Neon-Theme (wie "Think Beyond"): dunkler Grund, Cyan-Kanten, Glow.
const COLORS = {
  bg: 0x05070f,
  top: 0x9fe9ff, // helle, neonblaue Oberseiten
  topEmissive: 0x2fc8ff,
  side: 0x1b2740, // dunkle, tiefblaue Seiten
  sideEmissive: 0x0c2b48,
  bottom: 0x070d18,
  edge: 0x39dcff, // leuchtende Baustein-Kanten
  ball: 0xffffff,
  ballEmissive: 0xff2d5e, // Kugel als glühender Magenta-Punkt
  pin: 0xeaf9ff,
  pinEmissive: 0x6f5cff,
  stripe: 0xff2d5e,
  accent: 0x7ff0ff, // Icons, Verbindungs-Ring
  confetti: [0x39dcff, 0xff2d5e, 0x9b7bff],
};

const BALL_R = 0.42;
const GRAVITY = 9.0; // m/s^2 in Einheiten/Sekunde^2
const DRAG = 0.42; // Rollwiderstand pro Sekunde
const LAUNCH_SPEED = 6.2;
const LINK_TOLERANCE_PX = 26; // Toleranz für "Fugen liegen übereinander"
const CAM_DIR = new THREE.Vector3(1, 0.85, 1).normalize();
const UP = new THREE.Vector3(0, 1, 0);

/* ------------------------------------------- 2. Renderer, Szene, Kamera */

const canvas = document.getElementById("c");
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: "high-performance",
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;

const scene = new THREE.Scene();
scene.background = new THREE.Color(COLORS.bg);

// Sternenstaub im Hintergrund. Bei orthografischer Kamera zählt nur der
// Bildausschnitt, nicht der Abstand – die Sterne werden darum flächig im
// Kamera-Raster verteilt und hinter das Level gelegt.
{
  const N = 900;
  const pos = new Float32Array(N * 3);
  const right = new THREE.Vector3().crossVectors(UP, CAM_DIR).normalize();
  const up = new THREE.Vector3().crossVectors(CAM_DIR, right).normalize();
  const p = new THREE.Vector3();
  for (let i = 0; i < N; i++) {
    p.set(0, 0, 0)
      .addScaledVector(right, (Math.random() * 2 - 1) * 26)
      .addScaledVector(up, (Math.random() * 2 - 1) * 26)
      .addScaledVector(CAM_DIR, -(55 + Math.random() * 110));
    pos[i * 3] = p.x;
    pos[i * 3 + 1] = p.y;
    pos[i * 3 + 2] = p.z;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  scene.add(
    new THREE.Points(
      geo,
      new THREE.PointsMaterial({
        color: 0xa8dcff,
        size: 1.8,
        sizeAttenuation: false,
        transparent: true,
        opacity: 0.5,
        depthWrite: false,
      })
    )
  );
}

const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 400);
camera.position.copy(CAM_DIR).multiplyScalar(60);
camera.lookAt(0, 0, 0);

// Neon-Licht: kaltes Himmelslicht, harte Sonne, violettes Gegenlicht
const hemi = new THREE.HemisphereLight(0x8fd8ff, 0x060a16, 0.8);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xeaf7ff, 1.7);
sun.position.set(5, 12, 7);
scene.add(sun);
const fill = new THREE.DirectionalLight(0x7b4dff, 0.7);
fill.position.set(-6, 3, -5);
scene.add(fill);

// Die ganze Level-Geometrie hängt in dieser Gruppe und wird gedreht.
const world = new THREE.Group();
scene.add(world);

/* ------------------------------------------------- 3. Geometrie-Bausteine */

const MAT = {
  top: new THREE.MeshStandardMaterial({
    color: COLORS.top,
    emissive: COLORS.topEmissive,
    emissiveIntensity: 0.45,
    roughness: 0.45,
    metalness: 0.15,
  }),
  side: new THREE.MeshStandardMaterial({
    color: COLORS.side,
    emissive: COLORS.sideEmissive,
    emissiveIntensity: 0.6,
    roughness: 0.6,
    metalness: 0.2,
  }),
  bottom: new THREE.MeshStandardMaterial({ color: COLORS.bottom, roughness: 0.9 }),
  shell: new THREE.MeshStandardMaterial({
    color: COLORS.side,
    emissive: COLORS.sideEmissive,
    emissiveIntensity: 0.6,
    roughness: 0.6,
    metalness: 0.2,
    side: THREE.DoubleSide,
  }),
  accent: new THREE.MeshBasicMaterial({ color: COLORS.accent }),
};

// dünne Leuchtkanten – der eigentliche Neon-Look der Bausteine
const edgeMat = new THREE.LineBasicMaterial({
  color: COLORS.edge,
  transparent: true,
  opacity: 0.8,
});

/** Box mit heller Oberseite und dunkleren Seiten (flache Schattierung). */
function boxMaterials() {
  return [MAT.side, MAT.side, MAT.top, MAT.bottom, MAT.side, MAT.side];
}

/**
 * Kantenlinien an einen Baustein hängen. Der Winkel 30° blendet die
 * Facetten von Rinnen und Ringen aus, sodass nur echte Kanten leuchten.
 */
function withEdges(mesh, threshold = 30) {
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, threshold), edgeMat);
  mesh.add(edges);
  return mesh;
}

/** Quader. */
function makeBlock(at, size) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(size[0], size[1], size[2]), boxMaterials());
  mesh.position.set(at[0], at[1], at[2]);
  return mesh;
}

/**
 * Rampe: Quader, dessen Längsachse von `from` nach `to` zeigt.
 * from/to sind die Oberkanten der Rampe.
 */
function makeRamp(from, to, width, thickness = 0.55) {
  const a = new THREE.Vector3(...from);
  const b = new THREE.Vector3(...to);
  const dir = b.clone().sub(a);
  const len = dir.length();
  const xAxis = dir.clone().normalize();
  const zAxis = new THREE.Vector3().crossVectors(xAxis, UP).normalize();
  const yAxis = new THREE.Vector3().crossVectors(zAxis, xAxis).normalize();

  const geo = new THREE.BoxGeometry(len, thickness, width);
  const mesh = new THREE.Mesh(geo, boxMaterials());
  mesh.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xAxis, yAxis, zAxis));
  mesh.position
    .copy(a)
    .add(b)
    .multiplyScalar(0.5)
    .addScaledVector(yAxis, -thickness / 2);
  return mesh;
}

/**
 * Halbrinne (U-Profil): ein U-förmiger Streifen, entlang der Strecke extrudiert.
 * `from`/`to` sind die Punkte der Rinnen-Sohle.
 */
function makePipe(from, to, r, thickness = 0.2) {
  const a = new THREE.Vector3(...from);
  const b = new THREE.Vector3(...to);
  const dir = b.clone().sub(a);
  const len = dir.length();
  const axis = dir.clone().normalize();

  // lokale Achsen: upLocal zeigt senkrecht zur Rinne nach oben, lat quer
  const upLocal = UP.clone().addScaledVector(axis, -UP.dot(axis)).normalize();
  const lat = new THREE.Vector3().crossVectors(upLocal, axis).normalize();

  // Profil im Querschnitt: Außenbogen (untere Hälfte) + Innenbogen zurück
  // Der Bogen läuft etwas über die Waagerechte hinaus -> sichtbare Rinnen-Wände
  const shape = new THREE.Shape();
  const steps = 14;
  const ri = Math.max(0.05, r - thickness);
  const a0 = Math.PI - 0.42;
  const a1 = Math.PI * 2 + 0.42;
  for (let i = 0; i <= steps; i++) {
    const t = a0 + ((a1 - a0) * i) / steps;
    const x = Math.cos(t) * r;
    const y = Math.sin(t) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  for (let i = steps; i >= 0; i--) {
    const t = a0 + ((a1 - a0) * i) / steps;
    shape.lineTo(Math.cos(t) * ri, Math.sin(t) * ri);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: len,
    bevelEnabled: false,
    curveSegments: 6,
    steps: 1,
  });
  geo.translate(0, 0, -len / 2);

  const mesh = new THREE.Mesh(geo, MAT.side);
  mesh.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(lat, upLocal, axis));
  // Kreismittelpunkt des Profils liegt r über der Sohle
  mesh.position.copy(a).add(b).multiplyScalar(0.5).addScaledVector(upLocal, r);
  return mesh;
}

/** Quadratischer Block mit rundem Loch, flach liegend extrudiert. */
function makeRing(at, size, holeR) {
  const w = size[0];
  const d = size[2];
  const h = size[1];
  const shape = new THREE.Shape();
  shape.moveTo(-w / 2, -d / 2);
  shape.lineTo(w / 2, -d / 2);
  shape.lineTo(w / 2, d / 2);
  shape.lineTo(-w / 2, d / 2);
  shape.closePath();
  const hole = new THREE.Path();
  hole.absarc(0, 0, holeR, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: h,
    bevelEnabled: false,
    curveSegments: 20,
    steps: 1,
  });
  geo.rotateX(-Math.PI / 2); // Extrusion nach oben (+Y)
  geo.translate(0, -h / 2, 0);
  const mesh = new THREE.Mesh(geo, MAT.side);
  mesh.position.set(at[0], at[1], at[2]);
  return mesh;
}

/** Gekrümmter Arm (Viertelkreis) als Haken. */
function makeHook(at, r) {
  const geo = new THREE.TorusGeometry(r, 0.09, 8, 20, Math.PI / 2);
  const mesh = new THREE.Mesh(geo, MAT.side);
  mesh.position.set(at[0], at[1], at[2]);
  mesh.rotation.set(0, 0, Math.PI * 0.5);
  return mesh;
}

/** Stehender Bogen (Tor), durch das die Kugel rollt. */
function makeArch(at, r) {
  const mesh = new THREE.Mesh(new THREE.TorusGeometry(r, 0.085, 8, 28), MAT.side);
  mesh.position.set(at[0], at[1], at[2]);
  mesh.rotation.y = Math.PI / 2; // Lochachse zeigt in Rollrichtung (x)
  return mesh;
}

function buildPart(part) {
  let mesh = null;
  switch (part.type) {
    case "block":
    case "pillar":
      mesh = makeBlock(part.at, part.size);
      break;
    case "ramp":
      mesh = makeRamp(part.from, part.to, part.width);
      break;
    case "pipe":
      mesh = makePipe(part.from, part.to, part.r);
      break;
    case "ring":
      mesh = makeRing(part.at, part.size, part.hole);
      break;
    case "hook":
      mesh = makeHook(part.at, part.r);
      break;
    case "arch":
      mesh = makeArch(part.at, part.r);
      break;
    default:
      console.warn("Unbekannter Baustein:", part.type);
      return null;
  }
  return withEdges(mesh);
}

/** Ungefähre Eckpunkte eines Bausteins (für den Kamera-Fit). */
function partPoints(part) {
  const pts = [];
  const push = (v) => pts.push(new THREE.Vector3(v[0], v[1], v[2]));
  if (part.at && part.size) {
    const [x, y, z] = part.at;
    const [w, h, d] = part.size;
    for (const sx of [-1, 1])
      for (const sy of [-1, 1]) for (const sz of [-1, 1]) push([x + (sx * w) / 2, y + (sy * h) / 2, z + (sz * d) / 2]);
  }
  if (part.from) {
    push(part.from);
    push(part.to);
    const w = part.width || part.r * 2 || 1;
    push([part.from[0], part.from[1] + 0.6, part.from[2] + w / 2]);
    push([part.to[0], part.to[1] + 0.6, part.to[2] - w / 2]);
  }
  if (part.type === "hook") {
    push(part.at);
    push([part.at[0] + part.r, part.at[1] + part.r, part.at[2]]);
  }
  if (part.type === "arch") {
    push([part.at[0], part.at[1] + part.r, part.at[2]]);
    push([part.at[0], part.at[1] - part.r, part.at[2]]);
    push([part.at[0], part.at[1], part.at[2] + part.r]);
  }
  return pts;
}

/* -------------------------------------------------------- 4. Level laden */

const ball = new THREE.Mesh(
  new THREE.SphereGeometry(BALL_R, 32, 24),
  new THREE.MeshStandardMaterial({
    color: COLORS.ball,
    emissive: COLORS.ballEmissive,
    emissiveIntensity: 1.05,
    roughness: 0.22,
    metalness: 0.35,
  })
);
world.add(ball);

// Neon-Aura: die Kugel leuchtet ihre Umgebung an
const ballLight = new THREE.PointLight(COLORS.ballEmissive, 4.2, 8, 2);
ball.add(ballLight);

// kleiner Glanzpunkt, damit die Kugel "glossy" wirkt
const ballGloss = new THREE.Mesh(
  new THREE.SphereGeometry(BALL_R * 0.26, 12, 10),
  new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 })
);
ballGloss.position.set(-0.16, 0.22, 0.24);
ball.add(ballGloss);

// Warte-Ring um die Kugel: zeigt, dass sie auf den nächsten Tipp wartet
const holdRing = new THREE.Mesh(
  new THREE.TorusGeometry(0.68, 0.03, 8, 40),
  new THREE.MeshBasicMaterial({ color: COLORS.accent, transparent: true, opacity: 0.9 })
);
holdRing.visible = false;
world.add(holdRing);

const pinGroup = new THREE.Group();
world.add(pinGroup);

const handleIcon = new THREE.Mesh(
  new THREE.TorusGeometry(0.34, 0.032, 6, 26),
  new THREE.MeshBasicMaterial({ color: COLORS.accent })
);
handleIcon.rotation.x = Math.PI / 2.4;
world.add(handleIcon);

const confetti = new THREE.Group();
scene.add(confetti);
const confettiBits = [];

const state = {
  index: 0,
  mode: "aim", // aim | rolling | falling | won | lost
  track: 0,
  u: 0,
  v: 0,
  len: 1,
  still: 0,
  fallV: new THREE.Vector3(),
  pinTilt: 0,
  pinAxis: new THREE.Vector3(0, 0, 1),
  winTimer: 0,
  seam: null, // weicher Übergang zwischen zwei Fugen
  holdV: 0, // Geschwindigkeit, mit der die Kugel angehalten wurde
  appear: 0, // Einblend-Fortschritt der Kugel beim Levelstart
};

let level = null;

/** Baut den Pin (weiß mit zwei roten Streifen). */
function buildPin() {
  pinGroup.clear();
  const profile = [
    [0.0, 0.0],
    [0.3, 0.02],
    [0.34, 0.18],
    [0.3, 0.5],
    [0.21, 0.9],
    [0.14, 1.2],
    [0.125, 1.5],
    [0.155, 1.72],
    [0.14, 1.86],
    [0.0, 1.9],
  ].map(([x, y]) => new THREE.Vector2(x, y));

  const body = new THREE.Mesh(
    new THREE.LatheGeometry(profile, 24),
    new THREE.MeshStandardMaterial({
      color: COLORS.pin,
      emissive: COLORS.pinEmissive,
      emissiveIntensity: 0.35,
      roughness: 0.45,
      metalness: 0.0,
    })
  );
  pinGroup.add(body);

  // violettes Licht am Pin – markiert das Ziel auch im Dunkeln
  const glow = new THREE.PointLight(COLORS.pinEmissive, 3.4, 9, 2);
  glow.position.y = 1.1;
  pinGroup.add(glow);

  const stripeMat = new THREE.MeshStandardMaterial({
    color: COLORS.stripe,
    emissive: COLORS.stripe,
    emissiveIntensity: 0.75,
    roughness: 0.4,
  });
  for (const [y, r] of [
    [1.56, 0.133],
    [1.7, 0.148],
  ]) {
    const stripe = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.075, 24, 1, true), stripeMat);
    stripe.position.y = y;
    pinGroup.add(stripe);
  }
}

/** Fugen-Versätze als Vektoren (Ende der einen Bahn -> Anfang der nächsten). */
function linkVectors(lv, links) {
  return links.map(([a, b]) => {
    const from = new THREE.Vector3(...lv.tracks[a].points.at(-1));
    const to = new THREE.Vector3(...lv.tracks[b].points[0]);
    return to.clone().sub(from);
  });
}

/** Drehwinkel suchen, bei dem alle übergebenen Fugen im Bild deckungsgleich sind. */
function solveAngle(pairs) {
  const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0);
  const up = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1);
  if (!pairs.length) return 0;

  const cost = (theta) => {
    const c = Math.cos(theta);
    const s = Math.sin(theta);
    let sum = 0;
    for (const d of pairs) {
      const x = d.x * c + d.z * s;
      const z = -d.x * s + d.z * c;
      const r = right.x * x + right.y * d.y + right.z * z;
      const u = up.x * x + up.y * d.y + up.z * z;
      sum += r * r + u * u;
    }
    return sum;
  };

  let best = 0;
  let bestCost = Infinity;
  for (let i = 0; i < 2000; i++) {
    const theta = (i / 2000) * Math.PI * 2;
    const c = cost(theta);
    if (c < bestCost) {
      bestCost = c;
      best = theta;
    }
  }
  // fein nachziehen
  for (let i = -40; i <= 40; i++) {
    const theta = best + i * 0.001;
    const c = cost(theta);
    if (c < bestCost) {
      bestCost = c;
      best = theta;
    }
  }
  return Math.atan2(Math.sin(best), Math.cos(best));
}

/**
 * Lösungs-Drehungen eines Levels.
 *
 * Mehrphasige Level (Kugel anhalten, weiterdrehen, weiterrollen) haben für
 * jede Gruppe von Fugen eine eigene Lösung: `phases[i]` sagt, zu welcher
 * Phase die i-te Fuge gehört. Normale Level haben genau eine Lösung.
 */
function computeSolutions(lv) {
  if (!lv.phases) return [solveAngle(linkVectors(lv, lv.links))];
  const last = Math.max(...lv.phases);
  const out = [];
  for (let p = 0; p <= last; p++) {
    const links = lv.links.filter((_, i) => lv.phases[i] === p);
    out.push(links.length ? solveAngle(linkVectors(lv, links)) : out[out.length - 1] || 0);
  }
  return out;
}

/**
 * Kamera so einstellen, dass das Level in JEDER Drehung ins Bild passt.
 * (Die Lösungsperspektive schiebt die Teile in die Tiefe – dort wäre das
 * Level auf dem Schirm plötzlich sehr klein, deshalb wird über viele
 * Drehwinkel gemessen und das Maximum genommen.)
 */
function fitCamera(lv) {
  const local = [];
  for (const p of lv.parts) local.push(...partPoints(p));
  for (const t of lv.tracks) for (const p of t.points) local.push(new THREE.Vector3(...p));
  local.push(new THREE.Vector3(...lv.pin.at));

  // Blickrichtung der Kamera ist fest: erst ausrichten, dann messen.
  camera.position.copy(CAM_DIR).multiplyScalar(60);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();
  const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0);
  const up = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1);

  let rMin = Infinity;
  let rMax = -Infinity;
  let uMin = Infinity;
  let uMax = -Infinity;
  const m = new THREE.Matrix4();
  const p = new THREE.Vector3();
  for (let i = 0; i < 24; i++) {
    m.makeRotationY((i / 24) * Math.PI * 2);
    for (const base of local) {
      p.copy(base).applyMatrix4(m);
      const r = p.dot(right);
      const u = p.dot(up);
      rMin = Math.min(rMin, r);
      rMax = Math.max(rMax, r);
      uMin = Math.min(uMin, u);
      uMax = Math.max(uMax, u);
    }
  }

  // Mitte der gedrehten Hülle: das Level wird auch seitlich zentriert
  const center = new THREE.Vector3()
    .addScaledVector(right, (rMin + rMax) / 2)
    .addScaledVector(up, (uMin + uMax) / 2);

  const aspect = Math.max(0.3, window.innerWidth / window.innerHeight);
  const needW = (rMax - rMin) * 0.94;
  const needH = (uMax - uMin) * 1.02;
  const size = Math.max(needH, needW / aspect, 7);

  camera.position.copy(center).addScaledVector(CAM_DIR, 60);
  camera.lookAt(center);
  camera.left = (-size * aspect) / 2;
  camera.right = (size * aspect) / 2;
  camera.top = size / 2;
  camera.bottom = -size / 2;
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
}

function loadLevel(index) {
  state.index = ((index % LEVELS.length) + LEVELS.length) % LEVELS.length;
  const lv = LEVELS[state.index];
  level = lv;

  // Welt leeren (Kugel, Pin, Icons bleiben erhalten)
  for (const child of [...world.children]) {
    if (child === ball || child === pinGroup || child === handleIcon || child === holdRing)
      continue;
    world.remove(child);
    child.geometry?.dispose?.();
  }

  for (const part of lv.parts) {
    const mesh = buildPart(part);
    if (mesh) world.add(mesh);
  }

  lv.curves = lv.tracks.map(
    (t) => new THREE.CatmullRomCurve3(t.points.map((p) => new THREE.Vector3(...p)), false, "centripetal", 0.2)
  );
  lv.curveLens = lv.curves.map((c) => Math.max(0.001, c.getLength()));

  buildPin();
  pinGroup.position.set(lv.pin.at[0], lv.pin.at[1], lv.pin.at[2]);
  pinGroup.rotation.set(0, 0, 0);
  state.pinTilt = 0;
  state.winTimer = 0;

  lv.solutions = computeSolutions(lv);
  lv.solution = lv.solutions[0];
  resetBall();

  world.rotation.y = lv.solution + (lv.startOffset ?? 0.6);
  fitCamera(lv);

  // UI
  document.getElementById("lvlNum").textContent = `Level ${state.index + 1} / ${LEVELS.length}`;
  document.getElementById("lvlName").textContent = lv.name;
  document.getElementById("overlay").classList.add("hidden");
  showTip(lv.tip || "Ziehen dreht die Struktur · Kugel antippen lässt sie rollen");
  state.mode = "aim";
}

function resetBall() {
  state.track = 0;
  state.u = 0;
  state.v = 0;
  state.still = 0;
  state.len = level.curveLens[0];
  state.mode = "aim";
  state.seam = null;
  state.holdV = 0;
  state.appear = 0;
  holdRing.visible = false;
  const p = level.curves[0].getPointAt(0);
  ball.position.copy(p);
  ball.quaternion.identity();
  ball.visible = true;
  document.getElementById("overlay").classList.add("hidden");
}

/* ------------------------------- 5. Verbindungen im Bildschirmraum prüfen */

const _p = new THREE.Vector3();

function screenOf(localPoint) {
  _p.copy(localPoint).applyMatrix4(world.matrixWorld).project(camera);
  return {
    x: (_p.x * 0.5 + 0.5) * renderer.domElement.clientWidth,
    y: (1 - (_p.y * 0.5 + 0.5)) * renderer.domElement.clientHeight,
  };
}

function trackEnd(t) {
  return new THREE.Vector3(...level.tracks[t].points.at(-1));
}
function trackStart(t) {
  return new THREE.Vector3(...level.tracks[t].points[0]);
}

/** Ist die Fuge von Track `from` gerade "verbunden"? */
function linkTarget(from) {
  world.updateMatrixWorld();
  for (const [a, b] of level.links) {
    if (a !== from) continue;
    const p1 = screenOf(trackEnd(a));
    const p2 = screenOf(trackStart(b));
    const d = Math.hypot(p1.x - p2.x, p1.y - p2.y);
    if (d < LINK_TOLERANCE_PX) return b;
  }
  return -1;
}

/* --------------------------------------------------- 6. Kugel & Physik */

const _tan = new THREE.Vector3();
const _axis = new THREE.Vector3();
const _tanS = new THREE.Vector3();
const _axisS = new THREE.Vector3();

function stepBall(dt) {
  if (state.seam) {
    stepSeam(dt);
    return;
  }

  const curve = level.curves[state.track];
  const len = level.curveLens[state.track];
  state.len = len;

  curve.getTangentAt(state.u, _tan).normalize();

  // Schwerkraft zerlegt in Bahnrichtung; dazu Rollwiderstand
  state.v += -_tan.y * GRAVITY * dt;
  state.v = Math.max(0, state.v * Math.exp(-DRAG * dt));

  const ds = state.v * dt;
  const du = ds / len;

  if (state.u + du >= 1) {
    state.u = 1;
    syncBall();
    handleTrackExit();
    return;
  }

  state.u = Math.min(1, state.u + du);
  syncBall();

  // Kugel dreht sich mit der Strecke
  _axis.crossVectors(UP, _tan).normalize();
  if (_axis.lengthSq() > 0.5) {
    ball.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(_axis, ds / BALL_R));
  }

  // Steht die Kugel? (flach und langsam)
  if (state.v < 0.35 && Math.abs(_tan.y) < 0.08) {
    state.still += dt;
    if (state.still > 0.9) lose("Die Kugel bleibt liegen – dreh sie in die richtige Bahn.");
  } else {
    state.still = 0;
  }

  checkHit();
}

function syncBall() {
  ball.position.copy(level.curves[state.track].getPointAt(state.u));
}

/** Fugen-Ende erreicht: weich auf den nächsten Track oder abstürzen. */
function handleTrackExit() {
  const next = linkTarget(state.track);
  if (next >= 0) {
    beginSeam(next);
    return;
  }
  startFall();
}

/**
 * Nahtloser Fugen-Übergang.
 *
 * Die beiden Bahnen treffen sich im Bild an derselben Stelle, liegen im Raum
 * aber um die Fugenbreite auseinander (parallel zur Kamera, also scheinbar
 * deckungsgleich). Statt die Kugel dorthin zu springen, läuft sie die Lücke
 * als weiche Kubik-Kurve ab, deren Anfangs- und Endrichtung die Tangenten der
 * beiden Bahnen sind. Dadurch gibt es weder Positionssprung noch Knick in der
 * Rollrichtung – der Übergang wirkt wie eine einzige durchgehende Rinne.
 */
function beginSeam(next) {
  const from = trackEnd(state.track).clone();
  const to = trackStart(next).clone();
  const gap = from.distanceTo(to);
  const tanOut = level.curves[state.track].getTangentAt(1).normalize();
  const tanIn = level.curves[next].getTangentAt(0).normalize();

  state.track = next;
  state.u = 0;

  if (gap < 0.02) {
    state.seam = null;
    syncBall();
    return;
  }

  const k = gap / 3;
  const curve = new THREE.CubicBezierCurve3(
    from,
    from.clone().addScaledVector(tanOut, k),
    to.clone().addScaledVector(tanIn, -k),
    to
  );
  state.seam = {
    curve,
    len: Math.max(0.05, curve.getLength()),
    u: 0,
    speed: Math.max(1.4, state.v),
  };
}

function stepSeam(dt) {
  const s = state.seam;
  const ds = s.speed * dt;
  s.u = Math.min(1, s.u + ds / s.len);

  s.curve.getTangentAt(s.u, _tanS).normalize();
  ball.position.copy(s.curve.getPointAt(s.u));

  // Kugel dreht sich passend zur Kurvenrichtung weiter
  _axisS.crossVectors(UP, _tanS).normalize();
  if (_axisS.lengthSq() > 0.5) {
    ball.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(_axisS, ds / BALL_R));
  }

  checkHit();

  if (s.u >= 1) {
    state.seam = null;
    state.v = s.speed;
    state.u = 0;
    syncBall();
  }
}

function startFall() {
  state.mode = "falling";
  const curve = level.curves[state.track];
  curve.getTangentAt(1, _tan).normalize();
  state.fallV.copy(_tan).multiplyScalar(Math.max(1.2, state.v)).add(new THREE.Vector3(0, -1.5, 0));
  Sfx.roll(0);
}

function stepFall(dt) {
  state.fallV.y -= GRAVITY * 1.6 * dt;
  ball.position.addScaledVector(state.fallV, dt);
  if (ball.position.y < level.pin.at[1] - 12) {
    lose("Die Kugel ist ins Leere gerollt.");
  }
}

function checkHit() {
  // Treffer nur auf Höhe der Kugelbahn: der Pin ist fast zwei Einheiten hoch,
  // eine reine Kugel-Distanz würde auch Bahnen treffen, die darüber verlaufen.
  const dx = ball.position.x - level.pin.at[0];
  const dz = ball.position.z - level.pin.at[2];
  const dy = ball.position.y - (level.pin.at[1] + BALL_R);
  if (Math.hypot(dx, dz) < 0.55 && Math.abs(dy) < 0.55) {
    win();
  }
}

/* -------------------------------------------------------- Sieg & Niederlage */

function win() {
  if (state.mode === "won") return;
  state.mode = "won";
  state.winTimer = 0;

  // Kipprichtung: weg von der Kugel
  const dir = ball.position.clone().sub(pinGroup.position).setY(0);
  if (dir.lengthSq() < 0.0001) dir.set(1, 0, 0);
  dir.normalize();
  state.pinAxis.crossVectors(UP, dir).normalize();
  state.pinDir = dir;

  spawnConfetti(pinGroup.position.clone().add(new THREE.Vector3(0, 1.5, 0)));
  Sfx.hit();
  Sfx.success();
  showTip("");
}

function updatePin(dt) {
  if (state.mode === "won" && state.pinTilt < 1.42) {
    state.pinTilt = Math.min(1.42, state.pinTilt + dt * 4.2);
    pinGroup.quaternion.setFromAxisAngle(state.pinAxis, state.pinTilt);
  }
  if (state.mode === "won") {
    state.winTimer += dt;
    if (state.winTimer > 0.85 && !overlayShown) showWinOverlay();
  }
}

function lose(reason) {
  if (state.mode === "lost" || state.mode === "won") return;
  state.mode = "lost";
  Sfx.roll(0);
  showLoseOverlay(reason);
}

/* ---------------------------------------------------------- 7. Partikel */

function spawnConfetti(at) {
  for (let i = 0; i < 70; i++) {
    let mesh = confettiBits[i];
    if (!mesh) {
      mesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.14, 0.03),
        new THREE.MeshBasicMaterial({ color: COLORS.confetti[i % COLORS.confetti.length] })
      );
      confettiBits[i] = mesh;
      confetti.add(mesh);
    }
    mesh.visible = true;
    mesh.position.copy(at);
    mesh.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
    mesh.userData.v = new THREE.Vector3(
      (Math.random() - 0.5) * 6,
      2 + Math.random() * 5,
      (Math.random() - 0.5) * 6
    );
    mesh.userData.life = 1.4 + Math.random() * 0.7;
    mesh.userData.spin = new THREE.Vector3(Math.random() * 8, Math.random() * 8, Math.random() * 8);
  }
}

function updateConfetti(dt) {
  for (const mesh of confettiBits) {
    if (!mesh.visible) continue;
    mesh.userData.life -= dt;
    if (mesh.userData.life <= 0) {
      mesh.visible = false;
      continue;
    }
    mesh.userData.v.y -= 9 * dt;
    mesh.position.addScaledVector(mesh.userData.v, dt);
    mesh.rotation.x += mesh.userData.spin.x * dt;
    mesh.rotation.y += mesh.userData.spin.y * dt;
  }
}

/* ----------------------------------------------------------- 8. Töne */

const Sfx = {
  ctx: null,
  master: null,
  rollGain: null,
  muted: false,

  init() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.7;
    this.master.connect(this.ctx.destination);

    // Rollgeräusch: gefiltertes Rauschen in Schleife
    const len = this.ctx.sampleRate * 0.5;
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * 0.5;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const band = this.ctx.createBiquadFilter();
    band.type = "bandpass";
    band.frequency.value = 380;
    band.Q.value = 2.2;
    this.rollGain = this.ctx.createGain();
    this.rollGain.gain.value = 0;
    src.connect(band).connect(this.rollGain).connect(this.master);
    src.start();
  },

  roll(speed) {
    if (!this.ctx || !this.rollGain) return;
    const g = this.muted ? 0 : Math.min(0.16, speed * 0.022);
    this.rollGain.gain.setTargetAtTime(g, this.ctx.currentTime, 0.08);
  },

  tone(freq, dur, gain = 0.16, type = "sine", delay = 0) {
    if (!this.ctx || this.muted) return;
    const t0 = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(gain, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g).connect(this.master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  },

  hit() {
    this.tone(120, 0.28, 0.22, "triangle");
    this.tone(80, 0.35, 0.16, "sine", 0.02);
  },

  success() {
    [523.25, 659.25, 783.99].forEach((f, i) => this.tone(f, 0.42, 0.12, "sine", 0.14 * i + 0.1));
  },

  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.setTargetAtTime(m ? 0 : 0.7, this.ctx.currentTime, 0.05);
  },
};

/* --------------------------------------------------------------- 9. UI */

const tipEl = document.getElementById("tip");
const overlay = document.getElementById("overlay");
const ovTitle = document.getElementById("ovTitle");
const ovText = document.getElementById("ovText");
const ovBtn = document.getElementById("ovBtn");
const muteBtn = document.getElementById("muteBtn");
let tipTimer = 0;
let overlayShown = false;
let hintUntil = 0;

function showTip(text, seconds = 0) {
  tipEl.textContent = text;
  tipEl.classList.remove("gone", "strong");
  tipTimer = seconds;
}

function showWinOverlay() {
  overlayShown = true;
  const last = state.index === LEVELS.length - 1;
  ovTitle.textContent = last ? "Alle Level geschafft" : "Level geschafft";
  ovText.textContent = last
    ? `Alle ${LEVELS.length} Illusionen sind besiegt. Nochmal von vorn?`
    : "Der Pin ist gefallen. Bereit für die nächste Illusion?";
  ovBtn.textContent = last ? "Von vorn" : "Weiter";
  overlay.classList.remove("hidden");
}

function showLoseOverlay(reason) {
  overlayShown = true;
  ovTitle.textContent = "Noch nicht ganz";
  ovText.textContent = reason;
  ovBtn.textContent = "Nochmal";
  overlay.classList.remove("hidden");
}

ovBtn.addEventListener("click", () => {
  overlayShown = false;
  if (state.mode === "won") {
    loadLevel(state.index + 1 >= LEVELS.length ? 0 : state.index + 1);
  } else {
    loadLevel(state.index);
  }
});

document.getElementById("retryBtn").addEventListener("click", () => {
  overlayShown = false;
  resetBall();
  showTip(level.tip || "Ziehen dreht die Struktur · Kugel antippen lässt sie rollen");
});

document.getElementById("hintBtn").addEventListener("click", () => {
  showTip(level.hint, 4.5);
  tipEl.classList.add("strong");
  hintUntil = performance.now() + 4500;
});

muteBtn.addEventListener("click", () => {
  Sfx.init();
  Sfx.setMuted(!Sfx.muted);
  muteBtn.textContent = Sfx.muted ? "Ton aus" : "Ton an";
  muteBtn.setAttribute("aria-pressed", String(Sfx.muted));
});

/* ------------------------------- Menü (ehemalige Think-Beyond-Startseite) */

const menuEl = document.getElementById("menu");
const menuLevels = document.getElementById("menuLevels");
const levelRow = document.getElementById("levelRow");
const menuSelect = document.getElementById("menuSelect");
const startBtn = document.getElementById("startBtn");
const levelsBtn = document.getElementById("levelsBtn");
const backBtn = document.getElementById("backBtn");
const menuBtn = document.getElementById("menuBtn");

let selectedLevel = 0;

/** Level-Chips wie im alten Menü: Nummer + Name, aktuelles Level markiert. */
function renderLevelChips(center = false) {
  levelRow.innerHTML = "";
  LEVELS.forEach((lv, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (i === selectedLevel ? " active" : "");
    b.textContent = `${i + 1}. ${lv.name}`;
    b.addEventListener("click", () => {
      selectedLevel = i;
      renderLevelChips();
      updateMenuSelect();
    });
    levelRow.append(b);
  });

  // Bei vielen Leveln liegt die aktuelle Auswahl sonst außerhalb des Sichtfelds
  if (center) {
    const active = levelRow.querySelector(".chip.active");
    if (active) {
      levelRow.scrollTop = Math.max(
        0,
        active.offsetTop - levelRow.clientHeight / 2 + active.offsetHeight / 2
      );
    }
  }
}

function updateMenuSelect() {
  menuSelect.textContent = `Level ${selectedLevel + 1} · ${LEVELS[selectedLevel].name}`;
}

/** Startmenü: Titel, Intro, Level-Button, Starten. */
function openMenu() {
  selectedLevel = state.index;
  menuLevels.classList.add("hidden");
  levelsBtn.classList.remove("hidden");
  backBtn.classList.add("hidden");
  menuSelect.classList.remove("hidden");
  renderLevelChips(true);
  updateMenuSelect();
  menuEl.classList.remove("hidden");
}

/** Level-Ansicht: nur die Level-Auswahl, Starten und Zurück. */
function openLevels() {
  menuLevels.classList.remove("hidden");
  levelsBtn.classList.add("hidden");
  backBtn.classList.remove("hidden");
  menuSelect.classList.add("hidden");
  renderLevelChips(true);
  menuEl.classList.remove("hidden");
}

function startSelected() {
  overlayShown = false;
  overlay.classList.add("hidden");
  menuEl.classList.add("hidden");
  loadLevel(selectedLevel);
}

startBtn.addEventListener("click", startSelected);
levelsBtn.addEventListener("click", openLevels);
backBtn.addEventListener("click", openMenu);
menuBtn.addEventListener("click", () => {
  Sfx.init();
  openMenu();
});

// Escape öffnet und schließt das Menü (wie auf der alten Startseite)
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (menuEl.classList.contains("hidden")) openMenu();
  else menuEl.classList.add("hidden");
});

/* --------------------------------------------- 10. Eingabe & Drehung */

let dragging = false;
let dragId = null;
let lastX = 0;
let rotTarget = null;
let tapMode = "aim";
let tapX = 0;
let tapY = 0;
let tapTime = 0;
let moved = false;
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

function pointerMaybeBall(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  return raycaster.intersectObject(ball, false).length > 0;
}

canvas.addEventListener("pointerdown", (e) => {
  Sfx.init();
  tapMode = state.mode;
  tapX = e.clientX;
  tapY = e.clientY;
  tapTime = performance.now();
  moved = false;
  if (state.mode === "aim" && pointerMaybeBall(e.clientX, e.clientY)) {
    launch();
    return;
  }
  dragging = true;
  dragId = e.pointerId;
  lastX = e.clientX;
  rotTarget = null;
  canvas.setPointerCapture(e.pointerId);
});

canvas.addEventListener("pointermove", (e) => {
  if (!dragging || e.pointerId !== dragId) return;
  if (!moved && Math.hypot(e.clientX - tapX, e.clientY - tapY) > 9) moved = true;
  const dx = e.clientX - lastX;
  lastX = e.clientX;
  if (moved) world.rotation.y += dx * 0.011;
});

canvas.addEventListener("pointerup", endDrag);
canvas.addEventListener("pointercancel", endDrag);

function endDrag(e) {
  if (!dragging || (e && e.pointerId !== dragId)) return;
  dragging = false;
  dragId = null;
  snapRotation();
  // Kurzer Tipp ohne Ziehen: in Stopp-Leveln startet bzw. stoppt er die Kugel
  if (moved || performance.now() - tapTime > 550) return;
  if (tapMode === "aim") {
    if (level.tapToStop) launch();
  } else if (level.tapToStop) {
    toggleHold();
  }
}

/** In der Nähe einer Lösung drehen – weich einrasten. */
function snapRotation() {
  const targets = [];
  for (const sol of level.solutions || [level.solution]) {
    targets.push(sol, sol + Math.PI, sol - Math.PI);
  }
  let best = null;
  let bestD = Infinity;
  for (const t of targets) {
    let d = Math.abs(world.rotation.y - t);
    d = Math.min(d, Math.abs(d - Math.PI * 2), Math.abs(d + Math.PI * 2));
    if (d < 0.2 && d < bestD) {
      bestD = d;
      best = t;
    }
  }
  if (best !== null) rotTarget = best;
}

function launch() {
  if (state.mode !== "aim") return;
  state.mode = "rolling";
  state.v = level.launchSpeed ?? LAUNCH_SPEED;
  state.still = 0;
  Sfx.roll(state.v);
  showTip("");
}

/** Kugel anhalten – nur in Leveln mit tapToStop. */
function holdBall() {
  if (state.mode !== "rolling") return;
  state.holdV = state.seam ? state.seam.speed : state.v;
  state.mode = "held";
  Sfx.roll(0);
  showTip("Gestoppt – dreh die Struktur, dann tippen zum Weiterrollen");
}

/** Nach dem Drehen weiterrollen lassen. */
function resumeBall() {
  if (state.mode !== "held") return;
  state.mode = "rolling";
  state.still = 0;
  const v = Math.max(2.0, state.holdV);
  if (state.seam) state.seam.speed = v;
  else state.v = v;
  Sfx.roll(v);
  showTip("");
}

function toggleHold() {
  if (state.mode === "rolling") holdBall();
  else if (state.mode === "held") resumeBall();
}

/* ------------------------------------------------------ Hauptschleife */

function updateRotation(dt) {
  if (rotTarget !== null) {
    world.rotation.y += (rotTarget - world.rotation.y) * Math.min(1, dt * 9);
    if (Math.abs(rotTarget - world.rotation.y) < 0.0025) {
      world.rotation.y = rotTarget;
      rotTarget = null;
    }
  }
}

let now = 0;

function update(dt) {
  now += dt;
  updateRotation(dt);

  if (state.mode === "rolling") {
    stepBall(dt);
    Sfx.roll(state.v);
  } else if (state.mode === "falling") {
    stepFall(dt);
  } else if (state.mode === "held") {
    Sfx.roll(0);
  }

  // Warte-Ring um die Kugel, solange sie auf den nächsten Tipp wartet
  holdRing.visible = state.mode === "held";
  if (holdRing.visible) {
    holdRing.position.copy(ball.position);
    holdRing.scale.setScalar(1 + Math.sin(now * 4) * 0.06);
  }

  updatePin(dt);
  updateConfetti(dt);

  // Kugel beim Levelstart weich einblenden statt hart zu erscheinen
  if (state.appear < 1) {
    state.appear = Math.min(1, state.appear + dt * 3.2);
    const t = 1 - (1 - state.appear) * (1 - state.appear);
    ball.scale.setScalar(0.35 + 0.65 * t);
  } else if (ball.scale.x !== 1) {
    ball.scale.setScalar(1);
  }

  // Dreh-Icon neben der Kugel
  handleIcon.visible = state.mode === "aim";
  if (handleIcon.visible) {
    handleIcon.position.copy(ball.position).add(new THREE.Vector3(0, 0.62, 0.6));
    handleIcon.rotation.z += dt * 1.6;
    handleIcon.rotation.x = Math.PI / 2.4;
    const s = now > hintUntil / 1000 ? 1 : 1 + Math.sin(now * 8) * 0.12;
    handleIcon.scale.setScalar(s);
  }

  if (tipTimer > 0) {
    tipTimer -= dt;
    if (tipTimer <= 0 && tipEl.textContent) tipEl.classList.add("gone");
  }
}

let lastFrame = 0;
function frame(t) {
  const dt = Math.min(0.05, lastFrame ? (t - lastFrame) / 1000 : 0.016);
  lastFrame = t;
  update(dt);
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}

function resize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  renderer.setSize(w, h, false);
  if (level) {
    fitCamera(level);
  }
}

window.addEventListener("resize", resize);
window.addEventListener("orientationchange", () => setTimeout(resize, 120));

/* --------------------------------------------------------------- Start */

// Kamera-Basis einmal festlegen, damit solveAngle() sie nutzen kann.
camera.updateMatrixWorld();
resize();
loadLevel(0);
resize();
openMenu(); // Startseite wie früher: erst Menü, dann Spiel
requestAnimationFrame(frame);

/* Test-Haken: erlaubt automatisierte Prüfungen der Level */
window.__ib = {
  THREE,
  LEVELS,
  loadLevel,
  world,
  camera,
  ball,
  state,
  rotation: () => world.rotation.y,
  solution: () => level.solution,
  solutions: () => level.solutions || [level.solution],
  hold: holdBall,
  resume: resumeBall,
  setRotation: (r) => {
    world.rotation.y = r;
    rotTarget = null;
  },
  linksOk: () => level.links.map(([a, b]) => linkTarget(a) === b),
  openMenu,
  openLevels,
  menuOpen: () => !menuEl.classList.contains("hidden"),
  startLevel: (i) => {
    selectedLevel = i;
    startSelected();
  },
  launch,
  step: (dt) => update(dt),
  simulate(seconds) {
    const dt = 1 / 60;
    for (let i = 0; i < seconds * 60; i++) {
      if (state.mode !== "rolling" && state.mode !== "falling") break;
      update(dt);
    }
    return state.mode;
  },
  mode: () => state.mode,
};
