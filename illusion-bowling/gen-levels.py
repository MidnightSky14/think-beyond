# Erzeugt 50 Zusatz-Level für "Illusion Bowling" -> levels-extra.js
#
# Gleiche Logik wie die handgebauten Level: Bei jeder Fuge gilt
#   horizontaler Versatz = 1.664 * |Höhendifferenz|
# (Kamera schaut entlang (1, 0.85, 1)). Dann gibt es genau eine Drehung, in der
# beide Fugenenden im Bild deckungsgleich liegen und die Kugel scheinbar
# geradeaus weiterrollt. Die Bahn-Punkte sind Kugelmitten (Oberfläche + 0.42).
import math
import random

RATIO = 1.664  # horizontaler Versatz pro Höheneinheit an einer Fuge
BALL_R = 0.42


def f(v):
    """Zahl als knapper JS-Literal."""
    s = f"{v:.3f}".rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


class Level:
    def __init__(self, name, hint, seed):
        self.name = name
        self.hint = hint
        self.rnd = random.Random(seed)
        self.parts = []
        self.tracks = []
        self.links = []
        self.ntracks = []   # Zahlen für die Selbstkontrolle
        self.nlinks = []

    # -- Bausteine (alle y-Werte sind Kugelmitten, nicht Baustein-Oberkanten)
    def ramp(self, x0, y0, x1, y1, width):
        self.parts.append(
            f'      {{ type: "ramp", from: [{f(x0)}, {f(y0 - BALL_R)}, 0], '
            f'to: [{f(x1)}, {f(y1 - BALL_R)}, 0], width: {f(width)} }},'
        )
        self.track([[x0, y0], [x1, y1]])

    def block(self, x0, x1, y, depth, height=None):
        h = height if height is not None else self.rnd.uniform(1.3, 2.2)
        self.parts.append(
            f'      {{ type: "block", at: [{f((x0 + x1) / 2)}, {f(y - BALL_R - h / 2)}, 0], '
            f'size: [{f(x1 - x0 + 0.3)}, {f(h)}, {f(depth)}] }},'
        )
        self.track([[x0, y], [x1, y]])

    def pipe(self, x0, y0, x1, y1, r):
        self.parts.append(
            f'      {{ type: "pipe", from: [{f(x0)}, {f(y0 - BALL_R)}, 0], '
            f'to: [{f(x1)}, {f(y1 - BALL_R)}, 0], r: {f(r)} }},'
        )
        self.track([[x0, y0], [x1, y1]])

    def pillar(self, x, y, h, w=0.7):
        self.parts.append(
            f'      {{ type: "pillar", at: [{f(x)}, {f(y - h / 2)}, -{f(self.rnd.uniform(1.8, 2.8))}], '
            f'size: [{f(w)}, {f(h)}, {f(w)}] }},'
        )

    def track(self, points):
        pts = ", ".join(f"[{f(p[0])}, {f(p[1])}, 0]" for p in points)
        self.tracks.append(f"      {{ points: [{pts}] }},")
        self.ntracks.append([(float(p[0]), float(p[1])) for p in points])
        return len(self.tracks) - 1

    def link(self, a, b):
        self.links.append(f"      [{a}, {b}],")
        self.nlinks.append((a, b))

    def to_js(self):
        links = "\n".join(self.links) if self.links else ""
        return (
            "  {\n"
            f'    name: "{self.name}",\n'
            f'    hint: "{self.hint}",\n'
            f"    startOffset: {f(self.offset)},\n"
            "    parts: [\n" + "\n".join(self.parts) + "\n    ],\n"
            "    tracks: [\n" + "\n".join(self.tracks) + "\n    ],\n"
            "    links: [\n" + links + "\n    ],\n"
            f"    pin: {{ at: [{f(self.pin[0])}, {f(self.pin[1])}, 0] }},\n"
            "  },"
        )


def pin_on_ramp(lv, x_end, y_end, x_start, y_start, back=0.6):
    """Pin kurz vor dem Bahnende, Höhe passend zur Steigung."""
    t = back / max(0.001, abs(x_end - x_start))
    y = y_end + (y_start - y_end) * t
    lv.pin = (x_end - back, y - BALL_R)


def pattern_a(lv):
    """Zwei Rampen, eine Fuge."""
    lv.hint = "Zwei Rampen – nur eine Drehung legt sie auf dieselbe Linie."
    x0, y0 = -4.8, lv.rnd.uniform(2.0, 3.2)
    x1, y1 = x0 + lv.rnd.uniform(2.8, 3.6), None
    d1 = lv.rnd.uniform(0.5, 1.2)
    y1 = y0 - d1
    lv.ramp(x0, y0, x1, y1, lv.rnd.uniform(2.6, 3.0))

    dy = -lv.rnd.uniform(0.9, 1.5)
    sx, sy = x1 + RATIO * abs(dy), y1 + dy
    lv.link(0, 1)
    d2 = lv.rnd.uniform(0.3, 0.9)
    x2 = sx + lv.rnd.uniform(2.8, 3.4)
    y2 = sy - d2
    lv.ramp(sx, sy, x2, y2, lv.rnd.uniform(2.6, 3.0))
    pin_on_ramp(lv, x2, y2, sx, sy, back=0.6)
    lv.pillar(x0 + 0.6, min(y0, y1) - 0.6, lv.rnd.uniform(3.0, 5.0))


def pattern_b(lv):
    """Block, Fuge, Rampe."""
    lv.hint = "Der Block endet in der Luft – die Rampe fängt ihn nur in einer Drehung."
    x0, y0 = -4.8, lv.rnd.uniform(1.8, 2.8)
    x1 = x0 + lv.rnd.uniform(2.8, 3.4)
    lv.block(x0, x1, y0, lv.rnd.uniform(2.8, 3.2))

    dy = -lv.rnd.uniform(0.8, 1.4)
    sx, sy = x1 + RATIO * abs(dy), y0 + dy
    lv.link(0, 1)
    x2 = sx + lv.rnd.uniform(2.8, 3.4)
    y2 = sy - lv.rnd.uniform(0.4, 1.0)
    lv.ramp(sx, sy, x2, y2, lv.rnd.uniform(2.6, 3.0))
    pin_on_ramp(lv, x2, y2, sx, sy, back=0.6)
    lv.pillar(x0 + 1.0, y0 - 1.2, lv.rnd.uniform(2.4, 4.0))


def pattern_c(lv):
    """Rampe, Fuge, senkrechter Fall durch einen Ring, Fuge, Block."""
    lv.hint = "Erst die Fuge, dann das Loch: die Kugel fällt durch den Ring."
    x0, y0 = -4.8, lv.rnd.uniform(2.6, 3.6)
    x1 = x0 + lv.rnd.uniform(2.6, 3.2)
    y1 = y0 - lv.rnd.uniform(0.4, 0.9)
    lv.ramp(x0, y0, x1, y1, lv.rnd.uniform(2.6, 3.0))

    dy = -lv.rnd.uniform(0.6, 1.2)
    sy = y1 + dy
    rx = x1 + RATIO * abs(dy)
    ry = sy - 2.2  # Ringmitte: Oberkante 1.1 unter dem Fallbeginn
    lv.link(0, 1)
    lv.parts.append(
        f'      {{ type: "ring", at: [{f(rx)}, {f(ry)}, 0], size: [2.2, 2.2, 2.2], hole: 0.95 }},'
    )
    lv.parts.append(
        f'      {{ type: "pillar", at: [{f(rx)}, {f(ry - 1.1 - 1.3)}, 0], size: [0.8, 2.6, 0.8] }},'
    )
    lv.track([[rx, sy], [rx, sy - 1.1], [rx, sy - 2.2], [rx, sy - 3.7]])

    dy2 = -lv.rnd.uniform(0.6, 1.1)
    sx, sy2 = rx + RATIO * abs(dy2), sy - 3.7 + dy2
    lv.link(1, 2)
    x2 = sx + lv.rnd.uniform(2.6, 3.2)
    lv.block(sx, x2, sy2, lv.rnd.uniform(2.8, 3.2))
    lv.pin = (x2 - 0.7, sy2 - BALL_R)
    lv.pillar(x0 + 0.8, y0 - 1.0, lv.rnd.uniform(3.0, 4.6))


def pattern_d(lv):
    """Drei Abschnitte, zwei Fugen."""
    lv.hint = "Zwei Fugen auf einmal – eine Drehung muss beide treffen."
    x0, y0 = -4.8, lv.rnd.uniform(2.4, 3.4)
    x1 = x0 + lv.rnd.uniform(2.6, 3.2)
    y1 = y0 - lv.rnd.uniform(0.4, 0.9)
    lv.ramp(x0, y0, x1, y1, lv.rnd.uniform(2.6, 3.0))

    dy1 = -lv.rnd.uniform(0.8, 1.3)
    sx1, sy1 = x1 + RATIO * abs(dy1), y1 + dy1
    lv.link(0, 1)
    x2 = sx1 + lv.rnd.uniform(2.4, 3.0)
    y2 = sy1 - lv.rnd.uniform(0.3, 0.8)
    lv.ramp(sx1, sy1, x2, y2, lv.rnd.uniform(2.4, 2.8))

    dy2 = -lv.rnd.uniform(0.8, 1.3)
    sx2, sy2 = x2 + RATIO * abs(dy2), y2 + dy2
    lv.link(1, 2)
    x3 = sx2 + lv.rnd.uniform(2.6, 3.2)
    lv.block(sx2, x3, sy2, lv.rnd.uniform(2.8, 3.2))
    lv.pin = (x3 - 0.7, sy2 - BALL_R)
    lv.pillar(x0 + 0.8, y0 - 1.0, lv.rnd.uniform(3.2, 4.8))
    lv.pillar(sx1 + 0.4, sy1 - 1.2, lv.rnd.uniform(2.6, 4.0))


def pattern_e(lv):
    """Zwei Halbrinnen, eine Fuge."""
    lv.hint = "Halbrinnen im Dunkeln – erst die Fuge macht daraus eine Bahn."
    x0, y0 = -4.8, lv.rnd.uniform(2.4, 3.4)
    x1 = x0 + lv.rnd.uniform(2.8, 3.4)
    y1 = y0 - lv.rnd.uniform(0.5, 1.1)
    r = lv.rnd.uniform(0.75, 0.9)
    lv.pipe(x0, y0, x1, y1, r)

    dy = -lv.rnd.uniform(0.9, 1.4)
    sx, sy = x1 + RATIO * abs(dy), y1 + dy
    lv.link(0, 1)
    x2 = sx + lv.rnd.uniform(2.8, 3.4)
    y2 = sy - lv.rnd.uniform(0.4, 0.9)
    lv.pipe(sx, sy, x2, y2, lv.rnd.uniform(0.75, 0.9))
    pin_on_ramp(lv, x2, y2, sx, sy, back=0.55)
    lv.pillar(x0 + 0.9, y0 - 1.2, lv.rnd.uniform(2.8, 4.4))


NAMES = [
    "Die zweite Fuge", "Der Absatz", "Kalte Stufen", "Der Riss", "Die Naht",
    "Der Schlund", "Die Brücke", "Der Haken", "Die Rinne", "Der Grat",
    "Die Klippe", "Der Schnitt", "Die Wende", "Der Spalt", "Die Schräge",
    "Der Bogen", "Die Kante", "Der Fall", "Die Lücke", "Der Zahn",
    "Die Terrasse", "Der Kipppunkt", "Die Sohle", "Der Grat II", "Die Furt",
    "Der Durchblick", "Die Stufe", "Der Winkel", "Die Platte", "Der Schlitz",
    "Die Schwebe", "Der Steg", "Die Wand", "Der Kessel", "Die Zunge",
    "Der Riegel", "Die Lippe", "Der Sprung ins Nichts", "Die Rinne II", "Der Trick",
    "Die Falle", "Der Überhang", "Die Treppe", "Der Knick", "Die Furche",
    "Der Schatten", "Die Wand II", "Der Bogen II", "Die Auflage", "Der Ausblick",
]

PATTERNS = [
    pattern_a, pattern_a, pattern_b, pattern_c, pattern_d,
    pattern_e, pattern_a, pattern_d, pattern_b, pattern_c,
]

HINTS_EXTRA = [
    "Beide Teile müssen in dieselbe Richtung kippen – dann rollt sie durch.",
    "Die Fuge ist im Bild deckungsgleich, im Raum aber nicht.",
    "Erst drehen, dann rollen lassen.",
    "Was oben endet, beginnt woanders – genau eine Drehung verbindet beides.",
]


def build(count=50):
    levels = []
    for i in range(count):
        pat = PATTERNS[i % len(PATTERNS)]
        lv = Level(NAMES[i], "", seed=1000 + i * 37)
        pat(lv)
        if i % 3 == 0:
            lv.hint = HINTS_EXTRA[i % len(HINTS_EXTRA)]
        lv.offset = lv.rnd.uniform(-1.5, 1.5)
        levels.append(lv)
    return levels


def self_check(levels):
    """Prüft alle Fugen auf die Versatzregel."""
    for i, lv in enumerate(levels):
        for a, b in lv.nlinks:
            e = lv.ntracks[a][-1]
            s0 = lv.ntracks[b][0]
            dx, dy = s0[0] - e[0], s0[1] - e[1]
            if abs(abs(dx) - RATIO * abs(dy)) > 0.01:
                raise SystemExit(f"Fuge krumm in Level {i + 1}: dx={dx:.3f} dy={dy:.3f}")
    print(f"Fugen OK: {sum(len(lv.nlinks) for lv in levels)} Fugen in {len(levels)} Leveln")


if __name__ == "__main__":
    levels = build(50)
    self_check(levels)
    levels = [lv.to_js() for lv in levels]
    head = (
        "/**\n"
        " * 50 erzeugte Zusatz-Level – gleiche Fugen-Logik wie die handgebauten:\n"
        " * horizontaler Versatz = 1.664 x Höhendifferenz, damit sich jede Fuge\n"
        " * bei genau einer Drehung im Bild deckt. Bahn-Punkte sind Kugelmitten.\n"
        " *\n"
        " * Erzeugt mit gen-levels.py (nicht von Hand ändern).\n"
        " */\n\n"
        "export const EXTRA_LEVELS = [\n"
    )
    with open("levels-extra.js", "w", encoding="utf-8") as fh:
        fh.write(head)
        fh.write("\n\n".join(levels))
        fh.write("\n];\n")
    print(f"{len(levels)} Level geschrieben -> levels-extra.js")
