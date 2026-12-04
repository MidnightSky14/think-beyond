import * as THREE from "three";

/* ------------------------------------------------------------------ *
 * Level-Bau für "Think Beyond"
 *
 * Kern der Illusion: Jeder Balken ist ein schräges Brett im Nichts. Wenn
 * zwei Balken aus einem bestimmten Blickwinkel auf dem Bildschirm
 * zusammenfallen, liegt der ferne Balken exakt auf dem Sichtstrahl durch
 * die Kugel – und die Kugel rollt einfach hinüber, als wäre nichts.
 *
 * Deshalb werden die Levels rückwärts gebaut: Der Startbalken steht fest,
 * der nächste Balken wird genau auf den Sichtstrahl gelegt, der aus dem
 * Lösungswinkel durch die Kugel am Balkenende geht.
 * ------------------------------------------------------------------ */

export const BALL_R = 0.5;

// Kamera kreist um den Level-Mittelpunkt – nur der Winkel ist Spielsache
export const CAM = { r: 32, h: 19, fov: 55 };

export function cameraAt(orbit, yaw, r = CAM.r, h = CAM.h) {
  return new THREE.Vector3(
    orbit.x + Math.sin(yaw) * r,
    orbit.y + h,
    orbit.z + Math.cos(yaw) * r
  );
}

/* Punkt-in-Polygon für die Drehplatte (Koordinaten in der Plattenebene). */
export function pointInOutline(outline, u, v) {
  let inside = false;
  for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
    const ui = outline[i][0];
    const vi = outline[i][1];
    const uj = outline[j][0];
    const vj = outline[j][1];
    const crosses = vi > v !== vj > v;
    if (crosses && u < ((uj - ui) * (v - vi)) / (vj - vi) + ui) inside = !inside;
  }
  return inside;
}

// Lokales Koordinatensystem eines Balkens:
// U = Längsachse (zeigt bergab), V = Querachse, N = Flächennormale
export function basis(yaw, slope) {
  const c = Math.cos(slope);
  const s = Math.sin(slope);
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const rot = (x, y, z) => new THREE.Vector3(x * cy + z * sy, y, -x * sy + z * cy);
  const U = rot(c, -s, 0).normalize();
  const V = rot(0, 0, 1).normalize();
  const N = new THREE.Vector3().crossVectors(V, U).normalize();
  return { U, V, N };
}

export function makeSlab({ pos, yaw = 0, slope = 0.1, len, wid, thick = 2.4 }) {
  const { U, V, N } = basis(yaw, slope);
  return { pos: pos.clone(), yaw, slope, len, wid, thick, U, V, N };
}

export function onSlabPoint(s, lu, lv) {
  return s.pos.clone().addScaledVector(s.U, lu).addScaledVector(s.V, lv);
}

export function localOf(s, p) {
  const d = p.clone().sub(s.pos);
  return { lu: d.dot(s.U), lv: d.dot(s.V) };
}

/* Der Lösungswinkel ist der Moment, in dem der ferne Balken genau auf dem
 * Sichtstrahl durch die Kugel liegt. Wir bauen deshalb vom Blick aus:
 * Strahl von der Kamera durch die Kugel am Balkenende, und der nächste
 * Balken wird genau auf diesen Strahl gelegt. Damit ist jedes Level aus
 * seinem Lösungswinkel heraus garantiert lösbar.
 */
export function alignmentPoint(orbit, yaw, from, dist) {
  const C = cameraAt(orbit, yaw);
  const dir = from.clone().sub(C).normalize();
  return from.clone().addScaledVector(dir, dist);
}

/* ------------------------------- Level ------------------------------ */

const DEFS_MEDIUM = [
  {
    name: "Erster Blick",
    hint: "Dreh den Blick, bis der ferne Balken genau hinter der Kugel liegt. Dann greif die Kugel und lass sie los.",
    orbit: new THREE.Vector3(0, 0, 0),
    startYaw: 0,
    start: {
      pos: new THREE.Vector3(0, 2.5, 8),
      yaw: 1.15,
      slope: 0.11,
      len: 10,
      wid: 3.6,
    },
    startLu: -3.4,
    hops: [{ yaw: 0.75, slabYaw: 1.6, dist: 11, len: 10, wid: 3.6, slope: 0.06, enter: 0.36 }],
    pinLu: 0.3,
  },
  {
    name: "Seitwärts",
    hint: "Der Balken liegt nicht da, wo du ihn erwartest. Dreh weiter, bis er seitlich hinter der Kugel auftaucht.",
    orbit: new THREE.Vector3(0, 0, 0),
    startYaw: -0.3,
    start: {
      pos: new THREE.Vector3(-4, 3.0, 7),
      yaw: 0.8,
      slope: 0.13,
      len: 10,
      wid: 3.4,
    },
    startLu: -3.4,
    hops: [{ yaw: 0.92, slabYaw: 1.85, dist: 12, len: 11, wid: 3.6, slope: 0.06, enter: 0.36 }],
    pinLu: 0.3,
  },
  {
    name: "Zwei Sprünge",
    hint: "Zwei Balken, zwei Winkel. Erst der eine, dann dreh weiter für den letzten Satz zum Pin.",
    orbit: new THREE.Vector3(0, 0, 0),
    startYaw: 0.2,
    start: {
      pos: new THREE.Vector3(3, 3.2, 8),
      yaw: 1.35,
      slope: 0.12,
      len: 10,
      wid: 3.4,
    },
    startLu: -3.4,
    hops: [
      { yaw: 0.95, slabYaw: 1.7, dist: 10, len: 10, wid: 3.4, slope: 0, enter: 0.36 },
      { yaw: 1.85, slabYaw: 2.5, dist: 9, len: 10, wid: 3.6, slope: 0.06, enter: 0.36 },
    ],
    pinLu: 0.3,
  },
  {
    name: "Gegenlicht",
    hint: "Der nächste Balken liegt auf der anderen Seite. Dreh einmal quer über die ganze Szene.",
    orbit: new THREE.Vector3(0, 0, 0),
    startYaw: 0.9,
    start: {
      pos: new THREE.Vector3(1.5, 2.8, 7.5),
      yaw: 0.65,
      slope: 0.12,
      len: 10,
      wid: 3.4,
    },
    startLu: -3.4,
    hops: [{ yaw: -0.4, slabYaw: 1.05, dist: 11.5, len: 10.5, wid: 3.6, slope: 0.05, enter: 0.36 }],
    pinLu: 0.3,
  },
  {
    name: "Weit draußen",
    hint: "Weit hinter der Kugel, klein und leicht zu übersehen. Such den Punkt, an dem er genau aufsitzt.",
    orbit: new THREE.Vector3(0, 0, 0),
    startYaw: -0.2,
    start: {
      pos: new THREE.Vector3(-2.5, 3.4, 6.5),
      yaw: 1.5,
      slope: 0.14,
      len: 10,
      wid: 3.4,
    },
    startLu: -3.4,
    hops: [{ yaw: 0.55, slabYaw: 2.05, dist: 14, len: 11, wid: 3.6, slope: 0.03, enter: 0.36 }],
    pinLu: 0.3,
  },
  {
    name: "Drei Winkel",
    hint: "Drei Balken, drei Blickwinkel. Nach jedem Satz weiterdrehen – der letzte ist der engste.",
    orbit: new THREE.Vector3(0, 0, 0),
    startYaw: 0,
    start: {
      pos: new THREE.Vector3(2.5, 2.7, 8),
      yaw: 1.2,
      slope: 0.1,
      len: 10,
      wid: 3.4,
    },
    startLu: -3.4,
    hops: [
      { yaw: 0.6, slabYaw: 1.5, dist: 10, len: 10, wid: 3.4, slope: 0, enter: 0.36 },
      { yaw: 1.3, slabYaw: 2.2, dist: 9.5, len: 10, wid: 3.4, slope: 0, enter: 0.36 },
      { yaw: 2.15, slabYaw: 2.9, dist: 10.5, len: 10.5, wid: 3.6, slope: 0.06, enter: 0.36 },
    ],
    pinLu: 0.3,
  },
];

function buildLevel(def) {
  const orbit = def.orbit.clone();
  const slabs = [];
  const first = makeSlab({ ...def.start });
  slabs.push(first);

  const hops = [];
  let cur = first;

  for (const h of def.hops) {
    // Die Kugel verlässt den Balken am tiefen Ende – von dort geht der Strahl.
    const exit = onSlabPoint(cur, cur.len / 2, 0).addScaledVector(cur.N, BALL_R);
    const point = alignmentPoint(orbit, h.yaw, exit, h.dist);

    const slope = h.slope ?? cur.slope;
    const slabYaw = h.slabYaw ?? h.yaw;
    const b = basis(slabYaw, slope);
    const enter = (h.enter ?? 0.42) * h.len;
    // liegt in derselben Ebene wie der Trefferpunkt -> Ausrichtung bleibt exakt
    const pos = point.clone().addScaledVector(b.U, enter);

    const next = makeSlab({ pos, yaw: slabYaw, slope, len: h.len, wid: h.wid });
    slabs.push(next);
    hops.push({ yaw: h.yaw, slab: slabs.length - 1 });
    cur = next;
  }

  const last = slabs[slabs.length - 1];
  const pin = {
    slab: slabs.length - 1,
    lu: (def.pinLu ?? 0.3) * last.len,
    lv: def.pinLv ?? 0,
  };
  pin.point = onSlabPoint(last, pin.lu, pin.lv);

  const startLu = def.startLu ?? -first.len * 0.32;
  const start = { slab: 0, lu: startLu, lv: def.startLv ?? 0 };
  start.point = onSlabPoint(first, start.lu, start.lv);

  // Alles um den eigenen Schwerpunkt legen und die Kamera mitverschieben:
  // die Ausrichtung bleibt dabei erhalten, die Map steht aber mittig im Bild.
  const anchor = new THREE.Vector3();
  for (const s of slabs) anchor.add(s.pos);
  anchor.add(pin.point).divideScalar(slabs.length + 1);
  const shift = anchor.clone().multiplyScalar(-1);

  for (const s of slabs) s.pos.add(shift);
  pin.point.add(shift);
  start.point.add(shift);
  orbit.add(shift);

  const look = anchor.clone().add(shift); // Weltmitte

  return { ...def, orbit, slabs, pin, start, hops, look };
}

/* Drehplatte: eine einzige, krumm geschnittene Platte. Sie wird nicht
 * abgelaufen, sondern gekippt: je nachdem, wohin die Platte dreht, rollt die
 * Kugel eine andere Kante hinab. Die Form ist bewusst kantig – ein Kreuz mit
 * vier Armen, in dem die Kugel um zwei Ecken zum Pin muss.
 */
export function buildPlateLevel(def) {
  return {
    ...def,
    plate: true,
    outline: def.outline,
    start: { u: def.startU, v: def.startV },
    pin: { u: def.pinU, v: def.pinV },
    orbit: new THREE.Vector3(0, 0, 0),
    look: new THREE.Vector3(0, 0, 0),
  };
}

/* Leicht: dichter, breiter, flacher – wenig zu drehen, viel Toleranz */
const DEFS_EASY = [
  {
    name: "Erster Blick",
    orbit: new THREE.Vector3(0, 0, 0),
    startYaw: 0,
    start: { pos: new THREE.Vector3(0, 2.5, 8), yaw: 1.15, slope: 0.09, len: 10, wid: 4.2 },
    startLu: -3.4,
    hops: [{ yaw: 0.75, slabYaw: 1.6, dist: 8.5, len: 10.5, wid: 4.2, slope: 0.05, enter: 0.36 }],
    pinLu: 0.3,
  },
  {
    name: "Seitwärts",
    orbit: new THREE.Vector3(0, 0, 0),
    startYaw: -0.3,
    start: { pos: new THREE.Vector3(-4, 3.0, 7), yaw: 0.8, slope: 0.11, len: 10, wid: 4.2 },
    startLu: -3.4,
    hops: [{ yaw: 0.92, slabYaw: 1.85, dist: 9, len: 11, wid: 4.2, slope: 0.05, enter: 0.36 }],
    pinLu: 0.3,
  },
  {
    name: "Zwei Sprünge",
    orbit: new THREE.Vector3(0, 0, 0),
    startYaw: 0.2,
    start: { pos: new THREE.Vector3(3, 3.2, 8), yaw: 1.35, slope: 0.1, len: 10, wid: 4.2 },
    startLu: -3.4,
    hops: [
      { yaw: 0.95, slabYaw: 1.7, dist: 8, len: 10, wid: 4.2, slope: 0, enter: 0.36 },
      { yaw: 1.85, slabYaw: 2.5, dist: 7.5, len: 10, wid: 4.2, slope: 0.05, enter: 0.36 },
    ],
    pinLu: 0.3,
  },
  {
    name: "Gegenlicht",
    orbit: new THREE.Vector3(0, 0, 0),
    startYaw: 0.9,
    start: { pos: new THREE.Vector3(1.5, 2.8, 7.5), yaw: 0.65, slope: 0.1, len: 10, wid: 4.2 },
    startLu: -3.4,
    hops: [{ yaw: -0.4, slabYaw: 1.05, dist: 8.5, len: 10.5, wid: 4.2, slope: 0.05, enter: 0.36 }],
    pinLu: 0.3,
  },
  {
    name: "Weit draußen",
    orbit: new THREE.Vector3(0, 0, 0),
    startYaw: -0.2,
    start: { pos: new THREE.Vector3(-2.5, 3.4, 6.5), yaw: 1.5, slope: 0.12, len: 10, wid: 4.2 },
    startLu: -3.4,
    hops: [{ yaw: 0.55, slabYaw: 2.05, dist: 10, len: 11.5, wid: 4.2, slope: 0.05, enter: 0.36 }],
    pinLu: 0.3,
  },
  {
    name: "Drei Winkel",
    orbit: new THREE.Vector3(0, 0, 0),
    startYaw: 0,
    start: { pos: new THREE.Vector3(2.5, 2.7, 8), yaw: 1.2, slope: 0.1, len: 10, wid: 4.2 },
    startLu: -3.4,
    hops: [
      { yaw: 0.6, slabYaw: 1.5, dist: 8.5, len: 10, wid: 4.2, slope: 0, enter: 0.36 },
      { yaw: 1.3, slabYaw: 2.2, dist: 8, len: 10, wid: 4.2, slope: 0, enter: 0.36 },
      { yaw: 2.15, slabYaw: 2.9, dist: 8.5, len: 10.5, wid: 4.2, slope: 0.05, enter: 0.36 },
    ],
    pinLu: 0.3,
  },
];

/* Schwer: weiter weg, schmaler, steiler */
const DEFS_HARD = [
  {
    name: "Erster Blick",
    orbit: new THREE.Vector3(0, 0, 0),
    startYaw: 0,
    start: { pos: new THREE.Vector3(0, 2.5, 8), yaw: 1.15, slope: 0.15, len: 10, wid: 3.0 },
    startLu: -3.4,
    hops: [{ yaw: 0.75, slabYaw: 1.6, dist: 15, len: 10, wid: 2.8, slope: 0.09, enter: 0.36 }],
    pinLu: 0.3,
  },
  {
    name: "Seitwärts",
    orbit: new THREE.Vector3(0, 0, 0),
    startYaw: -0.3,
    start: { pos: new THREE.Vector3(-4, 3.0, 7), yaw: 0.8, slope: 0.16, len: 10, wid: 3.0 },
    startLu: -3.4,
    hops: [{ yaw: 0.92, slabYaw: 1.85, dist: 16, len: 11, wid: 2.8, slope: 0.09, enter: 0.36 }],
    pinLu: 0.3,
  },
  {
    name: "Zwei Sprünge",
    orbit: new THREE.Vector3(0, 0, 0),
    startYaw: 0.2,
    start: { pos: new THREE.Vector3(3, 3.2, 8), yaw: 1.35, slope: 0.15, len: 10, wid: 3.0 },
    startLu: -3.4,
    hops: [
      { yaw: 0.95, slabYaw: 1.7, dist: 13.5, len: 10, wid: 2.8, slope: 0, enter: 0.36 },
      { yaw: 1.85, slabYaw: 2.5, dist: 13, len: 10, wid: 2.8, slope: 0.08, enter: 0.36 },
    ],
    pinLu: 0.3,
  },
  {
    name: "Gegenlicht",
    orbit: new THREE.Vector3(0, 0, 0),
    startYaw: 0.9,
    start: { pos: new THREE.Vector3(1.5, 2.8, 7.5), yaw: 0.65, slope: 0.15, len: 10, wid: 3.0 },
    startLu: -3.4,
    hops: [{ yaw: -0.4, slabYaw: 1.05, dist: 15.5, len: 10.5, wid: 2.8, slope: 0.09, enter: 0.36 }],
    pinLu: 0.3,
  },
  {
    name: "Weit draußen",
    orbit: new THREE.Vector3(0, 0, 0),
    startYaw: -0.2,
    start: { pos: new THREE.Vector3(-2.5, 3.4, 6.5), yaw: 1.5, slope: 0.16, len: 10, wid: 3.0 },
    startLu: -3.4,
    hops: [{ yaw: 0.55, slabYaw: 2.05, dist: 17, len: 12, wid: 2.9, slope: 0.05, enter: 0.36 }],
    pinLu: 0.3,
  },
  {
    name: "Drei Winkel",
    orbit: new THREE.Vector3(0, 0, 0),
    startYaw: 0,
    start: { pos: new THREE.Vector3(2.5, 2.7, 8), yaw: 1.2, slope: 0.14, len: 10, wid: 3.0 },
    startLu: -3.4,
    hops: [
      { yaw: 0.6, slabYaw: 1.5, dist: 14, len: 10, wid: 2.9, slope: 0, enter: 0.36 },
      { yaw: 1.3, slabYaw: 2.2, dist: 13, len: 10, wid: 2.9, slope: 0, enter: 0.36 },
      { yaw: 2.15, slabYaw: 2.9, dist: 14.5, len: 10.5, wid: 2.9, slope: 0.08, enter: 0.36 },
    ],
    pinLu: 0.3,
  },
  /* Ein einziges windschiefes Brett: Die Stücke stehen quer zueinander,
   * als wäre eine Platte verbogen worden. Nur Drehen hilft – erst sitzt das
   * Zwischenstück hinter der Kugel, dann die letzte Platte.
   */
  {
    name: "Krumme Platte",
    orbit: new THREE.Vector3(0, 0, 0),
    startYaw: 0.1,
    start: { pos: new THREE.Vector3(-2, 2.9, 7.5), yaw: 1.95, slope: 0.14, len: 10, wid: 3.0 },
    startLu: -3.5,
    hops: [
      { yaw: 0.7, slabYaw: 2.85, dist: 14, len: 6, wid: 5.4, slope: 0.06, enter: 0.3 },
      { yaw: 1.9, slabYaw: 0.5, dist: 14.5, len: 9, wid: 2.9, slope: 0.1, enter: 0.3 },
    ],
    pinLu: 0.3,
  },
  /* Nur eine einzige Platte – aber sie wird gedreht, nicht der Blick.
   * Kippt sie, rollt die Kugel dorthin, wo es abwärts geht.
   */
  {
    name: "Drehscheibe",
    plate: true,
    // Kreuz mit vier Armen (Breite 4.4, Spannweite 13)
    outline: [
      [-2.2, -6.5],
      [2.2, -6.5],
      [2.2, -2.2],
      [6.5, -2.2],
      [6.5, 2.2],
      [2.2, 2.2],
      [2.2, 6.5],
      [-2.2, 6.5],
      [-2.2, 2.2],
      [-6.5, 2.2],
      [-6.5, -2.2],
      [-2.2, -2.2],
    ],
    startU: 0,
    startV: -5,
    startTilt: -0.25,
    pinU: -5,
    pinV: 0,
    tilt: 0.14,
    plateYaw: 0.25,
    camYaw: 0.25,
    camR: 21,
    camH: 15,
  },
];

const build = (def) => (def.plate ? buildPlateLevel(def) : buildLevel(def));

export const LEVELS_BY_DIFF = {
  easy: DEFS_EASY.map(build),
  medium: DEFS_MEDIUM.map(build),
  hard: DEFS_HARD.map(build),
};

export function levelsFor(diff) {
  return LEVELS_BY_DIFF[diff] ?? LEVELS_BY_DIFF.medium;
}

export const LEVELS = LEVELS_BY_DIFF.medium;
