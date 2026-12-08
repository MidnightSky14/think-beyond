/**
 * Level-Daten für "Illusion Bowling".
 *
 * Reine Daten, keine Three.js-Imports – so lassen sich Level gefahrlos ergänzen.
 *
 * Aufbau eines Levels:
 *   name        Anzeigename
 *   hint        Hinweistext für den Hinweis-Button
 *   startOffset Startdrehung relativ zur Lösung (der Spieler muss dorthin drehen)
 *   parts       Geometrie, siehe buildPart() in main.js
 *   tracks      Rollbahnen der Kugel; points sind Kugel-Mittelpunkte (Oberfläche + Kugelradius)
 *   links       Paare [vonTrack, zuTrack]: an dieser Fuge "verbindet" die Illusion
 *   pin         Standpunkt des Pins
 *
 * Damit eine Fuge bei einer Drehung wirklich deckungsgleich wird, muss der
 * Versatz zwischen Fugen-Ende und Fugen-Anfang parallel zur Blickrichtung der
 * Kamera liegen. Die Kamera schaut entlang der Richtung (1, 0.85, 1); daraus
 * folgt für einen Höhenunterschied dy ein horizontaler Versatz von 1.664 * dy.
 * (Die Lösungsdrehung rechnet main.js selbst aus – die Zahlen müssen also nur
 * diese Versatzregel einhalten.)
 */

export const LEVELS = [
  // ---------------------------------------------------------------- Level 1
  {
    name: "Der Sprung",
    hint: "Dreh die Struktur, bis die beiden Stufen auf einer Linie liegen.",
    startOffset: 1.15,
    parts: [
      { type: "block", at: [-2.6, -1.0, 0], size: [4.6, 2.0, 3.4] },
      { type: "block", at: [4.1, 0.4, 0], size: [3.8, 2.2, 3.4] },
      { type: "pillar", at: [1.2, -1.7, -1.3], size: [0.7, 5.2, 0.7] },
    ],
    tracks: [
      { points: [[-4.2, 0.42, 0], [-0.3, 0.42, 0]] },
      { points: [[2.2, 1.92, 0], [5.6, 1.92, 0]] },
    ],
    links: [[0, 1]],
    pin: { at: [5.2, 1.5, 0] },
  },

  // ---------------------------------------------------------------- Level 2
  {
    name: "Die Lücke",
    hint: "Die zwei Rampen finden nur in einer Drehung zusammen.",
    startOffset: -0.85,
    parts: [
      { type: "ramp", from: [-5.0, 2.6, 0], to: [-1.4, 1.6, 0], width: 2.8 },
      { type: "ramp", from: [0.26, 0.6, 0], to: [3.6, -0.4, 0], width: 2.8 },
      { type: "block", at: [5.0, -1.2, 0], size: [2.8, 1.6, 3.0] },
      { type: "pillar", at: [-2.0, 0.2, -2.0], size: [0.8, 4.4, 0.8] },
    ],
    tracks: [
      { points: [[-4.6, 3.02, 0], [-1.4, 2.02, 0]] },
      { points: [[0.26, 1.02, 0], [3.6, 0.02, 0], [5.2, 0.02, 0]] },
    ],
    links: [[0, 1]],
    pin: { at: [5.0, -0.4, 0] },
  },

  // ---------------------------------------------------------------- Level 3
  {
    name: "Der Ring",
    hint: "Die Kugel soll in das Loch fallen – dreh sie in die Flugbahn.",
    startOffset: 0.95,
    parts: [
      { type: "block", at: [-2.8, 0.9, 0], size: [4.4, 2.0, 3.0] },
      { type: "ring", at: [1.56, 1.9, 0], size: [2.6, 2.6, 2.6], hole: 0.95 },
      { type: "ramp", from: [1.9, 0.6, 0], to: [4.6, 0.2, 0], width: 2.4 },
      { type: "block", at: [5.4, -0.6, 0], size: [2.6, 1.6, 3.0] },
    ],
    tracks: [
      { points: [[-4.4, 2.32, 0], [-0.6, 2.32, 0]] },
      {
        points: [
          [1.56, 3.62, 0],
          [1.56, 2.6, 0],
          [1.56, 1.3, 0],
          [2.6, 1.02, 0],
          [4.6, 0.62, 0],
          [5.4, 0.62, 0],
        ],
      },
    ],
    links: [[0, 1]],
    pin: { at: [5.6, 0.2, 0] },
  },

  // ---------------------------------------------------------------- Level 4
  {
    name: "Der Turm",
    hint: "Jede Halbrinne endet wo die nächste beginnt – nur nicht in jeder Drehung.",
    startOffset: -1.45,
    parts: [
      { type: "block", at: [-4.9, 4.6, 0], size: [3.0, 2.0, 3.0] },
      { type: "pipe", from: [-3.4, 5.6, 0], to: [-1.0, 4.6, 0], r: 0.85 },
      { type: "pipe", from: [-2.664, 3.6, 0], to: [0.0, 2.6, 0], r: 0.85 },
      { type: "pipe", from: [-1.664, 1.6, 0], to: [0.8, 0.6, 0], r: 0.85 },
      { type: "block", at: [0.5, -1.2, 0], size: [3.0, 1.6, 3.0] },
      { type: "pillar", at: [3.4, 2.0, -3.0], size: [1.0, 9.0, 1.0] },
      { type: "pillar", at: [-5.4, 1.6, -3.0], size: [0.8, 7.0, 0.8] },
    ],
    tracks: [
      { points: [[-5.8, 6.02, 0], [-3.4, 6.02, 0], [-1.0, 5.02, 0]] },
      { points: [[-2.664, 4.02, 0], [0.0, 3.02, 0]] },
      { points: [[-1.664, 2.02, 0], [0.8, 1.02, 0]] },
      { points: [[-0.864, 0.02, 0], [1.4, 0.02, 0]] },
    ],
    links: [[0, 1], [1, 2], [2, 3]],
    pin: { at: [1.0, -0.4, 0] },
  },

  // ---------------------------------------------------------------- Level 5
  {
    name: "Alles zusammen",
    hint: "Erst Rampe, dann Ring, dann noch eine Fuge – eine Drehung für alles.",
    startOffset: 1.15,
    parts: [
      { type: "block", at: [-4.7, 2.0, 0], size: [2.6, 2.0, 3.0] },
      { type: "ramp", from: [-3.4, 3.0, 0], to: [-0.8, 2.2, 0], width: 2.6 },
      { type: "ring", at: [0.698, 0.0, 0], size: [2.6, 2.6, 2.6], hole: 0.95 },
      { type: "ramp", from: [1.1, -1.3, 0], to: [3.2, -2.1, 0], width: 2.4 },
      { type: "block", at: [5.4, -3.6, 0], size: [2.4, 1.8, 2.8] },
      { type: "pillar", at: [0.0, 3.4, -2.2], size: [1.0, 9.0, 1.0] },
      { type: "hook", at: [5.6, -1.2, 0], r: 1.0 },
    ],
    tracks: [
      { points: [[-5.4, 3.42, 0], [-3.4, 3.42, 0], [-0.8, 2.62, 0]] },
      {
        points: [
          [0.698, 1.72, 0],
          [0.698, 0.4, 0],
          [0.698, -0.88, 0],
          [1.4, -0.88, 0],
          [3.2, -1.68, 0],
        ],
      },
      { points: [[4.198, -2.28, 0], [5.4, -2.28, 0]] },
    ],
    links: [[0, 1], [1, 2]],
    pin: { at: [5.6, -2.7, 0] },
  },

  // ---------------------------------------------------------------- Level 6
  {
    name: "Der Doppelsprung",
    hint: "Zwei Fugen auf einmal – beide Rampen müssen in dieselbe Richtung kippen.",
    startOffset: -0.7,
    parts: [
      { type: "block", at: [-3.6, 1.9, 0], size: [4.6, 2.0, 3.2] },
      { type: "ramp", from: [0.7, 1.7, 0], to: [3.3, 0.95, 0], width: 2.6 },
      { type: "ramp", from: [4.96, -0.05, 0], to: [7.4, -0.05, 0], width: 2.4 },
      { type: "block", at: [6.2, -0.95, 0], size: [2.6, 1.8, 3.0] },
      { type: "pillar", at: [-1.0, 0.5, -2.6], size: [0.7, 4.2, 0.7] },
      { type: "pillar", at: [3.0, -1.4, -2.2], size: [0.7, 3.2, 0.7] },
    ],
    tracks: [
      { points: [[-5.4, 3.32, 0], [-1.3, 3.32, 0]] },
      { points: [[0.7, 2.12, 0], [3.3, 1.37, 0]] },
      { points: [[4.96, 0.37, 0], [7.4, 0.37, 0]] },
    ],
    links: [[0, 1], [1, 2]],
    pin: { at: [6.6, -0.05, 0] },
  },

  // ---------------------------------------------------------------- Level 7
  {
    name: "Der Durchlass",
    hint: "Die Kugel fällt durch das Loch – nur in der einen Drehung trifft sie es.",
    startOffset: 1.35,
    parts: [
      { type: "block", at: [-3.0, 1.9, 0], size: [4.0, 2.0, 3.0] },
      { type: "ring", at: [0.96, 1.0, 0], size: [2.4, 2.4, 2.4], hole: 0.95 },
      { type: "pillar", at: [0.96, -1.6, 0], size: [0.8, 2.8, 0.8] },
      { type: "block", at: [3.4, -1.8, 0], size: [3.6, 1.8, 3.0] },
      { type: "pillar", at: [-4.4, -1.2, -2.2], size: [0.7, 4.0, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 3.32, 0], [-1.4, 3.32, 0]] },
      { points: [[0.96, 1.9, 0], [0.96, 1.0, 0], [0.96, 0.0, 0]] },
      { points: [[1.76, -0.48, 0], [5.0, -0.48, 0]] },
    ],
    links: [[0, 1], [1, 2]],
    pin: { at: [4.5, -0.9, 0] },
  },

  // ---------------------------------------------------------------- Level 8
  {
    name: "Die Kaskade",
    hint: "Drei Bahnen, zwei Fugen – eine Drehung muss beide treffen.",
    startOffset: -1.2,
    parts: [
      { type: "ramp", from: [-5.2, 3.98, 0], to: [-2.0, 3.18, 0], width: 2.6 },
      { type: "ramp", from: [-0.17, 2.08, 0], to: [2.6, 1.28, 0], width: 2.5 },
      { type: "ramp", from: [4.26, 0.28, 0], to: [6.9, 0.28, 0], width: 2.4 },
      { type: "block", at: [5.8, -0.62, 0], size: [2.6, 1.8, 3.0] },
      { type: "pillar", at: [-2.6, -1.0, -2.4], size: [0.7, 5.0, 0.7] },
      { type: "pillar", at: [1.2, -1.2, -2.0], size: [0.7, 4.6, 0.7] },
      { type: "pillar", at: [4.0, -0.2, -2.2], size: [0.6, 3.4, 0.6] },
    ],
    tracks: [
      { points: [[-5.0, 4.4, 0], [-2.0, 3.6, 0]] },
      { points: [[-0.17, 2.5, 0], [2.6, 1.7, 0]] },
      { points: [[4.26, 0.7, 0], [7.2, 0.7, 0]] },
    ],
    links: [[0, 1], [1, 2]],
    pin: { at: [6.2, 0.28, 0] },
  },

  // --------------------------------------------------- Level 9 · Der Faden
  {
    name: "Der Faden",
    hint: "Zwei Fugen, zwei Drehungen – antippen, drehen, weiterrollen.",
    startOffset: 0.62,
    tapToStop: true,
    phases: [0, 1],
    parts: [
      { type: "ramp", from: [0.31, 4.34, -2.2], to: [0.31, 3.84, 2.3], width: 2.5 },
      { type: "ramp", from: [-1.17, 2.3, 0.19], to: [1.83, 2.3, 0.19], width: 2.5 },
      { type: "ramp", from: [1.17, 0.75, -2.3], to: [-1.83, 0, -2.3], width: 2.5 },
    ],
    tracks: [
      { points: [[0.31, 4.76, -2.2], [0.31, 4.26, 2.3]] },
      { points: [[-1.17, 2.72, 0.19], [1.83, 2.72, 0.19]] },
      { points: [[1.17, 1.17, -2.3], [-1.83, 0.42, -2.3]] },
    ],
    links: [[0, 1], [1, 2]],
    pin: { at: [-1.45, 0.1, -2.3] },
  },

  // --------------------------------------------------- Level 10 · Der Umweg
  {
    name: "Der Umweg",
    hint: "Der Weg läuft in die Tiefe: erst drehen, dann die Kugel nachholen.",
    startOffset: 0.62,
    tapToStop: true,
    phases: [0, 1, 2],
    parts: [
      { type: "ramp", from: [-1, 7.38, 6.82], to: [-5, 7.38, 6.82], width: 2.5 },
      { type: "ramp", from: [-4.55, 5.84, 4.29], to: [0.95, 4.84, 4.29], width: 2.5 },
      { type: "ramp", from: [2.77, 3.29, 2.47], to: [2.77, 1.79, -2.03], width: 2.5 },
      { type: "ramp", from: [5, 0.25, -3.32], to: [5, 0, -6.82], width: 2.5 },
    ],
    tracks: [
      { points: [[-1, 7.8, 6.82], [-5, 7.8, 6.82]] },
      { points: [[-4.55, 6.26, 4.29], [0.95, 5.26, 4.29]] },
      { points: [[2.77, 3.71, 2.47], [2.77, 2.21, -2.03]] },
      { points: [[5, 0.67, -3.32], [5, 0.42, -6.82]] },
    ],
    links: [[0, 1], [1, 2], [2, 3]],
    pin: { at: [5, 0.03, -6.44] },
  },

  // --------------------------------------------------- Level 11 · Die Kette
  {
    name: "Die Kette",
    hint: "Drei Fugen auf einer Linie – ein Winkel, und die Kette rollt durch.",
    startOffset: 0.62,
    tapToStop: true,
    phases: [0, 1, 2],
    parts: [
      { type: "ramp", from: [1.36, 5.38, 6.85], to: [1.36, 5.38, 3.35], width: 2.5 },
      { type: "ramp", from: [-0.36, 3.58, 0.9], to: [3.64, 3.33, 0.9], width: 2.5 },
      { type: "ramp", from: [2.12, 2.04, -0.62], to: [-1.88, 1.54, -0.62], width: 2.5 },
      { type: "ramp", from: [-3.64, 0.25, -1.85], to: [-3.64, 0, -6.85], width: 2.5 },
    ],
    tracks: [
      { points: [[1.36, 5.8, 6.85], [1.36, 5.8, 3.35]] },
      { points: [[-0.36, 4, 0.9], [3.64, 3.75, 0.9]] },
      { points: [[2.12, 2.46, -0.62], [-1.88, 1.96, -0.62]] },
      { points: [[-3.64, 0.67, -1.85], [-3.64, 0.42, -6.85]] },
    ],
    links: [[0, 1], [1, 2], [2, 3]],
    pin: { at: [-3.64, 0.02, -6.47] },
  },

  // --------------------------------------------------- Level 12 · Der Schatten
  {
    name: "Der Schatten",
    hint: "Drei Fugen, drei Perspektiven – und dazwischen die Kugel stoppen.",
    startOffset: 0.62,
    tapToStop: true,
    phases: [0, 1, 2],
    parts: [
      { type: "ramp", from: [5.18, 6.36, 1.95], to: [5.18, 4.86, -2.05], width: 2.5 },
      { type: "ramp", from: [4.44, 3.57, -0.04], to: [-1.56, 3.07, -0.04], width: 2.5 },
      { type: "ramp", from: [-3.52, 1.53, 1.61], to: [-3.52, 1.53, -1.89], width: 2.5 },
      { type: "ramp", from: [-5.18, 0.5, -1.45], to: [-5.18, 0, 2.05], width: 2.5 },
    ],
    tracks: [
      { points: [[5.18, 6.78, 1.95], [5.18, 5.28, -2.05]] },
      { points: [[4.44, 3.99, -0.04], [-1.56, 3.49, -0.04]] },
      { points: [[-3.52, 1.95, 1.61], [-3.52, 1.95, -1.89]] },
      { points: [[-5.18, 0.92, -1.45], [-5.18, 0.42, 2.05]] },
    ],
    links: [[0, 1], [1, 2], [2, 3]],
    pin: { at: [-5.18, 0.05, 1.67] },
  },

  // --------------------------------------------------- Level 13 · Der Knick
  {
    name: "Der Knick",
    hint: "Die Struktur kippt bei jeder Fuge – roll erst nach dem Drehen weiter.",
    startOffset: 0.62,
    tapToStop: true,
    phases: [0, 1, 2],
    parts: [
      { type: "ramp", from: [-2.38, 6.39, 3.48], to: [-2.38, 5.64, -0.52], width: 2.5 },
      { type: "ramp", from: [-0.45, 3.84, -2.82], to: [-5.45, 3.84, -2.82], width: 2.5 },
      { type: "ramp", from: [-2.97, 2.3, -3.48], to: [3.03, 1.8, -3.48], width: 2.5 },
      { type: "ramp", from: [5.45, 0.25, -2.6], to: [5.45, 0, 1.9], width: 2.5 },
    ],
    tracks: [
      { points: [[-2.38, 6.81, 3.48], [-2.38, 6.06, -0.52]] },
      { points: [[-0.45, 4.26, -2.82], [-5.45, 4.26, -2.82]] },
      { points: [[-2.97, 2.72, -3.48], [3.03, 2.22, -3.48]] },
      { points: [[5.45, 0.67, -2.6], [5.45, 0.42, 1.9]] },
    ],
    links: [[0, 1], [1, 2], [2, 3]],
    pin: { at: [5.45, 0.02, 1.52] },
  },

  // --------------------------------------------------- Level 14 · Die Naht
  {
    name: "Die Naht",
    hint: "Vier Abschnitte, vier Blickwinkel: tippen, drehen, tippen.",
    startOffset: 0.62,
    tapToStop: true,
    phases: [0, 1, 2, 3],
    parts: [
      { type: "ramp", from: [3.67, 8.45, 2.2], to: [3.67, 7.7, -1.3], width: 2.5 },
      { type: "ramp", from: [6.56, 5.91, -0.53], to: [1.56, 5.91, -0.53], width: 2.5 },
      { type: "ramp", from: [4.02, 4.1, -2.25], to: [4.02, 4.1, 2.25], width: 2.5 },
      { type: "ramp", from: [2.74, 2.56, 0.03], to: [-0.76, 2.56, 0.03], width: 2.5 },
      { type: "ramp", from: [-3.06, 0.75, -1.9], to: [-6.56, 0, -1.9], width: 2.5 },
    ],
    tracks: [
      { points: [[3.67, 8.87, 2.2], [3.67, 8.12, -1.3]] },
      { points: [[6.56, 6.33, -0.53], [1.56, 6.33, -0.53]] },
      { points: [[4.02, 4.52, -2.25], [4.02, 4.52, 2.25]] },
      { points: [[2.74, 2.98, 0.03], [-0.76, 2.98, 0.03]] },
      { points: [[-3.06, 1.17, -1.9], [-6.56, 0.42, -1.9]] },
    ],
    links: [[0, 1], [1, 2], [2, 3], [3, 4]],
    pin: { at: [-6.18, 0.08, -1.9] },
  },

  // --------------------------------------------------- Level 15 · Der Zickzack
  {
    name: "Der Zickzack",
    hint: "Hin und her – nach jeder Fuge stimmt nur ein Winkel.",
    startOffset: 0.62,
    tapToStop: true,
    phases: [0, 1, 2, 3],
    parts: [
      { type: "ramp", from: [-3.82, 8.76, -4], to: [1.09, 8.52, -4], width: 2.5 },
      { type: "ramp", from: [3.86, 6.75, -2.99], to: [3.86, 5.27, 2.91], width: 2.5 },
      { type: "ramp", from: [2.57, 4.26, 4], to: [7, 2.78, 4], width: 2.5 },
      { type: "ramp", from: [4.62, 1.26, 3.13], to: [-1.28, 1.01, 3.13], width: 2.5 },
      { type: "ramp", from: [-2.57, 0, 2.05], to: [-7, 0, 2.05], width: 2.5 },
    ],
    tracks: [
      { points: [[-3.82, 9.18, -4], [1.09, 8.94, -4]] },
      { points: [[3.86, 7.17, -2.99], [3.86, 5.69, 2.91]] },
      { points: [[2.57, 4.68, 4], [7, 3.2, 4]] },
      { points: [[4.62, 1.68, 3.13], [-1.28, 1.43, 3.13]] },
      { points: [[-2.57, 0.42, 2.05], [-7, 0.42, 2.05]] },
    ],
    links: [[0, 1], [1, 2], [2, 3], [3, 4]],
    pin: { at: [-6.62, 0, 2.05] },
  },

  // --------------------------------------------------- Level 16 · Der Doppelbogen
  {
    name: "Der Doppelbogen",
    hint: "Zwei Fugen liegen fast übereinander: der Rest braucht Geduld.",
    startOffset: 0.62,
    tapToStop: true,
    phases: [0, 1, 2, 3],
    parts: [
      { type: "ramp", from: [7, 10.31, -5.04], to: [1.58, 9.08, -5.04], width: 2.5 },
      { type: "ramp", from: [-0.5, 7.56, -3.59], to: [-0.5, 6.82, 0.36], width: 2.5 },
      { type: "ramp", from: [-3.88, 4.79, 0.36], to: [1.55, 4.79, 0.36], width: 2.5 },
      { type: "ramp", from: [0.47, 3.26, 2.66], to: [-3.96, 3.01, 2.66], width: 2.5 },
      { type: "ramp", from: [-1.58, 0.99, 5.04], to: [-7, 0, 5.04], width: 2.5 },
    ],
    tracks: [
      { points: [[7, 10.73, -5.04], [1.58, 9.5, -5.04]] },
      { points: [[-0.5, 7.98, -3.59], [-0.5, 7.24, 0.36]] },
      { points: [[-3.88, 5.21, 0.36], [1.55, 5.21, 0.36]] },
      { points: [[0.47, 3.68, 2.66], [-3.96, 3.43, 2.66]] },
      { points: [[-1.58, 1.41, 5.04], [-7, 0.42, 5.04]] },
    ],
    links: [[0, 1], [1, 2], [2, 3], [3, 4]],
    pin: { at: [-6.62, 0.07, 5.04] },
  },

  // --------------------------------------------------- Level 17 · Die Spirale
  {
    name: "Die Spirale",
    hint: "Die Bahn zieht sich nach innen – jede Naht hat ihren Winkel.",
    startOffset: 0.62,
    tapToStop: true,
    phases: [0, 1, 2, 3],
    parts: [
      { type: "ramp", from: [-7, 7.18, 2.44], to: [-4.7, 6.36, 2.44], width: 2.5 },
      { type: "ramp", from: [-3.01, 5.34, 2.44], to: [-3.01, 4.52, -1.5], width: 2.5 },
      { type: "ramp", from: [-1.93, 3.51, -0.21], to: [2.01, 2.69, -0.21], width: 2.5 },
      { type: "ramp", from: [3.39, 1.67, -1.17], to: [7, 1.51, -1.17], width: 2.5 },
      { type: "ramp", from: [5.49, 0.33, -2.44], to: [2.21, 0, -2.44], width: 2.5 },
    ],
    tracks: [
      { points: [[-7, 7.6, 2.44], [-4.7, 6.78, 2.44]] },
      { points: [[-3.01, 5.76, 2.44], [-3.01, 4.94, -1.5]] },
      { points: [[-1.93, 3.93, -0.21], [2.01, 3.11, -0.21]] },
      { points: [[3.39, 2.09, -1.17], [7, 1.93, -1.17]] },
      { points: [[5.49, 0.75, -2.44], [2.21, 0.42, -2.44]] },
    ],
    links: [[0, 1], [1, 2], [2, 3], [3, 4]],
    pin: { at: [2.59, 0.04, -2.44] },
  },

  // --------------------------------------------------- Level 18 · Das Echo
  {
    name: "Das Echo",
    hint: "Dieselbe Lücke, vier Drehungen – eins nach dem anderen.",
    startOffset: 0.62,
    tapToStop: true,
    phases: [0, 1, 2, 3],
    parts: [
      { type: "ramp", from: [4.11, 9.83, 6.21], to: [7, 8.87, 6.21], width: 2.5 },
      { type: "ramp", from: [4.97, 7.38, 4.79], to: [0.16, 6.9, 4.79], width: 2.5 },
      { type: "ramp", from: [0.59, 5.41, 2.35], to: [0.59, 5.41, -3.43], width: 2.5 },
      { type: "ramp", from: [-3.68, 2.68, -1.88], to: [-3.68, 1.96, -6.21], width: 2.5 },
      { type: "ramp", from: [-3.15, 0.72, -4.22], to: [-7, 0, -4.22], width: 2.5 },
    ],
    tracks: [
      { points: [[4.11, 10.25, 6.21], [7, 9.29, 6.21]] },
      { points: [[4.97, 7.8, 4.79], [0.16, 7.32, 4.79]] },
      { points: [[0.59, 5.83, 2.35], [0.59, 5.83, -3.43]] },
      { points: [[-3.68, 3.1, -1.88], [-3.68, 2.38, -6.21]] },
      { points: [[-3.15, 1.14, -4.22], [-7, 0.42, -4.22]] },
    ],
    links: [[0, 1], [1, 2], [2, 3], [3, 4]],
    pin: { at: [-6.62, 0.07, -4.22] },
  },

  // --------------------------------------------------- Level 19 · Der Grat
  {
    name: "Der Grat",
    hint: "Fünf Abschnitte, fünf Drehungen: immer schön anhalten.",
    startOffset: 0.62,
    tapToStop: true,
    phases: [0, 1, 2, 3, 4],
    parts: [
      { type: "ramp", from: [-5.74, 14, -2.8], to: [-5.74, 12.77, 0.89], width: 2.5 },
      { type: "ramp", from: [-5.53, 11.29, 3.34], to: [-0.61, 10.06, 3.34], width: 2.5 },
      { type: "ramp", from: [1.62, 8.16, 5.57], to: [1.62, 7.55, 2.7], width: 2.5 },
      { type: "ramp", from: [3.66, 6.28, 2.16], to: [3.66, 6.08, -1.53], width: 2.5 },
      { type: "ramp", from: [5.44, 3.55, -5.35], to: [5.44, 2.93, -2.07], width: 2.5 },
      { type: "ramp", from: [5.74, 0.82, -5.57], to: [5.74, 0, -1.88], width: 2.5 },
    ],
    tracks: [
      { points: [[-5.74, 14.42, -2.8], [-5.74, 13.19, 0.89]] },
      { points: [[-5.53, 11.71, 3.34], [-0.61, 10.48, 3.34]] },
      { points: [[1.62, 8.58, 5.57], [1.62, 7.97, 2.7]] },
      { points: [[3.66, 6.7, 2.16], [3.66, 6.5, -1.53]] },
      { points: [[5.44, 3.97, -5.35], [5.44, 3.35, -2.07]] },
      { points: [[5.74, 1.24, -5.57], [5.74, 0.42, -1.88]] },
    ],
    links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]],
    pin: { at: [5.74, 0.08, -2.26] },
  },

  // --------------------------------------------------- Level 20 · Der letzte Blick
  {
    name: "Der letzte Blick",
    hint: "Die längste Kette: Fuge für Fuge zum Pin.",
    startOffset: 0.62,
    tapToStop: true,
    phases: [0, 1, 2, 3, 4],
    parts: [
      { type: "ramp", from: [3.17, 14, 1.95], to: [3.17, 12.91, -1.98], width: 2.5 },
      { type: "ramp", from: [5.57, 10.66, 0.89], to: [2.08, 9.79, 0.89], width: 2.5 },
      { type: "ramp", from: [5.7, 7.55, 1.85], to: [0.47, 6.24, 1.85], width: 2.5 },
      { type: "ramp", from: [2.16, 5.12, 1.06], to: [-2.2, 4.9, 1.06], width: 2.5 },
      { type: "ramp", from: [-2.65, 3.33, -1.51], to: [-2.65, 2.67, 1.98], width: 2.5 },
      { type: "ramp", from: [-5.7, 0.65, 0.56], to: [-0.47, 0, 0.56], width: 2.5 },
    ],
    tracks: [
      { points: [[3.17, 14.42, 1.95], [3.17, 13.33, -1.98]] },
      { points: [[5.57, 11.08, 0.89], [2.08, 10.21, 0.89]] },
      { points: [[5.7, 7.97, 1.85], [0.47, 6.66, 1.85]] },
      { points: [[2.16, 5.54, 1.06], [-2.2, 5.32, 1.06]] },
      { points: [[-2.65, 3.75, -1.51], [-2.65, 3.09, 1.98]] },
      { points: [[-5.7, 1.07, 0.56], [-0.47, 0.42, 0.56]] },
    ],
    links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]],
    pin: { at: [-0.85, 0.05, 0.56] },
  },
];
