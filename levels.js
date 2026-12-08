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

import { EXTRA_LEVELS } from "./levels-extra.js?v=neon10";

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

  // ---- 50 erzeugte Level (gen-levels.py), gleiche Fugen-Logik
  ...EXTRA_LEVELS,
];
