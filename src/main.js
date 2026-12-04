import * as THREE from "three";
import "./style.css";
import {
  BALL_R,
  CAM,
  LEVELS_BY_DIFF,
  levelsFor,
  cameraAt,
  onSlabPoint,
  localOf,
  pointInOutline,
} from "./levels.js";
import { LANGS, DIFFS, tr } from "./i18n.js";

/* ------------------------------------------------------------------ *
 * Think Beyond – Illusion Bowling im Neon-Gewand
 *
 * • Die Kugel rollt mit echter Physik über schräge Balken im Nichts.
 * • Fällt ein entfernter Balken aus deinem Blickwinkel genau hinter die
 *   Kugel, wird die Verbindung real: die Kugel rollt hinüber, obwohl
 *   zwischen beiden Balken nichts ist (Brücke, Wand, Seitwärts-Sprung).
 * • Du greifst die Kugel und lässt sie los – erst dann rollt sie.
 * ------------------------------------------------------------------ */

const GRAV = 30;
const DAMP = 0.62; // Rollreibung
const MAX_SPEED = 17;
const PIN_HIT = 0.95;
const GRAB_PX = 70;
const EDGE_PREVIEW = 3.6;

/* -------------------------------- UI -------------------------------- */

const ui = {
  levelName: document.getElementById("levelName"),
  falls: document.getElementById("falls"),
  time: document.getElementById("time"),
  hint: document.getElementById("hint"),
  toast: document.getElementById("toast"),
  overlay: document.getElementById("overlay"),
  overlayTitle: document.querySelector("#overlay h1"),
  overlayText: document.querySelector("#overlay p"),
  overlayHint: document.querySelector("#overlay small"),
  startBtn: document.getElementById("startBtn"),
  restartBtn: document.getElementById("restartBtn"),
  themeBtn: document.getElementById("themeBtn"),
  oledBtn: document.getElementById("oledBtn"),
  menuBtn: document.getElementById("menuBtn"),
  fallsLabel: document.getElementById("fallsLabel"),
  timeLabel: document.getElementById("timeLabel"),
  settingsBox: document.getElementById("settings"),
  ovKicker: document.getElementById("ovKicker"),
  langLabel: document.getElementById("langLabel"),
  langRow: document.getElementById("langRow"),
  langBar: document.getElementById("langBar"),
  levelsBtn: document.getElementById("levelsBtn"),
  backBtn: document.getElementById("backBtn"),
  menuSelect: document.getElementById("menuSelect"),
};

// Sprache, Schwierigkeit und gewähltes Level
const settings = { lang: "de", diff: "medium", level: 0 };
let activeLevels = levelsFor(settings.diff);
const DIFF_MARGIN = { easy: 1.7, medium: 1.1, hard: 0.8 };
// Wie genau der Blickwinkel sitzen muss (Radiant)
const DIFF_YAW = { easy: 0.2, medium: 0.11, hard: 0.055 };
let overlayMode = "menu";
const t = (key, vars) => tr(settings.lang, key, vars);

/* ----------------------------- Renderer ----------------------------- */

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x05070f);
scene.fog = new THREE.Fog(0x05070f, 78, 170);

const camera = new THREE.PerspectiveCamera(
  CAM.fov,
  window.innerWidth / window.innerHeight,
  0.1,
  320
);

// Auf schmalen (hochformatigen) Schirmen weiter aufziehen, damit die Breite
// der Map sichtbar bleibt. Die Kameraposition ändert sich dabei nicht – die
// Illusion hängt am Standpunkt, nicht am Sichtfeld.
function updateFov() {
  const aspect = window.innerWidth / window.innerHeight;
  const BASE_ASPECT = 1.45;
  let fov = CAM.fov;
  if (aspect < BASE_ASPECT) {
    const vHalf = Math.atan(Math.tan((CAM.fov * Math.PI) / 360));
    const hHalf = Math.atan(Math.tan(vHalf) * BASE_ASPECT);
    fov = Math.min(104, (Math.atan(Math.tan(hHalf) / aspect) * 180) / Math.PI * 2);
  }
  camera.fov = fov;
  camera.aspect = aspect;
  camera.updateProjectionMatrix();
}
updateFov();

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
document.getElementById("app").appendChild(renderer.domElement);

/* ------------------------------- Licht ------------------------------ */

const hemi = new THREE.HemisphereLight(0x8fd8ff, 0x060a16, 0.6);
scene.add(hemi);

const sun = new THREE.DirectionalLight(0xeaf7ff, 2.0);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -24;
sun.shadow.camera.right = 24;
sun.shadow.camera.top = 24;
sun.shadow.camera.bottom = -24;
sun.shadow.camera.near = 1;
sun.shadow.camera.far = 120;
sun.shadow.bias = -0.0009;
scene.add(sun);
scene.add(sun.target);

/* -------------------------------- Sterne ---------------------------- */

let starMat = null;
{
  const N = 1400;
  const pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const u = Math.random() * 2 - 1;
    const a = Math.random() * Math.PI * 2;
    const r = 70 + Math.random() * 105;
    const s = Math.sqrt(1 - u * u);
    pos[i * 3] = Math.cos(a) * s * r;
    pos[i * 3 + 1] = u * r;
    pos[i * 3 + 2] = Math.sin(a) * s * r;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  starMat = new THREE.PointsMaterial({
    color: 0xa8dcff,
    size: 0.55,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  });
  scene.add(new THREE.Points(geo, starMat));
}

/* ------------------------------- Gruppen ---------------------------- */

const levelGroup = new THREE.Group();
const actorGroup = new THREE.Group();
scene.add(levelGroup, actorGroup);

/* ------------------------------- Kugel ------------------------------ */

const ballMesh = new THREE.Mesh(
  new THREE.SphereGeometry(BALL_R, 32, 24),
  new THREE.MeshStandardMaterial({
    color: 0xf4fbff,
    emissive: 0x2fc8ff,
    emissiveIntensity: 0.5,
    roughness: 0.2,
    metalness: 0.4,
  })
);
ballMesh.castShadow = true;
actorGroup.add(ballMesh);

const ballGlow = new THREE.PointLight(0x53e2ff, 5, 9, 2);
ballMesh.add(ballGlow);

/* -------------------------------- Pin ------------------------------- */

function makePin() {
  const pin = new THREE.Group();
  const inner = new THREE.Group();
  pin.add(inner);
  pin.userData.inner = inner;

  const profile = [
    [0.0, 0.0],
    [0.3, 0.02],
    [0.38, 0.12],
    [0.4, 0.3],
    [0.36, 0.52],
    [0.28, 0.78],
    [0.22, 1.02],
    [0.24, 1.2],
    [0.28, 1.38],
    [0.24, 1.52],
    [0.14, 1.62],
    [0.0, 1.66],
  ].map(([r, y]) => new THREE.Vector2(r, y));

  const body = new THREE.Mesh(
    new THREE.LatheGeometry(profile, 28),
    new THREE.MeshStandardMaterial({
      color: 0xf7f9ff,
      emissive: 0x6fd8ff,
      emissiveIntensity: 0.35,
      roughness: 0.3,
      metalness: 0.15,
    })
  );
  body.castShadow = true;
  inner.add(body);

  const bandMat = new THREE.MeshStandardMaterial({
    color: 0xff4d7d,
    emissive: 0xff2d5e,
    emissiveIntensity: 1.5,
    roughness: 0.4,
  });
  for (const y of [1.22, 1.34]) {
    const band = new THREE.Mesh(
      new THREE.CylinderGeometry(0.257, 0.257, 0.05, 24, 1, true),
      bandMat
    );
    band.position.y = y;
    inner.add(band);
  }

  const halo = new THREE.Mesh(
    new THREE.RingGeometry(0.62, 1.0, 40),
    new THREE.MeshBasicMaterial({
      color: 0xff7ba8,
      transparent: true,
      opacity: 0.32,
      side: THREE.DoubleSide,
    })
  );
  halo.rotation.x = -Math.PI / 2;
  halo.position.y = 0.02;
  inner.add(halo);

  const glow = new THREE.PointLight(0xff7ba8, 4, 8, 2);
  glow.position.y = 1.2;
  inner.add(glow);

  return pin;
}

const pin = makePin();
actorGroup.add(pin);

/* --------------------- Brückenvorschau (Illusion) -------------------- */

const bridgeMesh = new THREE.Mesh(
  new THREE.BoxGeometry(1, 0.1, 1.15),
  new THREE.MeshStandardMaterial({
    color: 0xb79cff,
    emissive: 0x7b4dff,
    emissiveIntensity: 2.4,
    transparent: true,
    opacity: 0,
    roughness: 0.3,
    metalness: 0.4,
    depthWrite: false,
  })
);
bridgeMesh.visible = false;
actorGroup.add(bridgeMesh);

const X_AXIS = new THREE.Vector3(1, 0, 0);
const UP = new THREE.Vector3(0, 1, 0);

/* ------------------------------- Zustand ---------------------------- */

const sim = {
  levelIndex: 0,
  yaw: 0,
  yawTarget: 0,
  tiltAngle: 0,
  running: false,
  won: false,
  winT: 0,
  falling: false,
  fallT: 0,
  elapsed: 0,
  total: 0,
  falls: 0,
  started: false,
};

const ball = {
  slab: 0,
  p: new THREE.Vector3(),
  v: new THREE.Vector3(),
  resting: true,
};

/* Drehplatte: eine einzige Platte, die nur gedreht (gekippt) wird. Die
 * Kugel liegt fest auf ihr und rollt dorthin, wo die Platte abschüssig ist.
 */
const TILT_SENS = 0.012; // Radiant pro Pixel Ziehen
const PLATE_DAMP = 1.15;
const PLATE_THICK = 0.9;

const plate = {
  q: new THREE.Quaternion(),
  qInv: new THREE.Quaternion(),
  n: new THREE.Vector3(0, 1, 0),
  u: 0,
  v: 0,
  vu: 0,
  vv: 0,
};

let plateGroup = null;
const qTilt = new THREE.Quaternion();
const qPlateYaw = new THREE.Quaternion();
const tiltAxis = new THREE.Vector3();
const plateTmp = new THREE.Vector3();
const plateTmp2 = new THREE.Vector3();

const fallPos = new THREE.Vector3();
const fallVel = new THREE.Vector3();
let stopFlash = 0;

/* ------------------------------- Aufbau ----------------------------- */

const slabMat = new THREE.MeshStandardMaterial({
  color: 0x24314f,
  roughness: 0.5,
  metalness: 0.35,
  emissive: 0x103b5e,
  emissiveIntensity: 1.1,
});

const laneMat = new THREE.LineBasicMaterial({
  color: 0x7ff0ff,
  transparent: true,
  opacity: 0.35,
});

const edgeMat = new THREE.LineBasicMaterial({
  color: 0x39dcff,
  transparent: true,
  opacity: 0.85,
});

const footMat = new THREE.LineBasicMaterial({
  color: 0x7a52ff,
  transparent: true,
  opacity: 0.45,
});

function slabMesh(s) {
  const g = new THREE.Group();

  const box = new THREE.Mesh(
    new THREE.BoxGeometry(s.len, s.thick, s.wid),
    slabMat
  );
  box.castShadow = true;
  box.receiveShadow = true;
  g.add(box);

  // Linien liegen im lokalen System des Balkens (X = Längsachse, Y = Normale,
  // Z = Querachse) und werden von der Gruppe mitgedreht.
  const hl = s.len / 2;
  const hw = s.wid / 2;
  const loop = (y) => [
    new THREE.Vector3(-hl, y, -hw),
    new THREE.Vector3(hl, y, -hw),
    new THREE.Vector3(hl, y, hw),
    new THREE.Vector3(-hl, y, hw),
  ];

  g.add(
    new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(loop(0.01)),
      edgeMat
    )
  );

  // Mittellinie: macht Neigung und Laufrichtung lesbar
  g.add(
    new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-hl, 0.02, 0),
        new THREE.Vector3(hl, 0.02, 0),
      ]),
      laneMat
    )
  );

  g.add(
    new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(loop(-s.thick)),
      footMat
    )
  );

  // Ausrichtung: lokale X = Längsachse, Y = Normale, Z = Querachse
  const mtx = new THREE.Matrix4().makeBasis(s.U, s.N, s.V);
  g.quaternion.setFromRotationMatrix(mtx);
  g.position.copy(s.pos).addScaledVector(s.N, -s.thick / 2);

  return g;
}

let level = activeLevels[0];

function clearGroup(g) {
  while (g.children.length) {
    const c = g.children.pop();
    c.traverse?.((o) => {
      if (o.geometry) o.geometry.dispose();
    });
  }
}

function loadLevel(i) {
  sim.levelIndex = i;
  level = activeLevels[i];

  clearGroup(levelGroup);
  plateGroup = null;

  if (level.plate) {
    buildPlateMesh();
    plate.u = level.start.u;
    plate.v = level.start.v;
    plate.vu = 0;
    plate.vv = 0;
    sim.tiltAngle = level.startTilt ?? 0;
    updatePlateTransform();
  } else {
    for (const s of level.slabs) levelGroup.add(slabMesh(s));

    pin.position.copy(level.pin.point);
    pin.quaternion.setFromUnitVectors(UP, level.slabs[level.pin.slab].N);

    ball.slab = level.start.slab;
    ball.p.copy(level.start.point);
    ball.v.set(0, 0, 0);
  }
  pin.userData.inner.rotation.set(0, 0, 0);
  ball.resting = true;

  sim.running = false;
  sim.won = false;
  sim.winT = 0;
  sim.falling = false;
  sim.fallT = 0;
  sim.elapsed = 0;
  sim.yaw = level.plate ? level.camYaw : level.startYaw;
  sim.yawTarget = sim.yaw;

  bridgeMesh.visible = false;
  bridgeMesh.material.opacity = 0;

  sun.target.position.copy(level.look);
  sun.position.copy(level.look).add(new THREE.Vector3(16, 28, 14));

  settings.level = i;
  updateLevelLabel();
  ui.hint.textContent = t(`lv${i + 1}hint`);
  ui.toast.classList.add("hidden");

  updateCamera(0, true);
  syncBall();
}

/* ------------------------------ Kamera ------------------------------ */

const desired = new THREE.Vector3();

function updateCamera(dt, snap = false) {
  const k = snap ? 1 : 1 - Math.pow(0.0009, dt);
  sim.yaw += (sim.yawTarget - sim.yaw) * k;
  desired.copy(
    cameraAt(level.orbit, sim.yaw, level.camR ?? CAM.r, level.camH ?? CAM.h)
  );
  camera.position.copy(desired);
  camera.lookAt(level.look);
}

/* ------------------------------- Physik ----------------------------- */

const tmpG = new THREE.Vector3();
const tmpV = new THREE.Vector3();

function clamp(v, a, b) {
  return v < a ? a : v > b ? b : v;
}

/* Sucht den Balken, der aus dem aktuellen Blick genau hinter der Kugel
 * liegt. Genau das ist die Illusion: Deckungsgleichheit auf dem Schirm
 * heißt Verbindung im Raum.
 */
function findBridge() {
  const slabs = level.slabs;
  const s = slabs[ball.slab];

  // Der Blickwinkel muss den Anschluss treffen – wie genau, bestimmt die
  // Schwierigkeit. Sonst gäbe es die Verbindung auch aus jedem anderen Winkel.
  const hop = level.hops[ball.slab];
  if (hop) {
    const d = Math.atan2(
      Math.sin(sim.yaw - hop.yaw),
      Math.cos(sim.yaw - hop.yaw)
    );
    if (Math.abs(d) > (DIFF_YAW[settings.diff] ?? 0.11)) return null;
  }
  const center = ball.p.clone().addScaledVector(s.N, BALL_R);
  const dir = center.clone().sub(camera.position);
  const camDist = dir.length();
  dir.normalize();

  let best = null;
  for (let i = 0; i < slabs.length; i++) {
    if (i === ball.slab) continue;
    const b = slabs[i];
    const denom = dir.dot(b.N);
    if (Math.abs(denom) < 1e-4) continue;
    const t = b.pos.clone().sub(camera.position).dot(b.N) / denom;
    if (t <= camDist + 0.05) continue;

    const hit = camera.position.clone().addScaledVector(dir, t);
    const lc = localOf(b, hit);
    // Schwierigkeit steuert, wie großzügig „zusammenfallen“ gilt
    const m = DIFF_MARGIN[settings.diff] ?? 1.1;
    const ml = b.len / 2 + m;
    const mw = b.wid / 2 + m;
    if (Math.abs(lc.lu) > ml || Math.abs(lc.lv) > mw) continue;

    if (!best || t < best.t) {
      best = {
        index: i,
        t,
        lu: clamp(lc.lu, -b.len / 2 + 0.06, b.len / 2 - 0.06),
        lv: clamp(lc.lv, -b.wid / 2 + 0.06, b.wid / 2 - 0.06),
        hit,
      };
    }
  }
  return best;
}

function tryTransfer() {
  const hit = findBridge();
  if (!hit) return false;

  const b = level.slabs[hit.index];
  const speed = Math.min(ball.v.length(), 10);
  const along = ball.v.dot(b.U);
  const keep = along > 0.8 ? along : speed * 0.8;

  ball.slab = hit.index;
  ball.p.copy(onSlabPoint(b, hit.lu, hit.lv));
  // Der Anschluss ist der neue Weg: die Kugel rollt auf ihm weiter
  ball.v.copy(b.U).multiplyScalar(Math.max(2.5, keep * 0.9));
  ball.resting = false;

  flashBridge(hit.hit);
  return true;
}

/** Kugel anhalten: bleibt liegen, bis sie wieder gezogen wird. */
function stopBall() {
  if (!sim.started || sim.won || sim.falling) return;
  if (ball.resting) return;
  ball.v.set(0, 0, 0);
  ball.resting = true;
  stopFlash = 1;
}

function startFall() {
  const s = level.slabs[ball.slab];
  fallPos.copy(ball.p).addScaledVector(s.N, BALL_R);
  fallVel.copy(ball.v);
  sim.falling = true;
  sim.fallT = 0;
  sim.falls += 1;
  ui.falls.textContent = String(sim.falls);
}

function respawn() {
  sim.falling = false;
  ball.resting = true;
  sim.running = false;
  if (level.plate) {
    plate.u = level.start.u;
    plate.v = level.start.v;
    plate.vu = 0;
    plate.vv = 0;
    sim.tiltAngle = level.startTilt ?? 0;
    updatePlateTransform();
    return;
  }
  ball.slab = level.start.slab;
  ball.p.copy(level.start.point);
  ball.v.set(0, 0, 0);
}

function stepBall(dt) {
  if (sim.falling) {
    sim.fallT += dt;
    fallVel.y -= GRAV * dt;
    fallPos.addScaledVector(fallVel, dt);
    ballMesh.position.copy(fallPos);
    if (sim.fallT > 1.1) respawn();
    return;
  }
  if (sim.won || ball.resting) return;

  const s = level.slabs[ball.slab];

  tmpG.set(0, -GRAV, 0);
  tmpG.addScaledVector(s.N, -tmpG.dot(s.N)); // Hangabtrieb in der Fläche
  ball.v.addScaledVector(tmpG, dt);
  ball.v.multiplyScalar(Math.exp(-DAMP * dt));

  const sp = ball.v.length();
  if (sp > MAX_SPEED) ball.v.multiplyScalar(MAX_SPEED / sp);

  // Haftreibung: auf flachen Balken kommt die Kugel zur Ruhe
  if (tmpG.length() < 1.0 && ball.v.length() < 1.2) {
    ball.v.set(0, 0, 0);
    ball.resting = true;
    return;
  }

  ball.p.addScaledVector(ball.v, dt);

  // auf der Fläche halten
  const off = ball.p.clone().sub(s.pos).dot(s.N);
  ball.p.addScaledVector(s.N, -off);

  const lc = localOf(s, ball.p);
  const hl = s.len / 2 - 0.02;
  const hw = s.wid / 2 - 0.02;

  if (lc.lu > hl || lc.lu < -hl || lc.lv > hw || lc.lv < -hw) {
    // Kante erreicht: gibt es aus diesem Blick einen Anschluss?
    ball.p.copy(onSlabPoint(s, clamp(lc.lu, -hl, hl), clamp(lc.lv, -hw, hw)));
    if (!tryTransfer()) startFall();
    return;
  }

  // Pin getroffen?
  if (ball.slab === level.pin.slab) {
    tmpV.copy(ball.p).sub(level.pin.point);
    tmpV.addScaledVector(s.N, -tmpV.dot(s.N));
    if (tmpV.length() < PIN_HIT) winLevel();
  }
}

function winLevel() {
  if (sim.won) return;
  sim.won = true;
  sim.winT = 0;
  sim.total += sim.elapsed;
  ui.toast.textContent = "TREFFER";
  ui.toast.classList.remove("hidden");
}

/* ---------------------------- Drehplatte ---------------------------- */

function updatePlateTransform() {
  if (!level.plate) return;
  tiltAxis.set(Math.cos(sim.tiltAngle), 0, Math.sin(sim.tiltAngle));
  qTilt.setFromAxisAngle(tiltAxis, level.tilt);
  qPlateYaw.setFromAxisAngle(UP, level.plateYaw);
  plate.q.copy(qTilt).multiply(qPlateYaw);
  plate.qInv.copy(plate.q).invert();
  plate.n.set(0, 1, 0).applyQuaternion(plate.q);
  if (plateGroup) plateGroup.quaternion.copy(plate.q);
}

function buildPlateMesh() {
  const shape = new THREE.Shape(
    level.outline.map(([u, v]) => new THREE.Vector2(u, v))
  );
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: PLATE_THICK,
    bevelEnabled: false,
  });
  // Oberseite liegt danach bei y = 0, Plattenkoordinate v zeigt nach +z
  geo.rotateX(Math.PI / 2);

  const board = new THREE.Mesh(geo, slabMat);
  board.castShadow = true;
  board.receiveShadow = true;

  const g = new THREE.Group();
  g.add(board);
  g.add(
    new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(
        level.outline.map(([u, v]) => new THREE.Vector3(u, 0.015, v))
      ),
      edgeMat
    )
  );
  g.add(
    new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(
        level.outline.map(([u, v]) => new THREE.Vector3(u, -PLATE_THICK, v))
      ),
      footMat
    )
  );

  plateGroup = g;
  plateGroup.quaternion.copy(plate.q);
  levelGroup.add(plateGroup);
}

function plateToWorld(u, v, out) {
  return out.set(u, 0, v).applyQuaternion(plate.q);
}

function syncPlate() {
  plateToWorld(plate.u, plate.v, plateTmp);
  ballMesh.position.copy(plateTmp).addScaledVector(plate.n, BALL_R);

  plateToWorld(level.pin.u, level.pin.v, plateTmp2);
  pin.position.copy(plateTmp2).addScaledVector(plate.n, 0.02);
  pin.quaternion.setFromUnitVectors(UP, plate.n);
}

function startPlateFall() {
  plateToWorld(plate.u, plate.v, fallPos);
  fallPos.addScaledVector(plate.n, BALL_R);
  fallVel.set(plate.vu, 0, plate.vv).applyQuaternion(plate.q);
  sim.falling = true;
  sim.fallT = 0;
  sim.falls += 1;
  ui.falls.textContent = String(sim.falls);
}

function stepPlateBall(dt) {
  if (sim.falling) {
    sim.fallT += dt;
    fallVel.y -= GRAV * dt;
    fallPos.addScaledVector(fallVel, dt);
    ballMesh.position.copy(fallPos);
    if (sim.fallT > 1.1) respawn();
    return;
  }
  if (sim.won) return;

  // Dreht die Platte, hat die Schwerkraft in Plattenkoordinaten eine andere
  // Richtung – genau damit wird die Kugel gesteuert.
  plateTmp.set(0, -GRAV, 0).applyQuaternion(plate.qInv);
  const inOutline = pointInOutline(level.outline, plate.u, plate.v);

  if (ball.resting) {
    if (!inOutline) startPlateFall();
    return;
  }
  if (!inOutline) {
    startPlateFall();
    return;
  }

  plate.vu += plateTmp.x * dt;
  plate.vv += plateTmp.z * dt;
  const damp = Math.exp(-PLATE_DAMP * dt);
  plate.vu *= damp;
  plate.vv *= damp;

  const sp = Math.hypot(plate.vu, plate.vv);
  if (sp > MAX_SPEED) {
    plate.vu *= MAX_SPEED / sp;
    plate.vv *= MAX_SPEED / sp;
  }

  plate.u += plate.vu * dt;
  plate.v += plate.vv * dt;

  if (!pointInOutline(level.outline, plate.u, plate.v)) {
    startPlateFall();
    return;
  }

  if (Math.hypot(plate.u - level.pin.u, plate.v - level.pin.v) < PIN_HIT) {
    winLevel();
  }
}

/* ------------------------------- Brücke ----------------------------- */

let bridgeFade = 0;
const bridgeDir = new THREE.Vector3();
const bridgeMid = new THREE.Vector3();

function flashBridge(point) {
  const s = level.slabs[ball.slab];
  bridgeDir.copy(point).sub(ball.p.clone().addScaledVector(s.N, BALL_R));
  bridgeMid.copy(ball.p).addScaledVector(s.N, BALL_R).addScaledVector(bridgeDir, 0.5);
  bridgeMesh.position.copy(bridgeMid);
  bridgeDir.normalize();
  bridgeMesh.quaternion.setFromUnitVectors(X_AXIS, bridgeDir);
  bridgeFade = 1;
}

function updateBridgePreview(dt) {
  if (level.plate) {
    bridgeMesh.visible = false;
    bridgeMesh.material.opacity = 0;
    return;
  }
  const s = level.slabs[ball.slab];

  if (!sim.falling && !sim.won) {
    const lc = localOf(s, ball.p);
    const nearEdge = lc.lu > s.len / 2 - EDGE_PREVIEW;
    const hit = nearEdge ? findBridge() : null;

    if (hit) {
      const center = ball.p.clone().addScaledVector(s.N, BALL_R);
      bridgeDir.copy(hit.hit).sub(center);
      const len = bridgeDir.length();
      bridgeMesh.position.copy(center).addScaledVector(bridgeDir, 0.5);
      bridgeDir.normalize();
      bridgeMesh.quaternion.setFromUnitVectors(X_AXIS, bridgeDir);
      bridgeMesh.scale.set(len, 1, 1);
      bridgeFade = Math.min(1, bridgeFade + dt * 6);
    } else {
      bridgeFade = Math.max(0, bridgeFade - dt * 4);
    }
  } else {
    bridgeFade = Math.max(0, bridgeFade - dt * 3);
  }

  bridgeMesh.material.opacity = bridgeFade * 0.6;
  bridgeMesh.visible = bridgeFade > 0.01;
}

/* -------------------------------- Eingabe --------------------------- */

let camDrag = null;
let ballDrag = null;
let plateDrag = null;
const raycaster = new THREE.Raycaster();
const ndc = new THREE.Vector2();
const dragPlane = new THREE.Plane();
const dragHit = new THREE.Vector3();
const dragPrev = new THREE.Vector3();
let dragTime = 0;

function setRay(clientX, clientY) {
  ndc.set(
    (clientX / window.innerWidth) * 2 - 1,
    -(clientY / window.innerHeight) * 2 + 1
  );
  raycaster.setFromCamera(ndc, camera);
}

function ballScreen() {
  const s = level.slabs[ball.slab];
  const v = ball.p.clone().addScaledVector(s.N, BALL_R).project(camera);
  return {
    x: ((v.x + 1) / 2) * window.innerWidth,
    y: ((1 - v.y) / 2) * window.innerHeight,
    onScreen: v.z < 1 && Math.abs(v.x) < 1.15 && Math.abs(v.y) < 1.15,
  };
}

const canvas = renderer.domElement;

canvas.addEventListener(
  "pointerdown",
  (e) => {
    if (!sim.started) return;
    e.preventDefault();
    canvas.setPointerCapture(e.pointerId);

    if (level.plate) {
      plateDrag = {
        id: e.pointerId,
        x: e.clientX,
        sx: e.clientX,
        sy: e.clientY,
        t0: performance.now(),
      };
      if (ball.resting && !sim.won && !sim.falling) {
        ball.resting = false;
        sim.running = true;
      }
      return;
    }

    const bs = ballScreen();
    const d = Math.hypot(e.clientX - bs.x, e.clientY - bs.y);
    if (bs.onScreen && d < GRAB_PX && !sim.falling && !sim.won) {
      ballDrag = {
        id: e.pointerId,
        off: new THREE.Vector3(),
        sx: e.clientX,
        sy: e.clientY,
      };
      ball.resting = true;
      ball.v.set(0, 0, 0);
      const s = level.slabs[ball.slab];
      dragPlane.setFromNormalAndCoplanarPoint(s.N, s.pos);
      // Der Strahl durch den Fingertipp trifft die Fläche hinter der Kugel –
      // diesen Versatz merken, damit die Kugel exakt am Finger bleibt.
      setRay(e.clientX, e.clientY);
      if (raycaster.ray.intersectPlane(dragPlane, dragHit)) {
        ballDrag.off.copy(ball.p).sub(dragHit);
      }
      dragPrev.copy(ball.p);
      dragTime = 0;
      return;
    }

    if (!camDrag) {
      camDrag = {
        id: e.pointerId,
        x: e.clientX,
        sx: e.clientX,
        sy: e.clientY,
        t0: performance.now(),
      };
    }
  },
  { passive: false }
);

canvas.addEventListener(
  "pointermove",
  (e) => {
    if (plateDrag && plateDrag.id === e.pointerId) {
      e.preventDefault();
      sim.tiltAngle -= (e.clientX - plateDrag.x) * TILT_SENS;
      plateDrag.x = e.clientX;
      return;
    }

    if (ballDrag && ballDrag.id === e.pointerId) {
      e.preventDefault();
      const s = level.slabs[ball.slab];
      setRay(e.clientX, e.clientY);
      if (raycaster.ray.intersectPlane(dragPlane, dragHit)) {
        dragHit.add(ballDrag.off);
        const lc = localOf(s, dragHit);
        ball.p.copy(
          onSlabPoint(
            s,
            clamp(lc.lu, -s.len / 2 + 0.1, s.len / 2 - 0.1),
            clamp(lc.lv, -s.wid / 2 + 0.1, s.wid / 2 - 0.1)
          )
        );
        const dt = 1 / 60;
        ball.v.copy(ball.p).sub(dragPrev).divideScalar(dt);
        if (ball.v.length() > 9) ball.v.setLength(9);
        dragPrev.copy(ball.p);
        dragTime += dt;
      }
      return;
    }

    if (camDrag && camDrag.id === e.pointerId) {
      e.preventDefault();
      sim.yawTarget -= (e.clientX - camDrag.x) * 0.0062;
      camDrag.x = e.clientX;
    }
  },
  { passive: false }
);

function release(e) {
  if (plateDrag && plateDrag.id === e.pointerId) {
    const moved = Math.hypot(e.clientX - plateDrag.sx, e.clientY - plateDrag.sy);
    const quick = performance.now() - plateDrag.t0 < 400;
    plateDrag = null;
    if (moved < 8 && quick) stopBall();
    return;
  }
  if (ballDrag && ballDrag.id === e.pointerId) {
    // Getippt statt gezogen: die Kugel bleibt stehen
    const moved = Math.hypot(e.clientX - ballDrag.sx, e.clientY - ballDrag.sy);
    ballDrag = null;
    if (moved < 8) {
      stopBall();
      return;
    }
    ball.resting = false;
    sim.running = true;
    return;
  }
  if (camDrag && camDrag.id === e.pointerId) {
    const moved = Math.hypot(e.clientX - camDrag.sx, e.clientY - camDrag.sy);
    const quick = performance.now() - camDrag.t0 < 400;
    camDrag = null;
    // Kurzes Tippen auf eine freie Stelle stoppt die Kugel
    if (moved < 10 && quick) stopBall();
  }
}

canvas.addEventListener("pointerup", release);
canvas.addEventListener("pointercancel", release);

const keys = new Set();
window.addEventListener("keydown", (e) => {
  const k = e.key.toLowerCase();
  keys.add(k);
  if (k === " " && sim.started && !sim.won && !sim.falling) {
    if (ball.resting) {
      ball.resting = false;
      sim.running = true;
    } else {
      stopBall();
    }
  }
  if (k === "r" && sim.started) loadLevel(sim.levelIndex);
});
window.addEventListener("keyup", (e) => keys.delete(e.key.toLowerCase()));

/* -------------------------------- HUD ------------------------------- */

function formatTime(s) {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

let hudT = 0;
function updateHud(dt) {
  hudT += dt;
  if (hudT < 0.1) return;
  hudT = 0;
  ui.time.textContent = formatTime(sim.elapsed);
}

/* ------------------------------- Ablauf ----------------------------- */

function overlayShow() {
  ui.overlay.classList.remove("hidden");
}

function updateThemeLabel() {
  ui.themeBtn.textContent =
    themeMode === "dark" ? t("themeLight") : t("themeDark");
}

function updateLevelLabel() {
  const i = sim.levelIndex;
  ui.levelName.textContent = `${t(settings.diff)} · ${t("level")} ${i + 1} · ${t(`lv${i + 1}name`)}`;
}

function makeChip(label, active, onPick) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "chip" + (active ? " active" : "");
  b.textContent = label;
  b.addEventListener("click", onPick);
  return b;
}

function renderMenu() {
  ui.settingsBox.innerHTML = "";

  const addRow = (labelKey, chips) => {
    const row = document.createElement("div");
    row.className = "setRow";
    const label = document.createElement("span");
    label.className = "setLabel";
    label.textContent = t(labelKey);
    const box = document.createElement("div");
    box.className = "chips";
    for (const c of chips) box.append(c);
    row.append(label, box);
    ui.settingsBox.append(row);
  };

  ui.langRow.innerHTML = "";
  for (const l of LANGS) {
    ui.langRow.append(
      makeChip(l.label, settings.lang === l.code, () => {
        settings.lang = l.code;
        applyLang();
      })
    );
  }
  ui.langLabel.textContent = t("langTitle");

  addRow(
    "diffTitle",
    DIFFS.map((d) =>
      makeChip(t(d), settings.diff === d, () => {
        settings.diff = d;
        settings.level = 0;
        activeLevels = levelsFor(d);
        sim.levelIndex = 0;
        renderMenu();
      })
    )
  );

  addRow(
    "levelTitle",
    activeLevels.map((_, i) =>
      makeChip(`${i + 1}. ${t(`lv${i + 1}name`)}`, settings.level === i, () => {
        settings.level = i;
        renderMenu();
      })
    )
  );
}

function updateMenuSelect() {
  ui.menuSelect.textContent = `${t(settings.diff)} · ${t("level")} ${
    settings.level + 1
  } · ${t(`lv${settings.level + 1}name`)}`;
}

function openMenu() {
  overlayMode = "menu";
  sim.started = false;
  ui.ovKicker.textContent = t("kicker");
  ui.overlayTitle.innerHTML = t("menuTitle");
  ui.overlay.classList.remove("finish");
  ui.overlay.classList.remove("levels");
  ui.langBar.classList.remove("hidden");
  ui.overlayText.textContent = t("intro");
  ui.overlayHint.textContent = t("controls");
  ui.startBtn.textContent = t("start");
  ui.levelsBtn.classList.remove("hidden");
  ui.backBtn.classList.add("hidden");
  ui.menuSelect.classList.remove("hidden");
  ui.settingsBox.classList.add("hidden");
  updateMenuSelect();
  renderMenu();
  overlayShow();
}

function openLevels() {
  overlayMode = "levels";
  sim.started = false;
  ui.ovKicker.textContent = t("kicker");
  ui.overlayTitle.textContent = t("levelTitle");
  ui.overlay.classList.remove("finish");
  ui.overlay.classList.add("levels");
  ui.langBar.classList.add("hidden");
  ui.overlayText.textContent = t("levelsIntro");
  ui.overlayHint.textContent = t("controls");
  ui.startBtn.textContent = t("play");
  ui.levelsBtn.classList.add("hidden");
  ui.backBtn.classList.remove("hidden");
  ui.menuSelect.classList.add("hidden");
  ui.settingsBox.classList.remove("hidden");
  renderMenu();
  overlayShow();
}

function openFinish() {
  overlayMode = "finish";
  sim.started = false;
  ui.ovKicker.textContent = t("kicker");
  ui.overlayTitle.textContent = t("finishTitle");
  ui.langBar.classList.add("hidden");
  ui.overlay.classList.add("finish");
  ui.overlay.classList.remove("levels");
  ui.levelsBtn.classList.add("hidden");
  ui.backBtn.classList.add("hidden");
  ui.menuSelect.classList.add("hidden");
  ui.overlayText.textContent = t("finishText", {
    time: formatTime(sim.total),
    falls: sim.falls,
  });
  ui.overlayHint.textContent = t("finishHint");
  ui.startBtn.textContent = t("backToMenu");
  ui.settingsBox.classList.add("hidden");
  overlayShow();
}

function finishGame() {
  sim.finishedAll = true;
  openFinish();
}

function applyLang() {
  ui.fallsLabel.textContent = t("falls");
  ui.timeLabel.textContent = t("time");
  ui.restartBtn.textContent = t("restart");
  ui.menuBtn.textContent = t("menu");
  ui.hint.textContent = t(`lv${sim.levelIndex + 1}hint`);
  updateThemeLabel();
  updateLevelLabel();

  if (!ui.overlay.classList.contains("hidden")) {
    if (overlayMode === "menu") openMenu();
    else if (overlayMode === "levels") openLevels();
    else openFinish();
  }
}

ui.startBtn.addEventListener("click", () => {
  if (overlayMode === "finish") {
    openMenu();
    return;
  }
  ui.overlay.classList.add("hidden");
  sim.started = true;
  sim.finishedAll = false;
  sim.falls = 0;
  sim.total = 0;
  ui.falls.textContent = "0";
  loadLevel(settings.level);
});

ui.restartBtn.addEventListener("click", () => {
  if (!sim.started) return;
  loadLevel(sim.levelIndex);
});

ui.menuBtn.addEventListener("click", () => openMenu());
ui.levelsBtn.addEventListener("click", () => openLevels());
ui.backBtn.addEventListener("click", () => openMenu());

/* -------------------------------- Loop ------------------------------ */

const clock = new THREE.Clock();
const rollAxis = new THREE.Vector3();
const rollDir = new THREE.Vector3();

function syncBall() {
  if (level.plate) {
    if (!sim.falling) syncPlate();
    return;
  }
  const s = level.slabs[ball.slab];
  if (!sim.falling) {
    ballMesh.position.copy(ball.p).addScaledVector(s.N, BALL_R);
  }
}

function frame() {
  const dt = Math.min(clock.getDelta(), 1 / 30);

  if (level.plate) {
    if (keys.has("a") || keys.has("arrowleft")) sim.tiltAngle += dt * 1.6;
    if (keys.has("d") || keys.has("arrowright")) sim.tiltAngle -= dt * 1.6;
    updatePlateTransform();
  } else {
    if (keys.has("a") || keys.has("arrowleft")) sim.yawTarget += dt * 1.6;
    if (keys.has("d") || keys.has("arrowright")) sim.yawTarget -= dt * 1.6;
    updateCamera(dt);
  }

  if (level.plate) {
    if (sim.started) {
      if (sim.running && !sim.won && !sim.falling) sim.elapsed += dt;
      const sub = 3;
      for (let i = 0; i < sub; i++) stepPlateBall(dt / sub);
    }
  } else if (sim.started && !sim.won && !sim.falling) {
    if (sim.running) sim.elapsed += dt;
    const sub = 3;
    for (let i = 0; i < sub; i++) stepBall(dt / sub);
  } else if (sim.started && sim.falling) {
    stepBall(dt);
  }

  if (sim.won) {
    sim.winT += dt;
    if (sim.winT > 1.5) {
      if (sim.levelIndex + 1 < activeLevels.length) {
        loadLevel(sim.levelIndex + 1);
      } else {
        sim.won = false;
        finishGame();
      }
    }
  }

  syncBall();

  // Kugel rollt sichtbar
  if (!sim.falling && !ball.resting) {
    const sp = level.plate
      ? Math.hypot(plate.vu, plate.vv)
      : ball.v.length();
    if (sp > 0.01) {
      if (level.plate) {
        tmpV.set(plate.vu, 0, plate.vv).applyQuaternion(plate.q).normalize();
        rollDir.copy(tmpV);
        rollAxis.crossVectors(plate.n, rollDir).normalize();
      } else {
        const s = level.slabs[ball.slab];
        rollDir.copy(ball.v).normalize();
        rollAxis.crossVectors(s.N, rollDir).normalize();
      }
      ballMesh.rotateOnWorldAxis(rollAxis, (sp * dt) / BALL_R);
    }
  }

  pin.userData.inner.rotation.z = Math.sin(clock.elapsedTime * 1.5) * 0.02;

  // kurzes Aufleuchten, wenn die Kugel gestoppt wird
  stopFlash = Math.max(0, stopFlash - dt * 2.4);
  ballMesh.material.emissiveIntensity = 0.5 + stopFlash * 1.8;

  updateBridgePreview(dt);
  updateHud(dt);
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}

window.addEventListener("resize", () => {
  updateFov();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

window.addEventListener("orientationchange", () => {
  setTimeout(() => {
    updateFov();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }, 250);
});

/* ------------------------------- Theme ------------------------------ */

const THEMES = {
  dark: {
    bg: 0x05070f,
    star: 0.55,
    hemiSky: 0x8fd8ff,
    hemiGround: 0x060a16,
    hemiIntensity: 0.6,
    sun: 2.0,
    slab: 0x24314f,
    slabEmissive: 0x103b5e,
    slabEmissiveIntensity: 1.1,
    edge: 0x39dcff,
    edgeOpacity: 0.85,
    lane: 0x7ff0ff,
    foot: 0x7a52ff,
    label: "☀ Hell",
  },
  light: {
    bg: 0xdbe6f2,
    star: 0.1,
    hemiSky: 0xffffff,
    hemiGround: 0x94a9be,
    hemiIntensity: 1.15,
    sun: 2.3,
    slab: 0x7e95b0,
    slabEmissive: 0x2b4459,
    slabEmissiveIntensity: 0.12,
    edge: 0x0d4d6b,
    edgeOpacity: 0.75,
    lane: 0x2b7b99,
    foot: 0x5b4bb8,
    label: "☾ Dunkel",
  },
};

let themeMode = "dark";
let oled = false;

function applyTheme(mode = themeMode, oledState = oled) {
  themeMode = mode;
  // OLED gibt es nur im dunklen Modus – dort wird der Grund reines Schwarz
  oled = mode === "light" ? false : oledState;
  const t = THEMES[mode];
  const bg = mode === "light" ? t.bg : oled ? 0x000000 : t.bg;

  scene.background.setHex(bg);
  scene.fog.color.setHex(bg);
  if (starMat) starMat.opacity = mode === "dark" && oled ? 0.32 : t.star;

  hemi.color.setHex(t.hemiSky);
  hemi.groundColor.setHex(t.hemiGround);
  hemi.intensity = t.hemiIntensity;
  sun.intensity = t.sun;

  slabMat.color.setHex(t.slab);
  slabMat.emissive.setHex(t.slabEmissive);
  slabMat.emissiveIntensity = t.slabEmissiveIntensity;
  edgeMat.color.setHex(t.edge);
  edgeMat.opacity = t.edgeOpacity;
  laneMat.color.setHex(t.lane);
  footMat.color.setHex(t.foot);

  updateThemeLabel();
  ui.oledBtn.classList.toggle("on", oled);
  document.body.classList.toggle("light", mode === "light");
  document.body.classList.toggle("oled", mode === "dark" && oled);
}

ui.themeBtn.addEventListener("click", () => {
  const next = themeMode === "dark" ? "light" : "dark";
  applyTheme(next, next === "light" ? false : oled);
});

ui.oledBtn.addEventListener("click", () => {
  applyTheme("dark", themeMode === "light" ? true : !oled);
});

/* ------------------------------- Start ------------------------------ */

applyTheme("dark");
applyLang();
loadLevel(settings.level);
openMenu();
requestAnimationFrame(frame);

// Debug-Haken (nur zum Nachmessen der Levels)
window.__tb = {
  sim,
  ball,
  plate,
  get LEVELS() {
    return activeLevels;
  },
  LEVELS_BY_DIFF,
  camera,
  scene,
  loadLevel,
  setYaw(y) {
    sim.yawTarget = y;
    sim.yaw = y;
    updateCamera(0, true);
  },
  setTilt(a) {
    sim.tiltAngle = a;
    updatePlateTransform();
  },
  stepPlate: stepPlateBall,
  release() {
    ball.resting = false;
    sim.running = true;
  },
  step: stepBall,
  probe() {
    if (level.plate) {
      return {
        plate: true,
        u: +plate.u.toFixed(2),
        v: +plate.v.toFixed(2),
        tilt: +sim.tiltAngle.toFixed(2),
        pin: [level.pin.u, level.pin.v],
      };
    }
    const s = level.slabs[ball.slab];
    const lc = localOf(s, ball.p);
    const hit = findBridge();
    return { slab: ball.slab, lu: +lc.lu.toFixed(2), lv: +lc.lv.toFixed(2), halbeLaenge: s.len / 2, halbeBreite: s.wid / 2, treffer: hit ? hit.index : null };
  },
};