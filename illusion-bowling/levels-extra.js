/**
 * 50 erzeugte Zusatz-Level für "Illusion Bowling".
 *
 * Jede Fuge ist so gebaut, dass sie bei genau einer Drehung im Bild
 * deckungsgleich liegt (Versatz parallel zur Blickrichtung der Kamera).
 * Bahn-Punkte sind Kugelmitten.
 *
 * tapToStop: Tippen startet und stoppt die Kugel.
 * phases:    Fugen mit unterschiedlicher nötiger Drehung – dazwischen
 *            muss angehalten und weitergedreht werden.
 *
 * Erzeugt mit gen-levels.py (nicht von Hand ändern).
 */

export const EXTRA_LEVELS = [
  {
    name: "Die Schräge",
    hint: "Block und Rampe finden nur in einer Drehung zusammen.",
    startOffset: -0.978,
    parts: [
      { type: "block", at: [-2.802, 0.921, 0], size: [3.497, 2.122, 3.293] },
      { type: "arch", at: [-2.642, 2.403, 0], r: 0.95 },
      { type: "ramp", from: [0.698, 0.84, 0], to: [3.543, 0.16, 0], width: 2.611 },
      { type: "pillar", at: [-4.5, -0.281, -2.1], size: [0.7, 3.967, 0.7] },
    ],
    tracks: [
      { points: [[-4.4, 2.403, 0], [-1.203, 2.403, 0]] },
      { points: [[0.698, 1.26, 0], [3.543, 0.58, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.843, 0.16, 0] },
  },

  {
    name: "Die Rinne",
    hint: "Zwei Halbrinnen – erst die richtige Drehung macht eine Bahn daraus.",
    startOffset: -0.852,
    parts: [
      { type: "pipe", from: [-4.3, 2.269, 0], to: [-1.392, 1.748, 0], r: 0.862 },
      { type: "arch", at: [-2.846, 2.428, 0], r: 0.95 },
      { type: "pipe", from: [0.666, 0.511, 0], to: [3.564, 0.08, 0], r: 0.89 },
    ],
    tracks: [
      { points: [[-4.3, 2.689, 0], [-1.392, 2.168, 0]] },
      { points: [[0.666, 0.931, 0], [3.564, 0.5, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.964, 0.08, 0] },
  },

  {
    name: "Die Treppe",
    hint: "Die Treppe endet in der Luft – das Landestück wartet woanders.",
    startOffset: 0.986,
    parts: [
      { type: "block", at: [-4.037, 3.023, 0], size: [1.266, 1, 2.305] },
      { type: "block", at: [-2.911, 2.721, 0], size: [1.266, 1, 2.305] },
      { type: "block", at: [-1.786, 2.419, 0], size: [1.266, 1, 2.305] },
      { type: "block", at: [1.799, 1.263, 0], size: [3.117, 1.372, 2.824] },
      { type: "pillar", at: [-1.2, 0.754, -2.1], size: [0.7, 3.577, 0.7] },
    ],
    tracks: [
      { points: [[-4.6, 3.943, 0], [-3.474, 3.943, 0], [-2.349, 3.641, 0], [-1.223, 3.339, 0]] },
      { points: [[0.391, 2.368, 0], [3.208, 2.368, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.508, 1.948, 0] },
  },

  {
    name: "Zwei Neigungen",
    hint: "Beide Rampen müssen in dieselbe Richtung kippen.",
    startOffset: -1.356,
    parts: [
      { type: "ramp", from: [-4.4, 2.406, 0], to: [-1.482, 2.003, 0], width: 2.657 },
      { type: "arch", at: [-2.941, 2.624, 0], r: 0.95 },
      { type: "ramp", from: [0.608, 0.747, 0], to: [3.462, -0.078, 0], width: 2.571 },
    ],
    tracks: [
      { points: [[-4.4, 2.826, 0], [-1.482, 2.423, 0]] },
      { points: [[0.608, 1.167, 0], [3.462, 0.342, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.762, -0.078, 0] },
  },

  {
    name: "Der Schlund",
    hint: "Die Kugel fällt durch das Loch – nur in der einen Drehung trifft sie es.",
    startOffset: -1.412,
    parts: [
      { type: "ramp", from: [-4.6, 2.769, 0], to: [-1.7, 2.284, 0], width: 2.632 },
      { type: "arch", at: [-3.005, 2.922, 0], r: 0.95 },
      { type: "ring", at: [-0.253, 0.915, 0], size: [2.3, 1, 2.3], hole: 0.95 },
      { type: "block", at: [2.215, -2.238, 0], size: [2.945, 1.467, 3.032] },
    ],
    tracks: [
      { points: [[-4.6, 3.189, 0], [-1.7, 2.704, 0]] },
      { points: [[-0.253, 1.835, 0], [-0.253, -0.395, 0]] },
      { points: [[0.893, -1.084, 0], [3.538, -1.084, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [2.838, -1.504, 0] },
  },

  {
    name: "Zwei Tore",
    hint: "Zwei Tore, ein Weg: dreh sie auf eine Linie.",
    startOffset: -1.363,
    parts: [
      { type: "block", at: [-2.84, 1.448, 0], size: [3.819, 1.685, 2.761] },
      { type: "arch", at: [-3.6, 2.711, 0], r: 0.974 },
      { type: "arch", at: [-1.9, 2.711, 0], r: 0.963 },
      { type: "ramp", from: [0.564, 1.302, 0], to: [3.516, 0.691, 0], width: 2.716 },
    ],
    tracks: [
      { points: [[-4.6, 2.711, 0], [-1.081, 2.711, 0]] },
      { points: [[0.564, 1.722, 0], [3.516, 1.111, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.816, 0.691, 0] },
  },

  {
    name: "Drei Stücke",
    hint: "Drei Stücke, zwei Fugen – eine Drehung muss beide treffen.",
    startOffset: -1.069,
    parts: [
      { type: "ramp", from: [-4.6, 2.636, 0], to: [-2.226, 2.331, 0], width: 2.4 },
      { type: "arch", at: [-3.413, 2.904, 0], r: 0.95 },
      { type: "pipe", from: [-0.878, 1.521, 0], to: [1.432, 1.101, 0], r: 0.797 },
      { type: "block", at: [3.948, -0.425, 0], size: [2.708, 1.475, 2.815] },
    ],
    tracks: [
      { points: [[-4.6, 3.056, 0], [-2.226, 2.751, 0]] },
      { points: [[-0.878, 1.941, 0], [1.432, 1.521, 0]] },
      { points: [[2.743, 0.733, 0], [5.152, 0.733, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [4.452, 0.313, 0] },
  },

  {
    name: "Der schmale Grat",
    hint: "Ein schmaler Grat: die Kugel braucht die richtige Flucht.",
    startOffset: -1.392,
    parts: [
      { type: "block", at: [-2.429, 1.64, 0], size: [3.842, 2.864, 1.079] },
      { type: "arch", at: [-2.429, 3.492, 0], r: 0.95 },
      { type: "ramp", from: [0.824, 2.181, 0], to: [3.76, 1.52, 0], width: 1.27 },
      { type: "pillar", at: [-3.2, 0.768, -2.1], size: [0.7, 4.647, 0.7] },
      { type: "pillar", at: [-0.2, 0.576, -2.1], size: [0.7, 4.032, 0.7] },
    ],
    tracks: [
      { points: [[-4.2, 3.492, 0], [-0.658, 3.492, 0]] },
      { points: [[0.824, 2.601, 0], [3.76, 1.94, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [3.06, 1.52, 0] },
  },

  {
    name: "Der lange Weg",
    hint: "Ein langer Lauf, eine Fuge, ein steiler Schluss.",
    startOffset: -1.183,
    parts: [
      { type: "block", at: [-2.797, 1.419, 0], size: [4.305, 2.074, 2.832] },
      { type: "arch", at: [-2.397, 2.876, 0], r: 0.95 },
      { type: "ramp", from: [0.916, 1.428, 0], to: [3.725, 0.524, 0], width: 2.92 },
    ],
    tracks: [
      { points: [[-4.8, 2.876, 0], [-0.795, 2.876, 0]] },
      { points: [[0.916, 1.848, 0], [3.725, 0.944, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [3.025, 0.524, 0] },
  },

  {
    name: "Das Plateau",
    hint: "Block und Rampe finden nur in einer Drehung zusammen.",
    startOffset: -0.937,
    parts: [
      { type: "block", at: [-2.812, 1.793, 0], size: [3.476, 1.864, 2.891] },
      { type: "arch", at: [-2.653, 3.145, 0], r: 0.95 },
      { type: "ramp", from: [0.581, 1.64, 0], to: [3.572, 0.959, 0], width: 2.839 },
      { type: "pillar", at: [-4.5, 0.64, -2.1], size: [0.7, 3.609, 0.7] },
    ],
    tracks: [
      { points: [[-4.4, 3.145, 0], [-1.224, 3.145, 0]] },
      { points: [[0.581, 2.06, 0], [3.572, 1.379, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.872, 0.959, 0] },
  },

  {
    name: "Der Fallturm",
    hint: "Hoch oben geht es los – und tief hinunter.",
    startOffset: 1.458,
    parts: [
      { type: "block", at: [-3.256, 3.584, 0], size: [2.588, 2.795, 3.177] },
      { type: "arch", at: [-3.256, 5.402, 0], r: 0.95 },
      { type: "ring", at: [0.435, 2.951, 0], size: [2.3, 1, 2.3], hole: 0.95 },
      { type: "ramp", from: [1.705, 0.103, 0], to: [4.627, -0.465, 0], width: 2.966 },
    ],
    tracks: [
      { points: [[-4.4, 5.402, 0], [-2.112, 5.402, 0]] },
      { points: [[0.435, 3.871, 0], [0.435, 1.286, 0]] },
      { points: [[1.705, 0.523, 0], [4.627, -0.045, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [3.927, -0.465, 0] },
  },

  {
    name: "Gegenlicht",
    hint: "Beide Rampen müssen in dieselbe Richtung kippen.",
    tip: "Tippen startet und stoppt die Kugel · Ziehen dreht",
    tapToStop: true,
    startOffset: -1.546,
    parts: [
      { type: "ramp", from: [4.4, 2.817, 0], to: [1.375, 2.052, 0], width: 2.652 },
      { type: "arch", at: [2.888, 2.854, 0], r: 0.95 },
      { type: "ramp", from: [-0.522, 0.912, 0], to: [-3.125, 0.341, 0], width: 2.84 },
    ],
    tracks: [
      { points: [[4.4, 3.237, 0], [1.375, 2.472, 0]] },
      { points: [[-0.522, 1.332, 0], [-3.125, 0.761, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [-2.425, 0.341, 0] },
  },

  {
    name: "Die Stufen",
    hint: "Die Treppe endet in der Luft – das Landestück wartet woanders.",
    startOffset: 1.34,
    parts: [
      { type: "block", at: [-4.03, 2.882, 0], size: [1.28, 1, 2.639] },
      { type: "block", at: [-2.89, 2.545, 0], size: [1.28, 1, 2.639] },
      { type: "block", at: [-1.75, 2.209, 0], size: [1.28, 1, 2.639] },
      { type: "block", at: [1.426, 1.062, 0], size: [2.995, 1.781, 2.624] },
      { type: "pillar", at: [-1.2, 0.257, -2.1], size: [0.7, 4.289, 0.7] },
    ],
    tracks: [
      { points: [[-4.6, 3.802, 0], [-3.46, 3.802, 0], [-2.32, 3.465, 0], [-1.18, 3.129, 0]] },
      { points: [[0.079, 2.373, 0], [2.774, 2.373, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.074, 1.953, 0] },
  },

  {
    name: "Die Fallfolge",
    hint: "Drei Stücke, zwei Fugen – eine Drehung muss beide treffen.",
    startOffset: -1.503,
    parts: [
      { type: "ramp", from: [-4.6, 3.003, 0], to: [-2.065, 2.495, 0], width: 2.476 },
      { type: "arch", at: [-3.332, 3.169, 0], r: 0.95 },
      { type: "block", at: [0.121, 0.976, 0], size: [2.612, 1.8, 3.074] },
      { type: "pipe", from: [2.533, 1.121, 0], to: [4.831, 0.748, 0], r: 0.895 },
    ],
    tracks: [
      { points: [[-4.6, 3.423, 0], [-2.065, 2.915, 0]] },
      { points: [[-1.035, 2.296, 0], [1.277, 2.296, 0]] },
      { points: [[2.533, 1.541, 0], [4.831, 1.168, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [4.131, 0.748, 0] },
  },

  {
    name: "Der Trichter",
    hint: "Die Kugel fällt durch das Loch – nur in der einen Drehung trifft sie es.",
    startOffset: 1.448,
    parts: [
      { type: "ramp", from: [-4.6, 2.692, 0], to: [-1.903, 2.319, 0], width: 2.966 },
      { type: "arch", at: [-3.117, 2.907, 0], r: 0.95 },
      { type: "ring", at: [-0.486, 0.967, 0], size: [2.3, 1, 2.3], hole: 0.95 },
      { type: "block", at: [2.271, -2.663, 0], size: [3.184, 1.792, 3] },
    ],
    tracks: [
      { points: [[-4.6, 3.112, 0], [-1.903, 2.739, 0]] },
      { points: [[-0.486, 1.887, 0], [-0.486, -0.557, 0]] },
      { points: [[0.829, -1.347, 0], [3.713, -1.347, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [3.013, -1.767, 0] },
  },

  {
    name: "Das Tor",
    hint: "Zwei Tore, ein Weg: dreh sie auf eine Linie.",
    startOffset: -1.344,
    parts: [
      { type: "block", at: [-2.866, 1.123, 0], size: [3.768, 1.926, 3.391] },
      { type: "arch", at: [-3.6, 2.506, 0], r: 0.974 },
      { type: "arch", at: [-1.9, 2.506, 0], r: 0.919 },
      { type: "ramp", from: [0.365, 1.186, 0], to: [3.223, 0.654, 0], width: 2.581 },
    ],
    tracks: [
      { points: [[-4.6, 2.506, 0], [-1.132, 2.506, 0]] },
      { points: [[0.365, 1.606, 0], [3.223, 1.074, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.523, 0.654, 0] },
  },

  {
    name: "Die Halbrinne",
    hint: "Zwei Halbrinnen – erst die richtige Drehung macht eine Bahn daraus.",
    startOffset: -1.532,
    parts: [
      { type: "pipe", from: [-4.3, 2.572, 0], to: [-1.544, 2.208, 0], r: 0.823 },
      { type: "arch", at: [-2.922, 2.81, 0], r: 0.95 },
      { type: "pipe", from: [-0.001, 1.281, 0], to: [2.863, 0.885, 0], r: 0.858 },
    ],
    tracks: [
      { points: [[-4.3, 2.992, 0], [-1.544, 2.628, 0]] },
      { points: [[-0.001, 1.701, 0], [2.863, 1.305, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.263, 0.885, 0] },
  },

  {
    name: "Die Pause",
    hint: "Vor der zweiten Fuge antippen, eine Vierteldrehung weiter, wieder antippen.",
    tip: "Tippen startet · Tippen stoppt · dann drehen und weiter",
    tapToStop: true,
    launchSpeed: 2.9,
    startOffset: -1.221,
    parts: [
      { type: "block", at: [-3.288, 1.454, 0], size: [2.923, 1.635, 2.93] },
      { type: "arch", at: [-3.157, 2.692, 0], r: 0.95 },
      { type: "block", at: [0.866, 0.703, 0], size: [3.323, 1.538, 3.215] },
      { type: "ramp", from: [2.378, 0.752, -1.198], to: [5.067, 0.195, -1.198], width: 2.973 },
    ],
    tracks: [
      { points: [[-4.6, 2.692, 0], [-1.977, 2.692, 0]] },
      { points: [[-0.646, 1.892, 0], [2.378, 1.892, 0]] },
      { points: [[2.378, 1.172, -1.198], [5.067, 0.615, -1.198]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    phases: [0, 1],
    pin: { at: [4.367, 0.195, -1.198] },
  },

  {
    name: "Der Grat",
    hint: "Ein schmaler Grat: die Kugel braucht die richtige Flucht.",
    startOffset: 0.879,
    parts: [
      { type: "block", at: [-2.645, 1.35, 0], size: [3.41, 2.826, 1.016] },
      { type: "arch", at: [-2.645, 3.183, 0], r: 0.95 },
      { type: "ramp", from: [0.591, 1.752, 0], to: [3.572, 1.079, 0], width: 1.254 },
      { type: "pillar", at: [-3.2, 0.525, -2.1], size: [0.7, 4.516, 0.7] },
      { type: "pillar", at: [-0.2, 0.749, -2.1], size: [0.7, 3.068, 0.7] },
    ],
    tracks: [
      { points: [[-4.2, 3.183, 0], [-1.09, 3.183, 0]] },
      { points: [[0.591, 2.172, 0], [3.572, 1.499, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.872, 1.079, 0] },
  },

  {
    name: "Die Brücke",
    hint: "Ein langer Lauf, eine Fuge, ein steiler Schluss.",
    startOffset: -1.05,
    parts: [
      { type: "block", at: [-2.669, 1.761, 0], size: [4.562, 1.792, 3.374] },
      { type: "arch", at: [-2.243, 3.076, 0], r: 0.95 },
      { type: "ramp", from: [1.19, 1.618, 0], to: [4.149, 0.764, 0], width: 2.949 },
    ],
    tracks: [
      { points: [[-4.8, 3.076, 0], [-0.538, 3.076, 0]] },
      { points: [[1.19, 2.038, 0], [4.149, 1.184, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [3.449, 0.764, 0] },
  },

  {
    name: "Der Absatz",
    hint: "Block und Rampe finden nur in einer Drehung zusammen.",
    startOffset: -0.958,
    parts: [
      { type: "block", at: [2.757, 1.095, 0], size: [3.585, 1.59, 2.905] },
      { type: "arch", at: [2.593, 2.31, 0], r: 0.95 },
      { type: "ramp", from: [-0.285, 1.049, 0], to: [-2.914, 0.642, 0], width: 2.936 },
      { type: "pillar", at: [4.5, -0.024, -2.1], size: [0.7, 3.268, 0.7] },
    ],
    tracks: [
      { points: [[4.4, 2.31, 0], [1.115, 2.31, 0]] },
      { points: [[-0.285, 1.469, 0], [-2.914, 1.062, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [-2.214, 0.642, 0] },
  },

  {
    name: "Drei Bahnen",
    hint: "Drei Stücke, zwei Fugen – eine Drehung muss beide treffen.",
    startOffset: -1.484,
    parts: [
      { type: "pipe", from: [-4.6, 2.658, 0], to: [-2.045, 2.136, 0], r: 0.799 },
      { type: "arch", at: [-3.322, 2.817, 0], r: 0.95 },
      { type: "block", at: [0.155, 0.739, 0], size: [2.697, 1.59, 2.797] },
      { type: "ramp", from: [2.722, 0.711, 0], to: [5.321, 0.164, 0], width: 2.921 },
    ],
    tracks: [
      { points: [[-4.6, 3.078, 0], [-2.045, 2.556, 0]] },
      { points: [[-1.044, 1.954, 0], [1.353, 1.954, 0]] },
      { points: [[2.722, 1.131, 0], [5.321, 0.584, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [4.621, 0.164, 0] },
  },

  {
    name: "Der Abgrund",
    hint: "Hoch oben geht es los – und tief hinunter.",
    startOffset: -0.997,
    parts: [
      { type: "block", at: [3.179, 3.716, 0], size: [2.743, 2.891, 3.338] },
      { type: "arch", at: [3.179, 5.581, 0], r: 0.95 },
      { type: "ring", at: [-0.712, 3.057, 0], size: [2.3, 1, 2.3], hole: 0.95 },
      { type: "ramp", from: [-2.359, 0.308, 0], to: [-5.196, -0.227, 0], width: 2.484 },
    ],
    tracks: [
      { points: [[4.4, 5.581, 0], [1.957, 5.581, 0]] },
      { points: [[-0.712, 3.977, 0], [-0.712, 1.717, 0]] },
      { points: [[-2.359, 0.728, 0], [-5.196, 0.193, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [-4.496, -0.227, 0] },
  },

  {
    name: "Die Staffel",
    hint: "Die Treppe endet in der Luft – das Landestück wartet woanders.",
    startOffset: 0.884,
    parts: [
      { type: "block", at: [-4.027, 3.034, 0], size: [1.286, 1, 2.631] },
      { type: "block", at: [-2.881, 2.756, 0], size: [1.286, 1, 2.631] },
      { type: "block", at: [-1.735, 2.478, 0], size: [1.286, 1, 2.631] },
      { type: "block", at: [1.997, 1.024, 0], size: [3.261, 1.891, 3.126] },
      { type: "pillar", at: [-1.2, 0.773, -2.1], size: [0.7, 3.562, 0.7] },
    ],
    tracks: [
      { points: [[-4.6, 3.954, 0], [-3.454, 3.954, 0], [-2.308, 3.676, 0], [-1.161, 3.398, 0]] },
      { points: [[0.516, 2.389, 0], [3.477, 2.389, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.777, 1.969, 0] },
  },

  {
    name: "Der Kessel",
    hint: "Die Kugel fällt durch das Loch – nur in der einen Drehung trifft sie es.",
    startOffset: 1.456,
    parts: [
      { type: "ramp", from: [-4.6, 3.04, 0], to: [-1.826, 2.57, 0], width: 2.434 },
      { type: "arch", at: [-3.074, 3.202, 0], r: 0.95 },
      { type: "ring", at: [-0.381, 1.202, 0], size: [2.3, 1, 2.3], hole: 0.95 },
      { type: "block", at: [2.229, -2.488, 0], size: [2.913, 1.94, 3.182] },
    ],
    tracks: [
      { points: [[-4.6, 3.46, 0], [-1.826, 2.99, 0]] },
      { points: [[-0.381, 2.122, 0], [-0.381, -0.314, 0]] },
      { points: [[0.922, -1.098, 0], [3.536, -1.098, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [2.836, -1.518, 0] },
  },

  {
    name: "Die Platte",
    hint: "Beide Rampen müssen in dieselbe Richtung kippen.",
    tip: "Tippen startet und stoppt die Kugel · Ziehen dreht",
    tapToStop: true,
    startOffset: -1.338,
    parts: [
      { type: "ramp", from: [-4.4, 2.366, 0], to: [-1.461, 1.937, 0], width: 2.838 },
      { type: "arch", at: [-2.931, 2.571, 0], r: 0.95 },
      { type: "ramp", from: [0.21, 0.932, 0], to: [2.929, 0.164, 0], width: 2.552 },
    ],
    tracks: [
      { points: [[-4.4, 2.786, 0], [-1.461, 2.357, 0]] },
      { points: [[0.21, 1.352, 0], [2.929, 0.584, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.229, 0.164, 0] },
  },

  {
    name: "Das Fenster",
    hint: "Zwei Tore, ein Weg: dreh sie auf eine Linie.",
    startOffset: 1.205,
    parts: [
      { type: "block", at: [-2.723, 1.097, 0], size: [4.054, 1.847, 2.721] },
      { type: "arch", at: [-3.6, 2.44, 0], r: 0.986 },
      { type: "arch", at: [-1.9, 2.44, 0], r: 0.96 },
      { type: "ramp", from: [0.68, 1.103, 0], to: [3.287, 0.646, 0], width: 2.738 },
    ],
    tracks: [
      { points: [[-4.6, 2.44, 0], [-0.846, 2.44, 0]] },
      { points: [[0.68, 1.523, 0], [3.287, 1.066, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.587, 0.646, 0] },
  },

  {
    name: "Die Furche",
    hint: "Drei Stücke, zwei Fugen – eine Drehung muss beide treffen.",
    startOffset: -1.449,
    parts: [
      { type: "pipe", from: [-4.6, 2.419, 0], to: [-2.144, 1.863, 0], r: 0.82 },
      { type: "arch", at: [-3.372, 2.561, 0], r: 0.95 },
      { type: "ramp", from: [-0.927, 1.132, 0], to: [1.592, 0.798, 0], width: 2.853 },
      { type: "block", at: [4.221, -0.863, 0], size: [2.574, 1.527, 2.99] },
    ],
    tracks: [
      { points: [[-4.6, 2.839, 0], [-2.144, 2.283, 0]] },
      { points: [[-0.927, 1.552, 0], [1.592, 1.218, 0]] },
      { points: [[3.084, 0.321, 0], [5.358, 0.321, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [4.658, -0.099, 0] },
  },

  {
    name: "Die Kante",
    hint: "Block und Rampe finden nur in einer Drehung zusammen.",
    startOffset: 1.203,
    parts: [
      { type: "block", at: [-2.703, 1.63, 0], size: [3.695, 1.78, 2.902] },
      { type: "arch", at: [-2.533, 2.94, 0], r: 0.95 },
      { type: "ramp", from: [0.889, 1.382, 0], to: [3.608, 0.905, 0], width: 2.43 },
      { type: "pillar", at: [-4.5, 0.396, -2.1], size: [0.7, 3.689, 0.7] },
    ],
    tracks: [
      { points: [[-4.4, 2.94, 0], [-1.005, 2.94, 0]] },
      { points: [[0.889, 1.802, 0], [3.608, 1.325, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.908, 0.905, 0] },
  },

  {
    name: "Der Riss",
    hint: "Zwei Halbrinnen – erst die richtige Drehung macht eine Bahn daraus.",
    startOffset: -0.935,
    parts: [
      { type: "pipe", from: [-4.3, 2.958, 0], to: [-1.235, 2.561, 0], r: 0.849 },
      { type: "arch", at: [-2.768, 3.179, 0], r: 0.95 },
      { type: "pipe", from: [0.397, 1.58, 0], to: [3.284, 1.19, 0], r: 0.856 },
    ],
    tracks: [
      { points: [[-4.3, 3.378, 0], [-1.235, 2.981, 0]] },
      { points: [[0.397, 2, 0], [3.284, 1.61, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.684, 1.19, 0] },
  },

  {
    name: "Der Halt",
    hint: "Zweimal anhalten und weiterdrehen – jede Fuge braucht ihre eigene Vierteldrehung.",
    tip: "Tippen startet · Tippen stoppt · dann neu drehen",
    tapToStop: true,
    launchSpeed: 2.6,
    startOffset: -1.028,
    parts: [
      { type: "block", at: [-3.65, 1.98, 0], size: [2.6, 1.6, 2.9] },
      { type: "arch", at: [-3.65, 3.2, 0], r: 0.95 },
      { type: "block", at: [0.098, 1.38, 0], size: [3, 1.3, 2.9] },
      { type: "block", at: [2.698, 0.73, -1.165], size: [2.8, 1.2, 2.9] },
      { type: "ramp", from: [5.112, 0.63, -1.165], to: [7.712, 0.13, -1.165], width: 2.901 },
    ],
    tracks: [
      { points: [[-4.8, 3.2, 0], [-2.5, 3.2, 0]] },
      { points: [[-1.252, 2.45, 0], [1.448, 2.45, 0]] },
      { points: [[1.448, 1.75, -1.165], [3.948, 1.75, -1.165]] },
      { points: [[5.112, 1.05, -1.165], [7.712, 0.55, -1.165]] },
    ],
    links: [
      [0, 1],
      [1, 2],
      [2, 3],
    ],
    phases: [0, 1, 2],
    pin: { at: [7.012, 0.13, -1.165] },
  },

  {
    name: "Die Stiege",
    hint: "Die Treppe endet in der Luft – das Landestück wartet woanders.",
    startOffset: -1.143,
    parts: [
      { type: "block", at: [4.051, 2.471, 0], size: [1.238, 1, 2.448] },
      { type: "block", at: [2.954, 2.209, 0], size: [1.238, 1, 2.448] },
      { type: "block", at: [1.856, 1.947, 0], size: [1.238, 1, 2.448] },
      { type: "block", at: [-1.706, 0.568, 0], size: [3.041, 1.785, 2.984] },
      { type: "pillar", at: [1.2, 0.399, -2.1], size: [0.7, 3.184, 0.7] },
    ],
    tracks: [
      { points: [[4.6, 3.391, 0], [3.502, 3.391, 0], [2.405, 3.129, 0], [1.307, 2.867, 0]] },
      { points: [[-0.335, 1.88, 0], [-3.076, 1.88, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [-2.376, 1.46, 0] },
  },

  {
    name: "Der Spalt",
    hint: "Beide Rampen müssen in dieselbe Richtung kippen.",
    startOffset: 1.01,
    parts: [
      { type: "ramp", from: [-4.4, 3.023, 0], to: [-1.299, 2.416, 0], width: 2.76 },
      { type: "arch", at: [-2.85, 3.139, 0], r: 0.95 },
      { type: "ramp", from: [0.215, 1.506, 0], to: [2.958, 1.098, 0], width: 2.481 },
    ],
    tracks: [
      { points: [[-4.4, 3.443, 0], [-1.299, 2.836, 0]] },
      { points: [[0.215, 1.926, 0], [2.958, 1.518, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.258, 1.098, 0] },
  },

  {
    name: "Der Steg",
    hint: "Ein langer Lauf, eine Fuge, ein steiler Schluss.",
    startOffset: -1.108,
    parts: [
      { type: "block", at: [-2.671, 1.905, 0], size: [4.557, 1.719, 3.266] },
      { type: "arch", at: [-2.246, 3.184, 0], r: 0.95 },
      { type: "ramp", from: [1.359, 1.621, 0], to: [4.552, 0.698, 0], width: 2.484 },
    ],
    tracks: [
      { points: [[-4.8, 3.184, 0], [-0.543, 3.184, 0]] },
      { points: [[1.359, 2.041, 0], [4.552, 1.118, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [3.852, 0.698, 0] },
  },

  {
    name: "Das Nadelöhr",
    hint: "Die Kugel fällt durch das Loch – nur in der einen Drehung trifft sie es.",
    startOffset: -0.909,
    parts: [
      { type: "ramp", from: [-4.6, 3.289, 0], to: [-1.849, 2.885, 0], width: 2.622 },
      { type: "arch", at: [-3.087, 3.487, 0], r: 0.95 },
      { type: "ring", at: [-0.31, 1.46, 0], size: [2.3, 1, 2.3], hole: 0.95 },
      { type: "block", at: [2.034, -1.951, 0], size: [2.908, 1.511, 2.725] },
    ],
    tracks: [
      { points: [[-4.6, 3.709, 0], [-1.849, 3.305, 0]] },
      { points: [[-0.31, 2.38, 0], [-0.31, -0.151, 0]] },
      { points: [[0.73, -0.776, 0], [3.337, -0.776, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [2.637, -1.196, 0] },
  },

  {
    name: "Der schmale Weg",
    hint: "Ein schmaler Grat: die Kugel braucht die richtige Flucht.",
    tip: "Tippen startet und stoppt die Kugel · Ziehen dreht",
    tapToStop: true,
    startOffset: -1.061,
    parts: [
      { type: "block", at: [-2.65, 1.855, 0], size: [3.399, 2.431, 1.114] },
      { type: "arch", at: [-2.65, 3.491, 0], r: 0.95 },
      { type: "ramp", from: [0.267, 2.249, 0], to: [2.884, 1.587, 0], width: 1.171 },
      { type: "pillar", at: [-3.2, 0.814, -2.1], size: [0.7, 4.554, 0.7] },
      { type: "pillar", at: [-0.2, 0.634, -2.1], size: [0.7, 3.915, 0.7] },
    ],
    tracks: [
      { points: [[-4.2, 3.491, 0], [-1.101, 3.491, 0]] },
      { points: [[0.267, 2.669, 0], [2.884, 2.007, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.184, 1.587, 0] },
  },

  {
    name: "Die Biegung",
    hint: "Drei Stücke, zwei Fugen – eine Drehung muss beide treffen.",
    startOffset: -1.434,
    parts: [
      { type: "ramp", from: [4.6, 2.642, 0], to: [2.24, 2.164, 0], width: 2.433 },
      { type: "arch", at: [3.42, 2.823, 0], r: 0.95 },
      { type: "block", at: [-0.455, 0.459, 0], size: [2.898, 1.732, 3.152] },
      { type: "pipe", from: [-2.816, 0.687, 0], to: [-5.114, 0.214, 0], r: 0.891 },
    ],
    tracks: [
      { points: [[4.6, 3.062, 0], [2.24, 2.584, 0]] },
      { points: [[0.844, 1.745, 0], [-1.754, 1.745, 0]] },
      { points: [[-2.816, 1.107, 0], [-5.114, 0.634, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [-4.414, 0.214, 0] },
  },

  {
    name: "Der Überhang",
    hint: "Block und Rampe finden nur in einer Drehung zusammen.",
    startOffset: 1.366,
    parts: [
      { type: "block", at: [-2.799, 1.411, 0], size: [3.503, 2.02, 3.279] },
      { type: "arch", at: [-2.638, 2.841, 0], r: 0.95 },
      { type: "ramp", from: [0.166, 1.601, 0], to: [2.969, 1.136, 0], width: 2.871 },
      { type: "pillar", at: [-4.5, -0.043, -2.1], size: [0.7, 4.367, 0.7] },
    ],
    tracks: [
      { points: [[-4.4, 2.841, 0], [-1.197, 2.841, 0]] },
      { points: [[0.166, 2.021, 0], [2.969, 1.556, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.269, 1.136, 0] },
  },

  {
    name: "Der Durchblick",
    hint: "Zwei Tore, ein Weg: dreh sie auf eine Linie.",
    startOffset: 0.876,
    parts: [
      { type: "block", at: [-2.707, 1.384, 0], size: [4.086, 1.945, 3.277] },
      { type: "arch", at: [-3.6, 2.777, 0], r: 0.955 },
      { type: "arch", at: [-1.9, 2.777, 0], r: 0.94 },
      { type: "ramp", from: [0.983, 1.277, 0], to: [3.761, 0.874, 0], width: 2.578 },
    ],
    tracks: [
      { points: [[-4.6, 2.777, 0], [-0.814, 2.777, 0]] },
      { points: [[0.983, 1.697, 0], [3.761, 1.294, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [3.061, 0.874, 0] },
  },

  {
    name: "Der Sturz",
    hint: "Hoch oben geht es los – und tief hinunter.",
    startOffset: 1.391,
    parts: [
      { type: "block", at: [-3.196, 3.644, 0], size: [2.708, 2.689, 2.748] },
      { type: "arch", at: [-3.196, 5.408, 0], r: 0.95 },
      { type: "ring", at: [0.759, 2.834, 0], size: [2.3, 1, 2.3], hole: 0.95 },
      { type: "ramp", from: [2.247, 0.024, 0], to: [4.968, -0.535, 0], width: 2.6 },
    ],
    tracks: [
      { points: [[-4.4, 5.408, 0], [-1.992, 5.408, 0]] },
      { points: [[0.759, 3.754, 0], [0.759, 1.339, 0]] },
      { points: [[2.247, 0.444, 0], [4.968, -0.115, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [4.268, -0.535, 0] },
  },

  {
    name: "Die Wende",
    hint: "Vor der zweiten Fuge antippen, eine Vierteldrehung weiter, wieder antippen.",
    tip: "Tippen startet · Tippen stoppt · dann drehen und weiter",
    tapToStop: true,
    launchSpeed: 2.9,
    startOffset: 1.547,
    parts: [
      { type: "block", at: [3.322, 1.272, 0], size: [2.857, 1.862, 3.003] },
      { type: "arch", at: [3.194, 2.623, 0], r: 0.95 },
      { type: "block", at: [-0.802, 0.618, 0], size: [3.328, 1.57, 3.043] },
      { type: "ramp", from: [-2.316, 0.687, -1.191], to: [-5.196, 0.258, -1.191], width: 2.575 },
    ],
    tracks: [
      { points: [[4.6, 2.623, 0], [2.043, 2.623, 0]] },
      { points: [[0.712, 1.823, 0], [-2.316, 1.823, 0]] },
      { points: [[-2.316, 1.107, -1.191], [-5.196, 0.678, -1.191]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    phases: [0, 1],
    pin: { at: [-4.496, 0.258, -1.191] },
  },

  {
    name: "Der Bogen",
    hint: "Beide Rampen müssen in dieselbe Richtung kippen.",
    startOffset: -1.185,
    parts: [
      { type: "ramp", from: [-4.4, 2.182, 0], to: [-1.287, 1.72, 0], width: 2.483 },
      { type: "arch", at: [-2.843, 2.371, 0], r: 0.95 },
      { type: "ramp", from: [0.916, 0.396, 0], to: [3.659, -0.211, 0], width: 2.574 },
    ],
    tracks: [
      { points: [[-4.4, 2.602, 0], [-1.287, 2.14, 0]] },
      { points: [[0.916, 0.816, 0], [3.659, 0.209, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.959, -0.211, 0] },
  },

  {
    name: "Die Terrasse",
    hint: "Ein langer Lauf, eine Fuge, ein steiler Schluss.",
    tip: "Tippen startet und stoppt die Kugel · Ziehen dreht",
    tapToStop: true,
    startOffset: 0.908,
    parts: [
      { type: "block", at: [-2.736, 1.814, 0], size: [4.428, 1.626, 3.226] },
      { type: "arch", at: [-2.323, 3.047, 0], r: 0.95 },
      { type: "ramp", from: [1.069, 1.581, 0], to: [4.262, 0.788, 0], width: 2.452 },
    ],
    tracks: [
      { points: [[-4.8, 3.047, 0], [-0.672, 3.047, 0]] },
      { points: [[1.069, 2.001, 0], [4.262, 1.208, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [3.562, 0.788, 0] },
  },

  {
    name: "Die Furt",
    hint: "Zwei Halbrinnen – erst die richtige Drehung macht eine Bahn daraus.",
    startOffset: -1.069,
    parts: [
      { type: "pipe", from: [-4.3, 2.177, 0], to: [-1.315, 1.803, 0], r: 0.899 },
      { type: "arch", at: [-2.808, 2.41, 0], r: 0.95 },
      { type: "pipe", from: [0.757, 0.558, 0], to: [3.756, 0.185, 0], r: 0.896 },
    ],
    tracks: [
      { points: [[-4.3, 2.597, 0], [-1.315, 2.223, 0]] },
      { points: [[0.757, 0.978, 0], [3.756, 0.605, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [3.156, 0.185, 0] },
  },

  {
    name: "Die Schwellen",
    hint: "Die Treppe endet in der Luft – das Landestück wartet woanders.",
    startOffset: 1.527,
    parts: [
      { type: "block", at: [-4.072, 2.818, 0], size: [1.195, 1, 2.707] },
      { type: "block", at: [-3.017, 2.525, 0], size: [1.195, 1, 2.707] },
      { type: "block", at: [-1.962, 2.231, 0], size: [1.195, 1, 2.707] },
      { type: "block", at: [1.807, 0.925, 0], size: [3.149, 1.428, 3.023] },
      { type: "pillar", at: [-1.2, 0.692, -2.1], size: [0.7, 3.292, 0.7] },
    ],
    tracks: [
      { points: [[-4.6, 3.738, 0], [-3.545, 3.738, 0], [-2.489, 3.445, 0], [-1.434, 3.151, 0]] },
      { points: [[0.383, 2.059, 0], [3.231, 2.059, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.531, 1.639, 0] },
  },

  {
    name: "Die Schüssel",
    hint: "Die Kugel fällt durch das Loch – nur in der einen Drehung trifft sie es.",
    startOffset: 1.071,
    parts: [
      { type: "ramp", from: [-4.6, 3.227, 0], to: [-1.65, 2.913, 0], width: 2.836 },
      { type: "arch", at: [-2.978, 3.474, 0], r: 0.95 },
      { type: "ring", at: [-0.459, 1.697, 0], size: [2.3, 1, 2.3], hole: 0.95 },
      { type: "block", at: [2.303, -1.952, 0], size: [3.019, 1.735, 2.991] },
    ],
    tracks: [
      { points: [[-4.6, 3.647, 0], [-1.65, 3.333, 0]] },
      { points: [[-0.459, 2.617, 0], [-0.459, 0.178, 0]] },
      { points: [[0.943, -0.665, 0], [3.662, -0.665, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [2.962, -1.085, 0] },
  },

  {
    name: "Der Knick",
    hint: "Drei Stücke, zwei Fugen – eine Drehung muss beide treffen.",
    startOffset: -0.904,
    parts: [
      { type: "pipe", from: [-4.6, 3.155, 0], to: [-2.036, 2.846, 0], r: 0.821 },
      { type: "arch", at: [-3.318, 3.421, 0], r: 0.95 },
      { type: "block", at: [0.503, 1.118, 0], size: [2.623, 1.8, 3.009] },
      { type: "ramp", from: [3.016, 1.206, 0], to: [5.342, 0.85, 0], width: 2.85 },
    ],
    tracks: [
      { points: [[-4.6, 3.575, 0], [-2.036, 3.266, 0]] },
      { points: [[-0.659, 2.438, 0], [1.664, 2.438, 0]] },
      { points: [[3.016, 1.626, 0], [5.342, 1.27, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [4.642, 0.85, 0] },
  },

  {
    name: "Die Naht",
    hint: "Block und Rampe finden nur in einer Drehung zusammen.",
    startOffset: 0.964,
    parts: [
      { type: "block", at: [-2.987, 1.896, 0], size: [3.126, 1.69, 3.335] },
      { type: "arch", at: [-2.846, 3.161, 0], r: 0.95 },
      { type: "ramp", from: [0.365, 1.576, 0], to: [3.13, 1.097, 0], width: 2.717 },
      { type: "pillar", at: [-4.5, 0.319, -2.1], size: [0.7, 4.285, 0.7] },
    ],
    tracks: [
      { points: [[-4.4, 3.161, 0], [-1.574, 3.161, 0]] },
      { points: [[0.365, 1.996, 0], [3.13, 1.517, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.43, 1.097, 0] },
  },

  {
    name: "Der Abschied",
    hint: "Beide Rampen müssen in dieselbe Richtung kippen.",
    startOffset: -0.924,
    parts: [
      { type: "ramp", from: [-4.4, 2.212, 0], to: [-1.469, 1.743, 0], width: 2.622 },
      { type: "arch", at: [-2.934, 2.397, 0], r: 0.95 },
      { type: "ramp", from: [0.585, 0.508, 0], to: [3.337, -0.153, 0], width: 2.924 },
    ],
    tracks: [
      { points: [[-4.4, 2.632, 0], [-1.469, 2.163, 0]] },
      { points: [[0.585, 0.928, 0], [3.337, 0.267, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.637, -0.153, 0] },
  },

  {
    name: "Der zweite Blick",
    hint: "Zweimal anhalten und weiterdrehen – jede Fuge braucht ihre eigene Vierteldrehung.",
    tip: "Tippen startet · Tippen stoppt · dann neu drehen",
    tapToStop: true,
    launchSpeed: 2.6,
    startOffset: -0.963,
    parts: [
      { type: "block", at: [3.65, 1.98, 0], size: [2.6, 1.6, 2.9] },
      { type: "arch", at: [3.65, 3.2, 0], r: 0.95 },
      { type: "block", at: [-0.098, 1.38, 0], size: [3, 1.3, 2.9] },
      { type: "block", at: [-2.698, 0.73, -1.165], size: [2.8, 1.2, 2.9] },
      { type: "ramp", from: [-5.112, 0.63, -1.165], to: [-7.712, 0.13, -1.165], width: 2.535 },
    ],
    tracks: [
      { points: [[4.8, 3.2, 0], [2.5, 3.2, 0]] },
      { points: [[1.252, 2.45, 0], [-1.448, 2.45, 0]] },
      { points: [[-1.448, 1.75, -1.165], [-3.948, 1.75, -1.165]] },
      { points: [[-5.112, 1.05, -1.165], [-7.712, 0.55, -1.165]] },
    ],
    links: [
      [0, 1],
      [1, 2],
      [2, 3],
    ],
    phases: [0, 1, 2],
    pin: { at: [-7.012, 0.13, -1.165] },
  },
];
