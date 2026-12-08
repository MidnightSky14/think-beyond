/**
 * 50 erzeugte Zusatz-Level – gleiche Fugen-Logik wie die handgebauten:
 * horizontaler Versatz = 1.664 x Höhendifferenz, damit sich jede Fuge
 * bei genau einer Drehung im Bild deckt. Bahn-Punkte sind Kugelmitten.
 *
 * Erzeugt mit gen-levels.py (nicht von Hand ändern).
 */

export const EXTRA_LEVELS = [
  {
    name: "Die zweite Fuge",
    hint: "Beide Teile müssen in dieselbe Richtung kippen – dann rollt sie durch.",
    startOffset: -0.033,
    parts: [
      { type: "ramp", from: [-4.8, 2.513, 0], to: [-1.464, 1.943, 0], width: 2.741 },
      { type: "ramp", from: [0.501, 0.763, 0], to: [3.888, 0.142, 0], width: 2.652 },
      { type: "pillar", at: [-4.2, -0.408, -2.164], size: [0.7, 4.342, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.933, 0], [-1.464, 2.363, 0]] },
      { points: [[0.501, 1.183, 0], [3.888, 0.562, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [3.288, 0.252, 0] },
  },

  {
    name: "Der Absatz",
    hint: "Zwei Rampen – nur eine Drehung legt sie auf dieselbe Linie.",
    startOffset: -1.041,
    parts: [
      { type: "ramp", from: [-4.8, 1.681, 0], to: [-1.462, 0.717, 0], width: 2.618 },
      { type: "ramp", from: [0.388, -0.394, 0], to: [3.337, -0.865, 0], width: 2.655 },
      { type: "pillar", at: [-4.2, -1.557, -1.8], size: [0.7, 4.189, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.101, 0], [-1.462, 1.137, 0]] },
      { points: [[0.388, 0.026, 0], [3.337, -0.445, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.737, -0.77, 0] },
  },

  {
    name: "Kalte Stufen",
    hint: "Der Block endet in der Luft – die Rampe fängt ihn nur in einer Drehung.",
    startOffset: -0.946,
    parts: [
      { type: "block", at: [-3.286, 1.518, 0], size: [3.329, 1.343, 2.874] },
      { type: "ramp", from: [0.289, 0.951, 0], to: [3.173, 0.266, 0], width: 2.884 },
      { type: "pillar", at: [-3.8, 0.125, -2.278], size: [0.7, 2.568, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.61, 0], [-1.771, 2.61, 0]] },
      { points: [[0.289, 1.371, 0], [3.173, 0.686, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.573, 0.409, 0] },
  },

  {
    name: "Der Riss",
    hint: "Was oben endet, beginnt woanders – genau eine Drehung verbindet beides.",
    startOffset: 0.395,
    parts: [
      { type: "ramp", from: [-4.8, 2.398, 0], to: [-1.993, 1.676, 0], width: 2.746 },
      { type: "ring", at: [-0.912, -0.754, 0], size: [2.2, 2.2, 2.2], hole: 0.95 },
      { type: "pillar", at: [-0.912, -3.154, 0], size: [0.8, 2.6, 0.8] },
      { type: "block", at: [1.863, -4.328, 0], size: [3.012, 1.604, 3.154] },
      { type: "pillar", at: [-4, -0.229, -2.239], size: [0.7, 4.093, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.818, 0], [-1.993, 2.096, 0]] },
      { points: [[-0.912, 1.446, 0], [-0.912, 0.346, 0], [-0.912, -0.754, 0], [-0.912, -2.254, 0]] },
      { points: [[0.506, -3.106, 0], [3.219, -3.106, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [2.519, -3.526, 0] },
  },

  {
    name: "Die Naht",
    hint: "Zwei Fugen auf einmal – eine Drehung muss beide treffen.",
    startOffset: 0.666,
    parts: [
      { type: "ramp", from: [-4.8, 2.418, 0], to: [-1.786, 1.932, 0], width: 2.805 },
      { type: "ramp", from: [-0.348, 1.068, 0], to: [2.334, 0.6, 0], width: 2.466 },
      { type: "block", at: [5.129, -1.15, 0], size: [2.913, 1.712, 2.82] },
      { type: "pillar", at: [-4, 0.208, -2.568], size: [0.7, 3.259, 0.7] },
      { type: "pillar", at: [0.052, -1.518, -2.342], size: [0.7, 3.611, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.838, 0], [-1.786, 2.352, 0]] },
      { points: [[-0.348, 1.488, 0], [2.334, 1.02, 0]] },
      { points: [[3.823, 0.126, 0], [6.436, 0.126, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [5.736, -0.294, 0] },
  },

  {
    name: "Der Schlund",
    hint: "Halbrinnen im Dunkeln – erst die Fuge macht daraus eine Bahn.",
    startOffset: -0.442,
    parts: [
      { type: "pipe", from: [-4.8, 2.237, 0], to: [-1.937, 1.44, 0], r: 0.848 },
      { type: "pipe", from: [0.002, 0.275, 0], to: [3.292, -0.535, 0], r: 0.786 },
      { type: "pillar", at: [-3.9, -0.135, -2.047], size: [0.7, 3.184, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.657, 0], [-1.937, 1.86, 0]] },
      { points: [[0.002, 0.695, 0], [3.292, -0.115, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.742, -0.399, 0] },
  },

  {
    name: "Die Brücke",
    hint: "Erst drehen, dann rollen lassen.",
    startOffset: 1.193,
    parts: [
      { type: "ramp", from: [-4.8, 2.263, 0], to: [-1.672, 1.354, 0], width: 2.605 },
      { type: "ramp", from: [0.591, -0.006, 0], to: [3.562, -0.6, 0], width: 2.695 },
      { type: "pillar", at: [-4.2, -0.713, -2.721], size: [0.7, 3.775, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.683, 0], [-1.672, 1.774, 0]] },
      { points: [[0.591, 0.414, 0], [3.562, -0.18, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.962, -0.48, 0] },
  },

  {
    name: "Der Haken",
    hint: "Zwei Fugen auf einmal – eine Drehung muss beide treffen.",
    startOffset: 0.918,
    parts: [
      { type: "ramp", from: [-4.8, 2.366, 0], to: [-1.772, 1.624, 0], width: 2.946 },
      { type: "ramp", from: [0.242, 0.414, 0], to: [2.918, -0.137, 0], width: 2.585 },
      { type: "block", at: [5.989, -1.936, 0], size: [3.422, 1.783, 2.971] },
      { type: "pillar", at: [-4, -0.44, -2.055], size: [0.7, 4.451, 0.7] },
      { type: "pillar", at: [0.642, -2.095, -1.808], size: [0.7, 3.457, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.786, 0], [-1.772, 2.044, 0]] },
      { points: [[0.242, 0.834, 0], [2.918, 0.283, 0]] },
      { points: [[4.428, -0.625, 0], [7.55, -0.625, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [6.85, -1.045, 0] },
  },

  {
    name: "Die Rinne",
    hint: "Der Block endet in der Luft – die Rampe fängt ihn nur in einer Drehung.",
    startOffset: -1.069,
    parts: [
      { type: "block", at: [-3.292, 0.892, 0], size: [3.316, 1.925, 2.816] },
      { type: "ramp", from: [-0.011, 0.789, 0], to: [3.02, 0.003, 0], width: 2.954 },
      { type: "pillar", at: [-3.8, -0.209, -2.583], size: [0.7, 2.568, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.275, 0], [-1.784, 2.275, 0]] },
      { points: [[-0.011, 1.209, 0], [3.02, 0.423, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.42, 0.158, 0] },
  },

  {
    name: "Der Grat",
    hint: "Die Fuge ist im Bild deckungsgleich, im Raum aber nicht.",
    startOffset: -0.372,
    parts: [
      { type: "ramp", from: [-4.8, 2.666, 0], to: [-1.642, 2.223, 0], width: 2.895 },
      { type: "ring", at: [0.282, -0.713, 0], size: [2.2, 2.2, 2.2], hole: 0.95 },
      { type: "pillar", at: [0.282, -3.113, 0], size: [0.8, 2.6, 0.8] },
      { type: "block", at: [3.093, -4.385, 0], size: [3.487, 2.04, 3.018] },
      { type: "pillar", at: [-4, -0.158, -1.94], size: [0.7, 4.488, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 3.086, 0], [-1.642, 2.643, 0]] },
      { points: [[0.282, 1.487, 0], [0.282, 0.387, 0], [0.282, -0.713, 0], [0.282, -2.213, 0]] },
      { points: [[1.499, -2.945, 0], [4.686, -2.945, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [3.986, -3.365, 0] },
  },

  {
    name: "Die Klippe",
    hint: "Zwei Rampen – nur eine Drehung legt sie auf dieselbe Linie.",
    startOffset: -0.08,
    parts: [
      { type: "ramp", from: [-4.8, 2.353, 0], to: [-1.793, 1.784, 0], width: 2.884 },
      { type: "ramp", from: [0.376, 0.481, 0], to: [3.252, -0.275, 0], width: 2.625 },
      { type: "pillar", at: [-4.2, -0.686, -2.121], size: [0.7, 4.581, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.773, 0], [-1.793, 2.204, 0]] },
      { points: [[0.376, 0.901, 0], [3.252, 0.145, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.652, -0.118, 0] },
  },

  {
    name: "Der Schnitt",
    hint: "Zwei Rampen – nur eine Drehung legt sie auf dieselbe Linie.",
    startOffset: 0.618,
    parts: [
      { type: "ramp", from: [-4.8, 1.687, 0], to: [-1.627, 0.612, 0], width: 2.828 },
      { type: "ramp", from: [0.253, -0.518, 0], to: [3.106, -1.142, 0], width: 2.72 },
      { type: "pillar", at: [-4.2, -1.27, -1.949], size: [0.7, 3.404, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.107, 0], [-1.627, 1.032, 0]] },
      { points: [[0.253, -0.098, 0], [3.106, -0.722, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.506, -1.011, 0] },
  },

  {
    name: "Die Wende",
    hint: "Beide Teile müssen in dieselbe Richtung kippen – dann rollt sie durch.",
    startOffset: -0.296,
    parts: [
      { type: "block", at: [-3.133, 1.161, 0], size: [3.635, 1.814, 3.072] },
      { type: "ramp", from: [0.555, 0.853, 0], to: [3.681, 0.015, 0], width: 2.935 },
      { type: "pillar", at: [-3.8, -0.247, -2.682], size: [0.7, 3.069, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.487, 0], [-1.465, 2.487, 0]] },
      { points: [[0.555, 1.273, 0], [3.681, 0.435, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [3.081, 0.176, 0] },
  },

  {
    name: "Der Spalt",
    hint: "Erst die Fuge, dann das Loch: die Kugel fällt durch den Ring.",
    startOffset: -1.39,
    parts: [
      { type: "ramp", from: [-4.8, 2.198, 0], to: [-1.649, 1.73, 0], width: 2.635 },
      { type: "ring", at: [0.273, -1.206, 0], size: [2.2, 2.2, 2.2], hole: 0.95 },
      { type: "pillar", at: [0.273, -3.606, 0], size: [0.8, 2.6, 0.8] },
      { type: "block", at: [2.759, -4.504, 0], size: [3.216, 1.522, 3] },
      { type: "pillar", at: [-4, -0.517, -2.289], size: [0.7, 4.27, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.618, 0], [-1.649, 2.15, 0]] },
      { points: [[0.273, 0.994, 0], [0.273, -0.106, 0], [0.273, -1.206, 0], [0.273, -2.706, 0]] },
      { points: [[1.301, -3.323, 0], [4.217, -3.323, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [3.517, -3.743, 0] },
  },

  {
    name: "Die Schräge",
    hint: "Zwei Fugen auf einmal – eine Drehung muss beide treffen.",
    startOffset: -1.254,
    parts: [
      { type: "ramp", from: [-4.8, 2.181, 0], to: [-1.758, 1.662, 0], width: 2.882 },
      { type: "ramp", from: [-0.309, 0.792, 0], to: [2.452, 0.2, 0], width: 2.521 },
      { type: "block", at: [5.475, -1.398, 0], size: [3.355, 1.397, 2.862] },
      { type: "pillar", at: [-4, -0.281, -1.817], size: [0.7, 3.764, 0.7] },
      { type: "pillar", at: [0.091, -1.691, -2.558], size: [0.7, 3.404, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.601, 0], [-1.758, 2.082, 0]] },
      { points: [[-0.309, 1.212, 0], [2.452, 0.62, 0]] },
      { points: [[3.948, -0.279, 0], [7.003, -0.279, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [6.303, -0.699, 0] },
  },

  {
    name: "Der Bogen",
    hint: "Was oben endet, beginnt woanders – genau eine Drehung verbindet beides.",
    startOffset: -1.478,
    parts: [
      { type: "pipe", from: [-4.8, 2.327, 0], to: [-1.975, 1.445, 0], r: 0.772 },
      { type: "pipe", from: [-0.369, 0.48, 0], to: [2.513, -0.338, 0], r: 0.835 },
      { type: "pillar", at: [-3.9, -0.033, -1.885], size: [0.7, 3.159, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.747, 0], [-1.975, 1.865, 0]] },
      { points: [[-0.369, 0.9, 0], [2.513, 0.082, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [1.963, -0.182, 0] },
  },

  {
    name: "Die Kante",
    hint: "Zwei Rampen – nur eine Drehung legt sie auf dieselbe Linie.",
    startOffset: 0.205,
    parts: [
      { type: "ramp", from: [-4.8, 2.025, 0], to: [-1.838, 1.351, 0], width: 2.739 },
      { type: "ramp", from: [0.243, 0.1, 0], to: [3.12, -0.487, 0], width: 2.787 },
      { type: "pillar", at: [-4.2, -0.529, -2.06], size: [0.7, 3.399, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.445, 0], [-1.838, 1.771, 0]] },
      { points: [[0.243, 0.52, 0], [3.12, -0.067, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.52, -0.364, 0] },
  },

  {
    name: "Der Fall",
    hint: "Zwei Fugen auf einmal – eine Drehung muss beide treffen.",
    startOffset: -0.261,
    parts: [
      { type: "ramp", from: [-4.8, 2.597, 0], to: [-1.836, 2.119, 0], width: 2.944 },
      { type: "ramp", from: [0.023, 1.002, 0], to: [2.44, 0.605, 0], width: 2.671 },
      { type: "block", at: [5.472, -1.495, 0], size: [2.959, 2.153, 2.94] },
      { type: "pillar", at: [-4, -0.227, -1.933], size: [0.7, 4.489, 0.7] },
      { type: "pillar", at: [0.423, -1.331, -2.638], size: [0.7, 3.106, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 3.017, 0], [-1.836, 2.539, 0]] },
      { points: [[0.023, 1.422, 0], [2.44, 1.025, 0]] },
      { points: [[4.142, 0.002, 0], [6.801, 0.002, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [6.101, -0.418, 0] },
  },

  {
    name: "Die Lücke",
    hint: "Erst drehen, dann rollen lassen.",
    startOffset: 1.173,
    parts: [
      { type: "block", at: [-3.173, 1.272, 0], size: [3.554, 1.325, 3.017] },
      { type: "ramp", from: [0.146, 0.918, 0], to: [3.508, 0.355, 0], width: 2.714 },
      { type: "pillar", at: [-3.8, -0.127, -2.341], size: [0.7, 2.564, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.355, 0], [-1.546, 2.355, 0]] },
      { points: [[0.146, 1.338, 0], [3.508, 0.775, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.908, 0.456, 0] },
  },

  {
    name: "Der Zahn",
    hint: "Erst die Fuge, dann das Loch: die Kugel fällt durch den Ring.",
    startOffset: 0.245,
    parts: [
      { type: "ramp", from: [-4.8, 2.701, 0], to: [-1.691, 1.88, 0], width: 2.679 },
      { type: "ring", at: [-0.68, -0.508, 0], size: [2.2, 2.2, 2.2], hole: 0.95 },
      { type: "pillar", at: [-0.68, -2.908, 0], size: [0.8, 2.6, 0.8] },
      { type: "block", at: [2.06, -3.93, 0], size: [3.386, 1.566, 2.903] },
      { type: "pillar", at: [-4, 0.21, -2.087], size: [0.7, 3.823, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 3.121, 0], [-1.691, 2.3, 0]] },
      { points: [[-0.68, 1.692, 0], [-0.68, 0.592, 0], [-0.68, -0.508, 0], [-0.68, -2.008, 0]] },
      { points: [[0.517, -2.727, 0], [3.603, -2.727, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [2.903, -3.147, 0] },
  },

  {
    name: "Die Terrasse",
    hint: "Zwei Rampen – nur eine Drehung legt sie auf dieselbe Linie.",
    startOffset: 1.026,
    parts: [
      { type: "ramp", from: [-4.8, 2.446, 0], to: [-1.495, 1.28, 0], width: 2.672 },
      { type: "ramp", from: [0.059, 0.346, 0], to: [3.162, -0.381, 0], width: 2.716 },
      { type: "pillar", at: [-4.2, -1.203, -2.714], size: [0.7, 4.607, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.866, 0], [-1.495, 1.7, 0]] },
      { points: [[0.059, 0.766, 0], [3.162, 0.039, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.562, -0.24, 0] },
  },

  {
    name: "Der Kipppunkt",
    hint: "Die Fuge ist im Bild deckungsgleich, im Raum aber nicht.",
    startOffset: -0.635,
    parts: [
      { type: "ramp", from: [-4.8, 2.286, 0], to: [-1.397, 1.254, 0], width: 2.948 },
      { type: "ramp", from: [0.124, 0.34, 0], to: [3.198, -0.108, 0], width: 2.807 },
      { type: "pillar", at: [-4.2, -1.192, -2.338], size: [0.7, 4.532, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.706, 0], [-1.397, 1.674, 0]] },
      { points: [[0.124, 0.76, 0], [3.198, 0.312, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.598, -0.02, 0] },
  },

  {
    name: "Die Sohle",
    hint: "Der Block endet in der Luft – die Rampe fängt ihn nur in einer Drehung.",
    startOffset: 0.616,
    parts: [
      { type: "block", at: [-3.167, 1.428, 0], size: [3.566, 1.734, 2.948] },
      { type: "ramp", from: [0.127, 1.296, 0], to: [2.998, 0.828, 0], width: 2.974 },
      { type: "pillar", at: [-3.8, -0.467, -2.355], size: [0.7, 3.963, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.715, 0], [-1.534, 2.715, 0]] },
      { points: [[0.127, 1.716, 0], [2.998, 1.248, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.398, 0.926, 0] },
  },

  {
    name: "Der Grat II",
    hint: "Erst die Fuge, dann das Loch: die Kugel fällt durch den Ring.",
    startOffset: -0.477,
    parts: [
      { type: "ramp", from: [-4.8, 2.572, 0], to: [-1.707, 2.137, 0], width: 2.655 },
      { type: "ring", at: [-0.054, -0.636, 0], size: [2.2, 2.2, 2.2], hole: 0.95 },
      { type: "pillar", at: [-0.054, -3.036, 0], size: [0.8, 2.6, 0.8] },
      { type: "block", at: [2.604, -4.415, 0], size: [2.93, 2.104, 2.98] },
      { type: "pillar", at: [-4, -0.189, -2.472], size: [0.7, 4.361, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.992, 0], [-1.707, 2.557, 0]] },
      { points: [[-0.054, 1.564, 0], [-0.054, 0.464, 0], [-0.054, -0.636, 0], [-0.054, -2.136, 0]] },
      { points: [[1.289, -2.943, 0], [3.919, -2.943, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [3.219, -3.363, 0] },
  },

  {
    name: "Die Furt",
    hint: "Beide Teile müssen in dieselbe Richtung kippen – dann rollt sie durch.",
    startOffset: 0.524,
    parts: [
      { type: "ramp", from: [-4.8, 2.588, 0], to: [-1.906, 2.108, 0], width: 2.868 },
      { type: "ramp", from: [-0.37, 1.185, 0], to: [2.122, 0.618, 0], width: 2.73 },
      { type: "block", at: [5.102, -1.263, 0], size: [3.183, 1.914, 2.815] },
      { type: "pillar", at: [-4, -0.34, -2.659], size: [0.7, 4.696, 0.7] },
      { type: "pillar", at: [0.03, -1.186, -2.614], size: [0.7, 3.182, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 3.008, 0], [-1.906, 2.528, 0]] },
      { points: [[-0.37, 1.605, 0], [2.122, 1.038, 0]] },
      { points: [[3.66, 0.114, 0], [6.543, 0.114, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [5.843, -0.306, 0] },
  },

  {
    name: "Der Durchblick",
    hint: "Halbrinnen im Dunkeln – erst die Fuge macht daraus eine Bahn.",
    startOffset: 0.095,
    parts: [
      { type: "pipe", from: [-4.8, 2.127, 0], to: [-1.949, 1.21, 0], r: 0.812 },
      { type: "pipe", from: [0.166, -0.061, 0], to: [3.278, -0.675, 0], r: 0.835 },
      { type: "pillar", at: [-3.9, -0.85, -2.493], size: [0.7, 4.393, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.547, 0], [-1.949, 1.63, 0]] },
      { points: [[0.166, 0.359, 0], [3.278, -0.255, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.728, -0.567, 0] },
  },

  {
    name: "Die Stufe",
    hint: "Zwei Rampen – nur eine Drehung legt sie auf dieselbe Linie.",
    startOffset: -0.431,
    parts: [
      { type: "ramp", from: [-4.8, 2.485, 0], to: [-1.923, 1.46, 0], width: 2.72 },
      { type: "ramp", from: [0.537, -0.019, 0], to: [3.441, -0.377, 0], width: 2.663 },
      { type: "pillar", at: [-4.2, -0.604, -2.198], size: [0.7, 3.768, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.905, 0], [-1.923, 1.88, 0]] },
      { points: [[0.537, 0.401, 0], [3.441, 0.043, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.841, -0.303, 0] },
  },

  {
    name: "Der Winkel",
    hint: "Was oben endet, beginnt woanders – genau eine Drehung verbindet beides.",
    startOffset: -0.404,
    parts: [
      { type: "ramp", from: [-4.8, 2.097, 0], to: [-2.115, 1.414, 0], width: 2.969 },
      { type: "ramp", from: [-0.265, 0.302, 0], to: [2.717, -0.083, 0], width: 2.717 },
      { type: "block", at: [6.237, -2.129, 0], size: [3.288, 1.656, 2.819] },
      { type: "pillar", at: [-4, -0.578, -1.947], size: [0.7, 4.191, 0.7] },
      { type: "pillar", at: [0.135, -1.974, -2.509], size: [0.7, 2.993, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.517, 0], [-2.115, 1.834, 0]] },
      { points: [[-0.265, 0.722, 0], [2.717, 0.337, 0]] },
      { points: [[4.743, -0.881, 0], [7.731, -0.881, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [7.031, -1.301, 0] },
  },

  {
    name: "Die Platte",
    hint: "Der Block endet in der Luft – die Rampe fängt ihn nur in einer Drehung.",
    startOffset: -0.211,
    parts: [
      { type: "block", at: [-3.383, 1.221, 0], size: [3.133, 2.072, 3.028] },
      { type: "ramp", from: [-0.621, 1.449, 0], to: [2.508, 0.812, 0], width: 2.972 },
      { type: "pillar", at: [-3.8, -0.192, -2.74], size: [0.7, 3.339, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.678, 0], [-1.967, 2.678, 0]] },
      { points: [[-0.621, 1.869, 0], [2.508, 1.232, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [1.908, 0.934, 0] },
  },

  {
    name: "Der Schlitz",
    hint: "Erst die Fuge, dann das Loch: die Kugel fällt durch den Ring.",
    startOffset: -0.801,
    parts: [
      { type: "ramp", from: [-4.8, 3.062, 0], to: [-1.846, 2.41, 0], width: 2.915 },
      { type: "ring", at: [-0.823, 0.014, 0], size: [2.2, 2.2, 2.2], hole: 0.95 },
      { type: "pillar", at: [-0.823, -2.386, 0], size: [0.8, 2.6, 0.8] },
      { type: "block", at: [1.669, -3.413, 0], size: [2.959, 1.617, 2.91] },
      { type: "pillar", at: [-4, 0.361, -2.258], size: [0.7, 4.242, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 3.482, 0], [-1.846, 2.83, 0]] },
      { points: [[-0.823, 2.214, 0], [-0.823, 1.114, 0], [-0.823, 0.014, 0], [-0.823, -1.486, 0]] },
      { points: [[0.339, -2.184, 0], [2.998, -2.184, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [2.298, -2.604, 0] },
  },

  {
    name: "Die Schwebe",
    hint: "Erst drehen, dann rollen lassen.",
    startOffset: -1.41,
    parts: [
      { type: "ramp", from: [-4.8, 1.716, 0], to: [-1.604, 0.792, 0], width: 2.666 },
      { type: "ramp", from: [0.065, -0.211, 0], to: [2.933, -0.878, 0], width: 2.81 },
      { type: "pillar", at: [-4.2, -1.006, -2.216], size: [0.7, 3.235, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.136, 0], [-1.604, 1.212, 0]] },
      { points: [[0.065, 0.209, 0], [2.933, -0.458, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.333, -0.738, 0] },
  },

  {
    name: "Der Steg",
    hint: "Zwei Rampen – nur eine Drehung legt sie auf dieselbe Linie.",
    startOffset: -1.462,
    parts: [
      { type: "ramp", from: [-4.8, 1.781, 0], to: [-1.671, 0.934, 0], width: 2.911 },
      { type: "ramp", from: [0.256, -0.224, 0], to: [3.541, -0.788, 0], width: 2.986 },
      { type: "pillar", at: [-4.2, -0.944, -2.255], size: [0.7, 3.395, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.201, 0], [-1.671, 1.354, 0]] },
      { points: [[0.256, 0.196, 0], [3.541, -0.368, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.941, -0.685, 0] },
  },

  {
    name: "Die Wand",
    hint: "Der Block endet in der Luft – die Rampe fängt ihn nur in einer Drehung.",
    startOffset: -0.588,
    parts: [
      { type: "block", at: [-3.342, 0.366, 0], size: [3.217, 2.12, 2.981] },
      { type: "ramp", from: [0.383, 0.064, 0], to: [3.654, -0.651, 0], width: 2.861 },
      { type: "pillar", at: [-3.8, -1.224, -2.059], size: [0.7, 3.74, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 1.846, 0], [-1.883, 1.846, 0]] },
      { points: [[0.383, 0.484, 0], [3.654, -0.231, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [3.054, -0.52, 0] },
  },

  {
    name: "Der Kessel",
    hint: "Die Fuge ist im Bild deckungsgleich, im Raum aber nicht.",
    startOffset: -1.111,
    parts: [
      { type: "ramp", from: [-4.8, 2.927, 0], to: [-1.903, 2.124, 0], width: 2.944 },
      { type: "ring", at: [-0.559, -0.463, 0], size: [2.2, 2.2, 2.2], hole: 0.95 },
      { type: "pillar", at: [-0.559, -2.863, 0], size: [0.8, 2.6, 0.8] },
      { type: "block", at: [2.106, -4.177, 0], size: [3.088, 2.06, 2.831] },
      { type: "pillar", at: [-4, 0.213, -2.526], size: [0.7, 4.269, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 3.347, 0], [-1.903, 2.544, 0]] },
      { points: [[-0.559, 1.737, 0], [-0.559, 0.637, 0], [-0.559, -0.463, 0], [-0.559, -1.963, 0]] },
      { points: [[0.712, -2.727, 0], [3.5, -2.727, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [2.8, -3.147, 0] },
  },

  {
    name: "Die Zunge",
    hint: "Zwei Fugen auf einmal – eine Drehung muss beide treffen.",
    startOffset: -0.588,
    parts: [
      { type: "ramp", from: [-4.8, 2.046, 0], to: [-1.802, 1.489, 0], width: 2.883 },
      { type: "ramp", from: [0.169, 0.305, 0], to: [3.083, -0.035, 0], width: 2.596 },
      { type: "block", at: [6.538, -2.037, 0], size: [3.188, 1.587, 3.07] },
      { type: "pillar", at: [-4, -0.609, -1.807], size: [0.7, 4.151, 0.7] },
      { type: "pillar", at: [0.569, -2.359, -2.065], size: [0.7, 3.768, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.466, 0], [-1.802, 1.909, 0]] },
      { points: [[0.169, 0.725, 0], [3.083, 0.385, 0]] },
      { points: [[5.094, -0.824, 0], [7.982, -0.824, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [7.282, -1.244, 0] },
  },

  {
    name: "Der Riegel",
    hint: "Halbrinnen im Dunkeln – erst die Fuge macht daraus eine Bahn.",
    startOffset: 0.213,
    parts: [
      { type: "pipe", from: [-4.8, 2.259, 0], to: [-1.666, 1.42, 0], r: 0.761 },
      { type: "pipe", from: [0.311, 0.231, 0], to: [3.199, -0.229, 0], r: 0.88 },
      { type: "pillar", at: [-3.9, -0.459, -1.917], size: [0.7, 3.877, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.679, 0], [-1.666, 1.84, 0]] },
      { points: [[0.311, 0.651, 0], [3.199, 0.191, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.649, -0.142, 0] },
  },

  {
    name: "Die Lippe",
    hint: "Beide Teile müssen in dieselbe Richtung kippen – dann rollt sie durch.",
    startOffset: -1.303,
    parts: [
      { type: "ramp", from: [-4.8, 1.781, 0], to: [-1.354, 0.909, 0], width: 2.972 },
      { type: "ramp", from: [0.556, -0.239, 0], to: [3.675, -0.907, 0], width: 2.734 },
      { type: "pillar", at: [-4.2, -1.144, -2.04], size: [0.7, 3.747, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.201, 0], [-1.354, 1.329, 0]] },
      { points: [[0.556, 0.181, 0], [3.675, -0.487, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [3.075, -0.779, 0] },
  },

  {
    name: "Der Sprung ins Nichts",
    hint: "Zwei Fugen auf einmal – eine Drehung muss beide treffen.",
    startOffset: -1.443,
    parts: [
      { type: "ramp", from: [-4.8, 2.37, 0], to: [-1.694, 1.616, 0], width: 2.98 },
      { type: "ramp", from: [0.236, 0.456, 0], to: [3.054, -0.284, 0], width: 2.569 },
      { type: "block", at: [6.679, -2.604, 0], size: [3.448, 2.175, 2.803] },
      { type: "pillar", at: [-4, 0.157, -2.57], size: [0.7, 3.266, 0.7] },
      { type: "pillar", at: [0.636, -1.828, -2.094], size: [0.7, 3.008, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.79, 0], [-1.694, 2.036, 0]] },
      { points: [[0.236, 0.876, 0], [3.054, 0.136, 0]] },
      { points: [[5.105, -1.096, 0], [8.253, -1.096, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [7.553, -1.516, 0] },
  },

  {
    name: "Die Rinne II",
    hint: "Der Block endet in der Luft – die Rampe fängt ihn nur in einer Drehung.",
    startOffset: -0.102,
    parts: [
      { type: "block", at: [-3.302, 0.721, 0], size: [3.295, 2.159, 2.918] },
      { type: "ramp", from: [-0.046, 0.744, 0], to: [3.041, -0.038, 0], width: 2.882 },
      { type: "pillar", at: [-3.8, -0.752, -2.218], size: [0.7, 3.546, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.22, 0], [-1.805, 2.22, 0]] },
      { points: [[-0.046, 1.164, 0], [3.041, 0.382, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.441, 0.114, 0] },
  },

  {
    name: "Der Trick",
    hint: "Was oben endet, beginnt woanders – genau eine Drehung verbindet beides.",
    startOffset: 1.301,
    parts: [
      { type: "ramp", from: [-4.8, 2.61, 0], to: [-1.615, 2.163, 0], width: 2.87 },
      { type: "ring", at: [-0.009, -0.582, 0], size: [2.2, 2.2, 2.2], hole: 0.95 },
      { type: "pillar", at: [-0.009, -2.982, 0], size: [0.8, 2.6, 0.8] },
      { type: "block", at: [3.272, -4.384, 0], size: [3.426, 1.7, 2.87] },
      { type: "pillar", at: [-4, -0.24, -2.267], size: [0.7, 4.54, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 3.03, 0], [-1.615, 2.583, 0]] },
      { points: [[-0.009, 1.618, 0], [-0.009, 0.518, 0], [-0.009, -0.582, 0], [-0.009, -2.082, 0]] },
      { points: [[1.709, -3.114, 0], [4.835, -3.114, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [4.135, -3.534, 0] },
  },

  {
    name: "Die Falle",
    hint: "Zwei Rampen – nur eine Drehung legt sie auf dieselbe Linie.",
    startOffset: 1.394,
    parts: [
      { type: "ramp", from: [-4.8, 2.347, 0], to: [-1.952, 1.333, 0], width: 2.986 },
      { type: "ramp", from: [0.384, -0.071, 0], to: [3.568, -0.388, 0], width: 2.969 },
      { type: "pillar", at: [-4.2, -0.535, -2.218], size: [0.7, 3.375, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.767, 0], [-1.952, 1.753, 0]] },
      { points: [[0.384, 0.349, 0], [3.568, 0.032, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.968, -0.328, 0] },
  },

  {
    name: "Der Überhang",
    hint: "Zwei Rampen – nur eine Drehung legt sie auf dieselbe Linie.",
    startOffset: 0.439,
    parts: [
      { type: "ramp", from: [-4.8, 1.831, 0], to: [-1.34, 0.988, 0], width: 2.832 },
      { type: "ramp", from: [1.111, -0.486, 0], to: [4.038, -1.149, 0], width: 2.96 },
      { type: "pillar", at: [-4.2, -1.372, -2.667], size: [0.7, 4.36, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.251, 0], [-1.34, 1.408, 0]] },
      { points: [[1.111, -0.066, 0], [4.038, -0.729, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [3.438, -1.013, 0] },
  },

  {
    name: "Die Treppe",
    hint: "Erst drehen, dann rollen lassen.",
    startOffset: -0.691,
    parts: [
      { type: "block", at: [-3.208, 0.734, 0], size: [3.484, 1.935, 2.865] },
      { type: "ramp", from: [-0.239, 0.874, 0], to: [2.596, 0.142, 0], width: 2.829 },
      { type: "pillar", at: [-3.8, -0.486, -2.126], size: [0.7, 2.815, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.122, 0], [-1.616, 2.122, 0]] },
      { points: [[-0.239, 1.294, 0], [2.596, 0.562, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [1.996, 0.297, 0] },
  },

  {
    name: "Der Knick",
    hint: "Erst die Fuge, dann das Loch: die Kugel fällt durch den Ring.",
    startOffset: -0.509,
    parts: [
      { type: "ramp", from: [-4.8, 2.531, 0], to: [-2.021, 1.744, 0], width: 2.874 },
      { type: "ring", at: [-0.308, -1.065, 0], size: [2.2, 2.2, 2.2], hole: 0.95 },
      { type: "pillar", at: [-0.308, -3.465, 0], size: [0.8, 2.6, 0.8] },
      { type: "block", at: [2.765, -4.999, 0], size: [3.332, 2.155, 2.99] },
      { type: "pillar", at: [-4, 0.069, -2.369], size: [0.7, 3.764, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.951, 0], [-2.021, 2.164, 0]] },
      { points: [[-0.308, 1.135, 0], [-0.308, 0.035, 0], [-0.308, -1.065, 0], [-0.308, -2.565, 0]] },
      { points: [[1.25, -3.501, 0], [4.281, -3.501, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [3.581, -3.921, 0] },
  },

  {
    name: "Die Furche",
    hint: "Zwei Fugen auf einmal – eine Drehung muss beide treffen.",
    startOffset: -0.973,
    parts: [
      { type: "ramp", from: [-4.8, 2.273, 0], to: [-1.8, 1.822, 0], width: 2.893 },
      { type: "ramp", from: [-0.216, 0.871, 0], to: [2.586, 0.556, 0], width: 2.533 },
      { type: "block", at: [6.185, -1.458, 0], size: [3.416, 1.575, 3.109] },
      { type: "pillar", at: [-4, -0.081, -2.03], size: [0.7, 3.548, 0.7] },
      { type: "pillar", at: [0.184, -1.363, -2.213], size: [0.7, 2.908, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.693, 0], [-1.8, 2.242, 0]] },
      { points: [[-0.216, 1.291, 0], [2.586, 0.976, 0]] },
      { points: [[4.627, -0.251, 0], [7.743, -0.251, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [7.043, -0.671, 0] },
  },

  {
    name: "Der Schatten",
    hint: "Die Fuge ist im Bild deckungsgleich, im Raum aber nicht.",
    startOffset: -1.153,
    parts: [
      { type: "pipe", from: [-4.8, 2.666, 0], to: [-1.436, 1.913, 0], r: 0.898 },
      { type: "pipe", from: [0.75, 0.599, 0], to: [3.599, -0.011, 0], r: 0.759 },
      { type: "pillar", at: [-3.9, 0.254, -2.652], size: [0.7, 3.263, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 3.086, 0], [-1.436, 2.333, 0]] },
      { points: [[0.75, 1.019, 0], [3.599, 0.409, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [3.049, 0.107, 0] },
  },

  {
    name: "Die Wand II",
    hint: "Zwei Rampen – nur eine Drehung legt sie auf dieselbe Linie.",
    startOffset: -0.937,
    parts: [
      { type: "ramp", from: [-4.8, 1.785, 0], to: [-1.635, 0.94, 0], width: 2.985 },
      { type: "ramp", from: [-0.036, -0.021, 0], to: [3.309, -0.369, 0], width: 2.708 },
      { type: "pillar", at: [-4.2, -0.829, -1.866], size: [0.7, 3.179, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.205, 0], [-1.635, 1.36, 0]] },
      { points: [[-0.036, 0.399, 0], [3.309, 0.051, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.709, -0.307, 0] },
  },

  {
    name: "Der Bogen II",
    hint: "Zwei Fugen auf einmal – eine Drehung muss beide treffen.",
    startOffset: 1.093,
    parts: [
      { type: "ramp", from: [-4.8, 2.953, 0], to: [-1.938, 2.495, 0], width: 2.743 },
      { type: "ramp", from: [-0.125, 1.405, 0], to: [2.817, 0.876, 0], width: 2.702 },
      { type: "block", at: [5.842, -1.084, 0], size: [3.044, 1.934, 2.805] },
      { type: "pillar", at: [-4, 0.16, -2.113], size: [0.7, 4.426, 0.7] },
      { type: "pillar", at: [0.275, -1.079, -2.378], size: [0.7, 3.409, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 3.373, 0], [-1.938, 2.915, 0]] },
      { points: [[-0.125, 1.825, 0], [2.817, 1.296, 0]] },
      { points: [[4.47, 0.303, 0], [7.214, 0.303, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [6.514, -0.117, 0] },
  },

  {
    name: "Die Auflage",
    hint: "Beide Teile müssen in dieselbe Richtung kippen – dann rollt sie durch.",
    startOffset: 0.597,
    parts: [
      { type: "block", at: [-3.193, 0.819, 0], size: [3.514, 1.831, 2.836] },
      { type: "ramp", from: [0.262, 0.625, 0], to: [3.079, 0.045, 0], width: 2.868 },
      { type: "pillar", at: [-3.8, -0.451, -2.181], size: [0.7, 2.811, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 2.155, 0], [-1.586, 2.155, 0]] },
      { points: [[0.262, 1.045, 0], [3.079, 0.465, 0]] },
    ],
    links: [
      [0, 1],
    ],
    pin: { at: [2.479, 0.168, 0] },
  },

  {
    name: "Der Ausblick",
    hint: "Erst die Fuge, dann das Loch: die Kugel fällt durch den Ring.",
    startOffset: -1.385,
    parts: [
      { type: "ramp", from: [-4.8, 2.753, 0], to: [-1.841, 1.895, 0], width: 2.644 },
      { type: "ring", at: [-0.387, -0.758, 0], size: [2.2, 2.2, 2.2], hole: 0.95 },
      { type: "pillar", at: [-0.387, -3.158, 0], size: [0.8, 2.6, 0.8] },
      { type: "block", at: [2.677, -4.484, 0], size: [3.376, 1.778, 3.159] },
      { type: "pillar", at: [-4, 0.29, -1.907], size: [0.7, 3.767, 0.7] },
    ],
    tracks: [
      { points: [[-4.8, 3.173, 0], [-1.841, 2.315, 0]] },
      { points: [[-0.387, 1.442, 0], [-0.387, 0.342, 0], [-0.387, -0.758, 0], [-0.387, -2.258, 0]] },
      { points: [[1.139, -3.175, 0], [4.215, -3.175, 0]] },
    ],
    links: [
      [0, 1],
      [1, 2],
    ],
    pin: { at: [3.515, -3.595, 0] },
  },
];
