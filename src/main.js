import * as THREE from "three";
import "./style.css";

/* ------------------------------------------------------------------ *
 * Think Beyond – Prototyp
 * Die Welt kippt, du steuerst mit zwei Daumen (eine Achse pro Daumen).
 * ------------------------------------------------------------------ */

const ARENA = 26;
const HALF = ARENA / 2;
const WALL_H = 1.4;
const BALL_R = 0.55;
const GRAV = 30;
const MAX_TILT = 0.28;
const MAX_STICK = 58; // px Radius der virtuellen Sticks

const ui = {
  crystals: document.getElementById("crystals"),
  time: document.getElementById("time"),
  overlay: document.getElementById("overlay"),
  overlayTitle: document.getElementById("overlay").querySelector("h1"),
  overlayText: document.getElementById("overlay").querySelector("p"),
  overlayHint: document.getElementById("overlay").querySelector("small"),
  startBtn: document.getElementById("startBtn"),
  gyroBtn: document.getElementById("gyroBtn"),
  nubL: document.querySelector("#stickL .nub"),
  nubR: document.querySelector("#stickR .nub"),
};

/* --------------------------------- Renderer ------------------------ */

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x04060d);
scene.fog = new THREE.Fog(0x04060d, 34, 70);

const camera = new THREE.PerspectiveCamera(
  55,
  window.innerWidth / window.innerHeight,
  0.1,
  200
);
camera.position.set(0, 25, 23);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.getElementById("app").appendChild(renderer.domElement);

/* --------------------------------- Licht --------------------------- */

scene.add(new THREE.HemisphereLight(0x9fe6ff, 0x0a1020, 0.7));

const sun = new THREE.DirectionalLight(0xffffff, 2.1);
sun.position.set(9, 20, 12);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.camera.left = -18;
sun.shadow.camera.right = 18;
sun.shadow.camera.top = 18;
sun.shadow.camera.bottom = -18;
sun.shadow.camera.far = 60;
sun.shadow.bias = -0.0008;
scene.add(sun);

/* --------------------------------- Welt ---------------------------- */

const world = new THREE.Group();
scene.add(world);

const floor = new THREE.Mesh(
  new THREE.BoxGeometry(ARENA, 0.65, ARENA),
  new THREE.MeshStandardMaterial({
    color: 0x121a2e,
    roughness: 0.78,
    metalness: 0.18,
  })
);
floor.position.y = -0.33;
floor.receiveShadow = true;
world.add(floor);

const grid = new THREE.GridHelper(ARENA, 26, 0x2f7fa0, 0x18293f);
grid.position.y = 0.006;
grid.material.transparent = true;
grid.material.opacity = 0.5;
world.add(grid);

// Randmauern
const wallMat = new THREE.MeshStandardMaterial({
  color: 0x1a2740,
  roughness: 0.45,
  metalness: 0.45,
  emissive: 0x0b2b45,
  emissiveIntensity: 1,
});

function addWall(x, z, w, d) {
  const wall = new THREE.Mesh(new THREE.BoxGeometry(w, WALL_H, d), wallMat);
  wall.position.set(x, WALL_H / 2, z);
  wall.castShadow = true;
  wall.receiveShadow = true;
  world.add(wall);
}

addWall(0, -HALF, ARENA, 0.6);
addWall(0, HALF, ARENA, 0.6);
addWall(-HALF, 0, 0.6, ARENA);
addWall(HALF, 0, 0.6, ARENA);

// Hindernisse (gleichzeitig Kollision)
const boxMat = new THREE.MeshStandardMaterial({
  color: 0x24385a,
  roughness: 0.42,
  metalness: 0.5,
  emissive: 0x11344f,
  emissiveIntensity: 1,
});

const colliders = [
  { x: -5.5, z: 3, hw: 0.65, hd: 4.4, h: 1.25 },
  { x: 5.5, z: -2.5, hw: 0.65, hd: 4.4, h: 1.25 },
  { x: 0, z: -0.5, hw: 3.6, hd: 0.65, h: 1.25 },
  { x: -8.5, z: -5.5, hw: 1.6, hd: 1.6, h: 1.25 },
  { x: 8.5, z: 5.5, hw: 1.6, hd: 1.6, h: 1.25 },
];

for (const c of colliders) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(c.hw * 2, c.h, c.hd * 2),
    boxMat
  );
  mesh.position.set(c.x, c.h / 2, c.z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  world.add(mesh);
}

/* ------------------------------- Kugel ------------------------------ */

const ball = new THREE.Mesh(
  new THREE.SphereGeometry(BALL_R, 32, 24),
  new THREE.MeshStandardMaterial({
    color: 0xf2fbff,
    emissive: 0x3fd8ff,
    emissiveIntensity: 0.55,
    roughness: 0.22,
    metalness: 0.35,
  })
);
ball.castShadow = true;
world.add(ball);

const ballGlow = new THREE.PointLight(0x53e2ff, 6, 8, 2);
ball.add(ballGlow);

/* ------------------------------ Splitter ---------------------------- */

const CRYSTAL_SPOTS = [
  [-8.5, 8.5],
  [8.5, 8.5],
  [-9, -9],
  [9, -9],
  [-2.5, 8.5],
];

const crystalGeo = new THREE.OctahedronGeometry(0.42, 0);
const crystals = [];

for (const [x, z] of CRYSTAL_SPOTS) {
  const group = new THREE.Group();
  const mesh = new THREE.Mesh(
    crystalGeo,
    new THREE.MeshStandardMaterial({
      color: 0xa8f7ff,
      emissive: 0x2ad4ff,
      emissiveIntensity: 2.4,
      roughness: 0.15,
      metalness: 0.2,
    })
  );
  mesh.castShadow = true;
  mesh.position.y = 1.05;

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.5, 0.78, 36),
    new THREE.MeshBasicMaterial({
      color: 0x2ad4ff,
      transparent: true,
      opacity: 0.32,
      side: THREE.DoubleSide,
    })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.02;

  group.add(mesh, ring);
  group.position.set(x, 0, z);
  world.add(group);

  crystals.push({
    group,
    mesh,
    ring,
    x,
    z,
    taken: false,
    phase: Math.random() * Math.PI * 2,
  });
}

/* -------------------------------- Tor ------------------------------- */

const GOAL = { x: 0, z: -11.2, r: 1.25 };

const goalGroup = new THREE.Group();

const goalRing = new THREE.Mesh(
  new THREE.TorusGeometry(GOAL.r, 0.11, 12, 56),
  new THREE.MeshStandardMaterial({
    color: 0xc9a8ff,
    emissive: 0x6a3cff,
    emissiveIntensity: 1,
    roughness: 0.3,
    metalness: 0.4,
  })
);
goalRing.rotation.x = -Math.PI / 2;
goalRing.position.y = 0.06;

const goalDisc = new THREE.Mesh(
  new THREE.CircleGeometry(GOAL.r - 0.05, 48),
  new THREE.MeshBasicMaterial({
    color: 0x7b5cff,
    transparent: true,
    opacity: 0.1,
    side: THREE.DoubleSide,
  })
);
goalDisc.rotation.x = -Math.PI / 2;
goalDisc.position.y = 0.03;

const goalLight = new THREE.PointLight(0x8a63ff, 0, 9, 2);
goalLight.position.y = 1.1;

goalGroup.add(goalRing, goalDisc, goalLight);
goalGroup.position.set(GOAL.x, 0, GOAL.z);
world.add(goalGroup);

/* ------------------------------- Zustand ---------------------------- */

const START = { x: 0, z: 10.5 };

const state = {
  started: false,
  won: false,
  elapsed: 0,
  collected: 0,
  ball: { x: START.x, z: START.z, vx: 0, vz: 0, rollX: 0, rollZ: 0 },
  tilt: { pitch: 0, roll: 0 },
  target: { pitch: 0, roll: 0 },
};

const sticks = {
  left: { id: null, ox: 0, oy: 0, x: 0, y: 0 },
  right: { id: null, ox: 0, oy: 0, x: 0, y: 0 },
};

const keys = new Set();

/* ------------------------------ Eingabe ----------------------------- */

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function updateNub(side) {
  const s = sticks[side];
  const nub = side === "left" ? ui.nubL : ui.nubR;
  nub.style.transform = `translate(-50%, -50%) translate(${s.x * MAX_STICK}px, ${
    s.y * MAX_STICK
  }px)`;
}

window.addEventListener(
  "pointerdown",
  (e) => {
    if (!state.started) return;
    const side = e.clientX < window.innerWidth * 0.5 ? "left" : "right";
    const s = sticks[side];
    if (s.id !== null) return;
    e.preventDefault();
    s.id = e.pointerId;
    s.ox = e.clientX;
    s.oy = e.clientY;
    s.x = 0;
    s.y = 0;
    updateNub(side);
  },
  { passive: false }
);

window.addEventListener(
  "pointermove",
  (e) => {
    for (const side of ["left", "right"]) {
      const s = sticks[side];
      if (s.id !== e.pointerId) continue;
      e.preventDefault();
      s.x = clamp((e.clientX - s.ox) / MAX_STICK, -1, 1);
      s.y = clamp((e.clientY - s.oy) / MAX_STICK, -1, 1);
      updateNub(side);
    }
  },
  { passive: false }
);

function releasePointer(e) {
  for (const side of ["left", "right"]) {
    const s = sticks[side];
    if (s.id !== e.pointerId) continue;
    s.id = null;
    s.x = 0;
    s.y = 0;
    updateNub(side);
  }
}

window.addEventListener("pointerup", releasePointer);
window.addEventListener("pointercancel", releasePointer);

window.addEventListener("keydown", (e) => {
  keys.add(e.key.toLowerCase());
  if (e.key.toLowerCase() === "r") resetRun();
});
window.addEventListener("keyup", (e) => keys.delete(e.key.toLowerCase()));

/* -------------------------------- Gyro ------------------------------ */

let gyroOn = false;
let gyroBase = null;

async function toggleGyro() {
  if (gyroOn) {
    window.removeEventListener("deviceorientation", onOrient);
    gyroOn = false;
    gyroBase = null;
    ui.gyroBtn.textContent = "Gyro · aus";
    ui.gyroBtn.classList.remove("on");
    return;
  }
  try {
    if (
      typeof DeviceOrientationEvent !== "undefined" &&
      typeof DeviceOrientationEvent.requestPermission === "function"
    ) {
      const res = await DeviceOrientationEvent.requestPermission();
      if (res !== "granted") return;
    }
    window.addEventListener("deviceorientation", onOrient);
    gyroOn = true;
    gyroBase = null;
    ui.gyroBtn.textContent = "Gyro · an";
    ui.gyroBtn.classList.add("on");
  } catch {
    /* Gerät ohne Gyro: Meldung wäre hier möglich, bewusst still */
  }
}

let gyroPitch = 0;
let gyroRoll = 0;

function onOrient(e) {
  if (e.beta === null || e.gamma === null) return;
  if (!gyroBase) gyroBase = { beta: e.beta, gamma: e.gamma };
  const k = 1.5;
  const toRad = Math.PI / 180;
  gyroPitch = clamp(-(e.beta - gyroBase.beta) * toRad * k, -1, 1);
  gyroRoll = clamp(-(e.gamma - gyroBase.gamma) * toRad * k, -1, 1);
}

ui.gyroBtn.addEventListener("click", toggleGyro);

/* ------------------------------ Spielfluss -------------------------- */

function resetRun() {
  state.ball.x = START.x;
  state.ball.z = START.z;
  state.ball.vx = 0;
  state.ball.vz = 0;
  state.tilt.pitch = 0;
  state.tilt.roll = 0;
  state.elapsed = 0;
  state.collected = 0;
  state.won = false;

  for (const c of crystals) {
    c.taken = false;
    c.group.visible = true;
    if (!c.group.parent) world.add(c.group);
  }

  goalRing.material.emissiveIntensity = 1;
  goalDisc.material.opacity = 0.1;
  goalLight.intensity = 0;

  ui.crystals.textContent = `0/${crystals.length}`;
  ui.time.textContent = "0:00";
  ui.overlay.classList.add("hidden");
  state.started = true;
}

function showStart() {
  state.started = false;
  ui.overlayTitle.textContent = "THINK BEYOND";
  ui.overlayText.textContent =
    "Neige die Welt mit deinen beiden Daumen. Linker Daumen kippt vor und zurück, rechter Daumen kippt seitlich. Sammle alle Splitter, dann öffnet sich das Tor.";
  ui.overlayHint.textContent = "Am Rechner: WASD oder Pfeiltasten";
  ui.startBtn.textContent = "Starten";
  ui.overlay.classList.remove("hidden");
}

function win() {
  state.won = true;
  const t = formatTime(state.elapsed);
  ui.overlayTitle.textContent = "GESCHAFFT";
  ui.overlayText.textContent = `Alle Splitter gesammelt in ${t}. Das Tor war weiter weg, als es aussah.`;
  ui.overlayHint.textContent = "R startet neu am Rechner";
  ui.startBtn.textContent = "Nochmal";
  ui.overlay.classList.remove("hidden");
}

ui.startBtn.addEventListener("click", () => {
  if (state.won) resetRun();
  else resetRun();
});

function formatTime(s) {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

/* ------------------------------- Physik ----------------------------- */

const gravityLocal = new THREE.Vector3();
const invQuat = new THREE.Quaternion();

function stepPhysics(dt) {
  world.rotation.set(state.tilt.pitch, 0, state.tilt.roll);
  invQuat.copy(world.quaternion).invert();
  gravityLocal.set(0, -GRAV, 0).applyQuaternion(invQuat);

  const b = state.ball;
  b.vx += gravityLocal.x * dt;
  b.vz += gravityLocal.z * dt;

  // Rollreibung
  const damp = Math.exp(-1.5 * dt);
  b.vx *= damp;
  b.vz *= damp;

  const speed = Math.hypot(b.vx, b.vz);
  const MAX_SPEED = 24;
  if (speed > MAX_SPEED) {
    b.vx = (b.vx / speed) * MAX_SPEED;
    b.vz = (b.vz / speed) * MAX_SPEED;
  }

  b.x += b.vx * dt;
  b.z += b.vz * dt;

  // Rand
  const lim = HALF - 0.3 - BALL_R;
  if (b.x > lim) {
    b.x = lim;
    b.vx = -Math.abs(b.vx) * 0.35;
  } else if (b.x < -lim) {
    b.x = -lim;
    b.vx = Math.abs(b.vx) * 0.35;
  }
  if (b.z > lim) {
    b.z = lim;
    b.vz = -Math.abs(b.vz) * 0.35;
  } else if (b.z < -lim) {
    b.z = -lim;
    b.vz = Math.abs(b.vz) * 0.35;
  }

  // Hindernisse
  for (const c of colliders) {
    const cx = clamp(b.x, c.x - c.hw, c.x + c.hw);
    const cz = clamp(b.z, c.z - c.hd, c.z + c.hd);
    let dx = b.x - cx;
    let dz = b.z - cz;
    const d2 = dx * dx + dz * dz;

    if (d2 < BALL_R * BALL_R) {
      if (d2 > 1e-6) {
        const d = Math.sqrt(d2);
        const nx = dx / d;
        const nz = dz / d;
        b.x += nx * (BALL_R - d);
        b.z += nz * (BALL_R - d);
        const vn = b.vx * nx + b.vz * nz;
        if (vn < 0) {
          b.vx -= 1.35 * vn * nx;
          b.vz -= 1.35 * vn * nz;
        }
      } else {
        // Kugelmitte steckt im Kasten: entlang der flacheren Achse hinaus
        const pushX = c.hw + BALL_R - Math.abs(b.x - c.x);
        const pushZ = c.hd + BALL_R - Math.abs(b.z - c.z);
        if (pushX < pushZ) {
          b.x += Math.sign(b.x - c.x || 1) * pushX;
          b.vx *= -0.35;
        } else {
          b.z += Math.sign(b.z - c.z || 1) * pushZ;
          b.vz *= -0.35;
        }
      }
    }
  }

  // Rollrotation der Kugel
  b.rollX += (b.vz / BALL_R) * dt;
  b.rollZ -= (b.vx / BALL_R) * dt;
}

/* ------------------------------ Einsammeln -------------------------- */

function updatePickups() {
  const b = state.ball;

  for (const c of crystals) {
    if (c.taken) continue;
    if (Math.hypot(b.x - c.x, b.z - c.z) < 1.15) {
      c.taken = true;
      c.group.visible = false;
      state.collected += 1;
      ui.crystals.textContent = `${state.collected}/${crystals.length}`;

      if (state.collected === crystals.length) {
        goalRing.material.emissiveIntensity = 2.6;
        goalDisc.material.opacity = 0.38;
        goalLight.intensity = 9;
      }
    }
  }

  if (
    !state.won &&
    state.collected === crystals.length &&
    Math.hypot(b.x - GOAL.x, b.z - GOAL.z) < GOAL.r
  ) {
    win();
  }
}

/* -------------------------------- Kamera ---------------------------- */

const focus = new THREE.Vector3(0, 0.5, 0);
const focusTarget = new THREE.Vector3();
const desired = new THREE.Vector3();
const CAM_OFFSET = new THREE.Vector3(0, 25, 23);

function updateCamera(dt, first) {
  // Kamera folgt der Kugel nur zu einem Teil, damit die Arena im Bild bleibt
  focusTarget.set(state.ball.x * 0.35, 0.5, state.ball.z * 0.25);

  const lerp = first ? 1 : 1 - Math.pow(0.0015, dt);
  focus.lerp(focusTarget, lerp);
  desired.copy(focus).add(CAM_OFFSET);
  camera.position.lerp(desired, lerp);
  camera.lookAt(focus);
}

/* -------------------------------- Loop ------------------------------ */

const clock = new THREE.Clock();
let elapsedTotal = 0;
let lastHud = 0;

function frame() {
  const dt = Math.min(clock.getDelta(), 1 / 30);
  elapsedTotal += dt;

  // Zielneigung aus Eingabe
  let tx = 0;
  let ty = 0;

  if (gyroOn) {
    tx = gyroRoll;
    ty = gyroPitch;
  } else {
    if (sticks.left.id !== null) ty = sticks.left.y;
    else if (keys.has("w") || keys.has("arrowup")) ty = -1;
    else if (keys.has("s") || keys.has("arrowdown")) ty = 1;

    if (sticks.right.id !== null) tx = sticks.right.x;
    else if (keys.has("d") || keys.has("arrowright")) tx = 1;
    else if (keys.has("a") || keys.has("arrowleft")) tx = -1;
  }

  if (Math.abs(tx) < 0.06) tx = 0;
  if (Math.abs(ty) < 0.06) ty = 0;

  state.target.pitch = clamp(ty, -1, 1) * MAX_TILT;
  state.target.roll = -clamp(tx, -1, 1) * MAX_TILT;

  const smooth = 1 - Math.pow(0.0001, dt);
  state.tilt.pitch += (state.target.pitch - state.tilt.pitch) * smooth;
  state.tilt.roll += (state.target.roll - state.tilt.roll) * smooth;

  if (state.started && !state.won) {
    state.elapsed += dt;
    const sub = 2;
    for (let i = 0; i < sub; i++) stepPhysics(dt / sub);
    updatePickups();
  } else {
    // Welt trotzdem leicht kippen, damit die Steuerung lebendig wirkt
    world.rotation.set(state.tilt.pitch, 0, state.tilt.roll);
  }

  // Kugel + Splitter animieren
  ball.position.set(state.ball.x, BALL_R, state.ball.z);
  ball.rotation.set(state.ball.rollX, 0, state.ball.rollZ);

  for (const c of crystals) {
    if (!c.group.visible) continue;
    c.mesh.rotation.y += dt * 1.6;
    c.mesh.position.y = 1.05 + Math.sin(elapsedTotal * 2 + c.phase) * 0.14;
    c.ring.material.opacity = 0.22 + Math.sin(elapsedTotal * 3 + c.phase) * 0.1;
  }

  if (state.collected === crystals.length) {
    goalRing.rotation.z += dt * 0.6;
  }

  updateCamera(dt, elapsedTotal < 0.2);

  if (elapsedTotal - lastHud > 0.1) {
    lastHud = elapsedTotal;
    ui.time.textContent = formatTime(state.elapsed);
  }

  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}

/* ------------------------------- Start ------------------------------ */

showStart();
updateCamera(0, true);
requestAnimationFrame(frame);

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

window.addEventListener("orientationchange", () => {
  setTimeout(() => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }, 250);
});
