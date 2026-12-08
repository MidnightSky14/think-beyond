#!/usr/bin/env python3
"""
Erzeugt die 50 Zusatz-Level für "Illusion Bowling" -> levels-extra.js

Fugen-Regel (wie in den handgebauten Leveln): Damit eine Fuge bei genau einer
Drehung im Bild deckungsgleich liegt, muss der Versatz zwischen Fugen-Ende und
Fugen-Anfang parallel zur Blickrichtung der Kamera liegen. Die Kamera schaut
entlang (1, 0.85, 1); daraus folgt je Höhendifferenz dy ein Versatz von
1.664 * |dy| in x – oder, wenn der Versatz schräg in die Tiefe zeigt, eine
entsprechend gedrehte Richtung.

Neu in dieser Fassung:
  * viele verschiedene Bauformen (Block, Rampe, Halbrinne, Treppe, Ring-Loch,
    Tor-Bogen, schmaler Grat, lange Platte) und wechselnde Laufrichtungen
  * Level mit "tapToStop": Tippen startet und stoppt die Kugel
  * mehrphasige Level: die Fugen brauchen unterschiedliche Drehungen, also muss
    die Kugel vorher angehalten, weitergedreht und wieder gestartet werden

Erzeugt mit diesem Skript (levels-extra.js nicht von Hand ändern).
"""
import math
import random

BALL_R = 0.42

# Kamera-Basis (identisch zu main.js)
_n = math.sqrt(1.0 + 0.85 ** 2 + 1.0)
CAM = (1.0 / _n, 0.85 / _n, 1.0 / _n)
_rl = math.sqrt(CAM[2] ** 2 + CAM[0] ** 2)
RIGHT = (CAM[2] / _rl, 0.0, -CAM[0] / _rl)
UP = (
    CAM[1] * RIGHT[2] - CAM[2] * RIGHT[1],
    CAM[2] * RIGHT[0] - CAM[0] * RIGHT[2],
    CAM[0] * RIGHT[1] - CAM[1] * RIGHT[0],
)

BASE_DEG = 135.0  # Drehung, bei der eine "normale" Fuge deckt


def f(v):
    """Zahl als knapper JS-Literal."""
    s = f"{v:.3f}".rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


def seam_vec(dy, delta_deg=0.0):
    """Versatz einer Fuge für Höhendifferenz dy und Drehungsversatz delta."""
    phi = math.radians(BASE_DEG + delta_deg)
    k = dy / CAM[1]
    c, s = math.cos(-phi), math.sin(-phi)
    return (
        k * (CAM[0] * c + CAM[2] * s),
        dy,
        k * (-CAM[0] * s + CAM[2] * c),
    )


def rot_y(v, t):
    c, s = math.cos(t), math.sin(t)
    return (v[0] * c + v[2] * s, v[1], -v[0] * s + v[2] * c)


class Level:
    def __init__(self, name, seed, mirror=False):
        self.name = name
        self.hint = ""
        self.tip = None
        self.tap = False
        self.launch = None
        self.mirror = mirror
        self.rnd = random.Random(seed)
        self.parts = []
        self.tracks = []
        self.links = []
        self.phases = []       # Phase je Fuge (0 = erste Drehung, 1 = nach dem Stopp ...)
        self.angles = []       # zugehöriger Drehwinkel (nur für die Selbstkontrolle)
        self.pin = (0.0, 0.0, 0.0)
        self.offset = 0.0

    # ---------------------------------------------------------- Bausteine
    def track(self, pts):
        self.tracks.append(
            [(round(float(x), 3), round(float(y), 3), round(float(z), 3)) for x, y, z in pts]
        )
        return len(self.tracks) - 1

    def link(self, a, b, phase, angle):
        self.links.append((a, b))
        self.phases.append(phase)
        self.angles.append(angle)

    # ------------------------------------------------------- Serialisierung
    def xv(self, x):
        return -x if self.mirror else x

    def vec(self, v):
        return f"[{f(self.xv(v[0]))}, {f(v[1])}, {f(v[2])}]"

    def size(self, s):
        return f"[{f(s[0])}, {f(s[1])}, {f(s[2])}]"

    def part_js(self, p):
        t = p["type"]
        if t in ("block", "pillar"):
            return f'      {{ type: "{t}", at: {self.vec(p["at"])}, size: {self.size(p["size"])} }},'
        if t == "ramp":
            return (
                f'      {{ type: "ramp", from: {self.vec(p["from"])}, '
                f'to: {self.vec(p["to"])}, width: {f(p["width"])} }},'
            )
        if t == "pipe":
            return (
                f'      {{ type: "pipe", from: {self.vec(p["from"])}, '
                f'to: {self.vec(p["to"])}, r: {f(p["r"])} }},'
            )
        if t == "ring":
            return (
                f'      {{ type: "ring", at: {self.vec(p["at"])}, '
                f'size: {self.size(p["size"])}, hole: {f(p["hole"])} }},'
            )
        if t in ("arch", "hook"):
            return f'      {{ type: "{t}", at: {self.vec(p["at"])}, r: {f(p["r"])} }},'
        raise SystemExit(f"Unbekannter Baustein: {t}")

    def to_js(self):
        lines = ["  {"]
        lines.append(f'    name: "{self.name}",')
        lines.append(f'    hint: "{self.hint}",')
        if self.tip:
            lines.append(f'    tip: "{self.tip}",')
        if self.tap:
            lines.append("    tapToStop: true,")
        if self.launch:
            lines.append(f"    launchSpeed: {f(self.launch)},")
        lines.append(f"    startOffset: {f(self.offset)},")
        lines.append("    parts: [")
        lines.extend(self.part_js(p) for p in self.parts)
        lines.append("    ],")
        lines.append("    tracks: [")
        for t in self.tracks:
            pts = ", ".join(self.vec(p) for p in t)
            lines.append(f"      {{ points: [{pts}] }},")
        lines.append("    ],")
        if self.links:
            lines.append("    links: [")
            for a, b in self.links:
                lines.append(f"      [{a}, {b}],")
            lines.append("    ],")
        else:
            lines.append("    links: [],")
        if any(p for p in self.phases):
            lines.append("    phases: [" + ", ".join(str(p) for p in self.phases) + "],")
        lines.append(f"    pin: {{ at: {self.vec(self.pin)} }},")
        lines.append("  },")
        return "\n".join(lines)


class Builder:
    """Baut eine Bahn Stück für Stück von links nach rechts."""

    def __init__(self, lv, x, y, z=0.0):
        self.lv = lv
        self.x, self.y, self.z = float(x), float(y), float(z)
        self.last = None
        self.phase = 0
        self.angle = math.radians(BASE_DEG)

    def _track(self, pts):
        t = self.lv.track(pts)
        if self.last is not None:
            self.lv.link(self.last, t, self.phase, self.angle)
        self.last = t
        self.phase = 0
        self.angle = math.radians(BASE_DEG)
        return t

    def block(self, length, depth=None, height=None, z=None, gate=None):
        r = self.lv.rnd
        z = self.z if z is None else z
        d = depth if depth is not None else r.uniform(2.6, 3.4)
        h = height if height is not None else r.uniform(1.4, 2.2)
        x0, y = self.x, self.y
        x1 = x0 + length
        self.lv.parts.append(
            {"type": "block", "at": ((x0 + x1) / 2, y - BALL_R - h / 2, z),
             "size": (length + 0.3, h, d)}
        )
        if gate is not None:
            add_gate(self.lv, x0 + length * gate, y, z)
        self._track([(x0, y, z), (x1, y, z)])
        self.x = x1
        return self

    def ramp(self, length, drop=0.0, width=None, z=None, gate=None):
        r = self.lv.rnd
        z = self.z if z is None else z
        w = width if width is not None else r.uniform(2.4, 3.0)
        x0, y0 = self.x, self.y
        x1, y1 = x0 + length, y0 - drop
        self.lv.parts.append(
            {"type": "ramp", "from": (x0, y0 - BALL_R, z),
             "to": (x1, y1 - BALL_R, z), "width": w}
        )
        if gate is not None:
            add_gate(self.lv, x0 + length * gate, y0 - drop * gate, z)
        self._track([(x0, y0, z), (x1, y1, z)])
        self.x, self.y = x1, y1
        return self

    def pipe(self, length, drop=0.0, r=None, z=None, gate=None):
        rr = r if r is not None else self.lv.rnd.uniform(0.78, 0.9)
        z = self.z if z is None else z
        x0, y0 = self.x, self.y
        x1, y1 = x0 + length, y0 - drop
        self.lv.parts.append(
            {"type": "pipe", "from": (x0, y0 - BALL_R, z),
             "to": (x1, y1 - BALL_R, z), "r": rr}
        )
        if gate is not None:
            add_gate(self.lv, x0 + length * gate, y0 - drop * gate, z)
        self._track([(x0, y0, z), (x1, y1, z)])
        self.x, self.y = x1, y1
        return self

    def steps(self, n=3, tread=1.1, drop=0.3, depth=2.4, height=1.0, z=None):
        z = self.z if z is None else z
        x0, y0 = self.x, self.y
        pts = [(x0, y0, z)]
        for i in range(n):
            xa = x0 + i * tread
            yy = y0 - i * drop
            self.lv.parts.append(
                {"type": "block", "at": (xa + tread / 2, yy - BALL_R - height / 2, z),
                 "size": (tread + 0.14, height, depth)}
            )
            pts.append((xa + tread, yy, z))
        self._track(pts)
        self.x = x0 + n * tread
        self.y = y0 - (n - 1) * drop
        return self

    def drop(self, fall, size=2.3, plate=1.0, hole=0.95, z=None):
        """Lochplatte; die Kugel fällt senkrecht durch."""
        z = self.z if z is None else z
        y = self.y
        self.lv.parts.append(
            {"type": "ring", "at": (self.x, y - BALL_R - plate / 2, z),
             "size": (size, plate, size), "hole": hole}
        )
        self._track([(self.x, y, z), (self.x, y - fall, z)])
        self.y = y - fall
        return self

    def seam(self, dy, delta=0.0, phase=0):
        dx, _, dz = seam_vec(dy, delta)
        self.x += dx
        self.y += dy
        self.z += dz
        self.phase = phase
        self.angle = math.radians(BASE_DEG + delta)
        return self

    def pin(self, back=0.7):
        self.lv.pin = (self.x - back, self.y - BALL_R, self.z)
        return self


def add_gate(lv, x, y, z=0.0, r=0.95):
    lv.parts.append({"type": "arch", "at": (x, y, z), "r": r})


def add_pillar(lv, x, top, h, z=-2.1, w=0.7):
    lv.parts.append({"type": "pillar", "at": (x, top - h / 2, z), "size": (w, h, w)})


def seg(b, kind, length, gate=None):
    """Ein Abschnitt nach Wahl."""
    r = b.lv.rnd
    if kind == "block":
        b.block(length, depth=r.uniform(2.6, 3.2), height=r.uniform(1.2, 2.0), gate=gate)
    elif kind == "ramp":
        b.ramp(length, r.uniform(0.25, 0.6), gate=gate)
    else:
        b.pipe(length, r.uniform(0.25, 0.6), gate=gate)


# --------------------------------------------------------------- Bauformen

def lvl_block_ramp(lv):
    r = lv.rnd
    y = r.uniform(2.2, 3.2)
    b = Builder(lv, -4.4, y)
    b.block(r.uniform(2.8, 3.4), gate=0.55)
    b.seam(-r.uniform(0.8, 1.2))
    b.ramp(r.uniform(2.6, 3.0), r.uniform(0.4, 0.8))
    b.pin()
    add_pillar(lv, -4.5, y - 0.7, r.uniform(3.2, 4.6))
    lv.hint = "Block und Rampe finden nur in einer Drehung zusammen."


def lvl_ramps(lv):
    r = lv.rnd
    y = r.uniform(2.6, 3.6)
    b = Builder(lv, -4.4, y)
    b.ramp(r.uniform(2.8, 3.2), r.uniform(0.4, 0.8), gate=0.5)
    b.seam(-r.uniform(0.9, 1.4))
    b.ramp(r.uniform(2.6, 3.0), r.uniform(0.4, 0.9))
    b.pin()
    lv.hint = "Beide Rampen müssen in dieselbe Richtung kippen."


def lvl_pipes(lv):
    r = lv.rnd
    y = r.uniform(2.4, 3.4)
    b = Builder(lv, -4.3, y)
    b.pipe(r.uniform(2.7, 3.1), r.uniform(0.3, 0.6), gate=0.5)
    b.seam(-r.uniform(0.9, 1.3))
    b.pipe(r.uniform(2.6, 3.0), r.uniform(0.3, 0.7))
    b.pin(0.6)
    lv.hint = "Zwei Halbrinnen – erst die richtige Drehung macht eine Bahn daraus."


def lvl_gates(lv):
    r = lv.rnd
    y = r.uniform(2.3, 3.1)
    b = Builder(lv, -4.6, y)
    b.block(r.uniform(3.4, 4.0))
    add_gate(lv, -3.6, y, 0.0, r.uniform(0.9, 1.0))
    add_gate(lv, -1.9, y, 0.0, r.uniform(0.9, 1.0))
    b.seam(-r.uniform(0.8, 1.1))
    b.ramp(r.uniform(2.6, 3.0), r.uniform(0.4, 0.9))
    b.pin()
    lv.hint = "Zwei Tore, ein Weg: dreh sie auf eine Linie."


def lvl_stairs(lv):
    r = lv.rnd
    y = r.uniform(3.2, 4.0)
    b = Builder(lv, -4.6, y)
    b.steps(n=r.choice([3, 3, 4]), tread=r.uniform(1.0, 1.15),
            drop=r.uniform(0.26, 0.34), depth=r.uniform(2.2, 2.8), height=1.0)
    b.seam(-r.uniform(0.7, 1.1))
    b.block(r.uniform(2.6, 3.0), height=r.uniform(1.3, 1.9))
    b.pin()
    add_pillar(lv, -1.2, y - 1.4, r.uniform(3.0, 4.4))
    lv.hint = "Die Treppe endet in der Luft – das Landestück wartet woanders."


def lvl_tower(lv):
    r = lv.rnd
    y = r.uniform(5.0, 5.8)
    b = Builder(lv, -4.4, y)
    b.block(r.uniform(2.2, 2.5), height=r.uniform(2.4, 3.2), gate=0.5)
    b.seam(-r.uniform(1.4, 1.7))
    b.drop(r.uniform(2.2, 2.8))
    b.seam(-r.uniform(0.7, 1.0))
    b.ramp(r.uniform(2.6, 3.0), r.uniform(0.4, 0.8))
    b.pin()
    lv.hint = "Hoch oben geht es los – und tief hinunter."


def lvl_beam(lv):
    r = lv.rnd
    y = r.uniform(2.8, 3.6)
    b = Builder(lv, -4.2, y)
    b.block(r.uniform(3.0, 3.6), depth=r.uniform(1.0, 1.2), height=r.uniform(2.0, 3.0), gate=0.5)
    b.seam(-r.uniform(0.8, 1.1))
    b.ramp(r.uniform(2.6, 3.0), r.uniform(0.4, 0.8), width=r.uniform(1.1, 1.3))
    b.pin()
    add_pillar(lv, -3.2, y - 0.4, r.uniform(4.0, 5.4))
    add_pillar(lv, -0.2, y - 0.9, r.uniform(3.0, 4.2))
    lv.hint = "Ein schmaler Grat: die Kugel braucht die richtige Flucht."


def lvl_long(lv):
    r = lv.rnd
    y = r.uniform(2.4, 3.2)
    b = Builder(lv, -4.8, y)
    b.block(r.uniform(4.0, 4.6), height=r.uniform(1.5, 2.1), gate=0.6)
    b.seam(-r.uniform(0.9, 1.2))
    b.ramp(r.uniform(2.8, 3.2), r.uniform(0.7, 1.1))
    b.pin()
    lv.hint = "Ein langer Lauf, eine Fuge, ein steiler Schluss."


def lvl_three(lv):
    r = lv.rnd
    y = r.uniform(2.6, 3.6)
    b = Builder(lv, -4.6, y)
    kinds = r.sample(["block", "ramp", "pipe"], 3)
    for i, kind in enumerate(kinds):
        seg(b, kind, r.uniform(2.2, 2.6), gate=0.5 if i == 0 else None)
        if i < 2:
            b.seam(-r.uniform(0.6, 0.9))
    b.pin()
    lv.hint = "Drei Stücke, zwei Fugen – eine Drehung muss beide treffen."


def lvl_ring(lv):
    r = lv.rnd
    y = r.uniform(3.0, 3.8)
    b = Builder(lv, -4.6, y)
    b.ramp(r.uniform(2.6, 3.0), r.uniform(0.3, 0.6), gate=0.55)
    b.seam(-r.uniform(0.7, 1.0))
    b.drop(r.uniform(2.0, 2.6))
    b.seam(-r.uniform(0.6, 0.9))
    b.block(r.uniform(2.6, 3.0), height=r.uniform(1.4, 2.0))
    b.pin()
    lv.hint = "Die Kugel fällt durch das Loch – nur in der einen Drehung trifft sie es."


def lvl_hold2(lv):
    r = lv.rnd
    b = Builder(lv, -4.6, r.uniform(2.4, 2.9))
    b.block(r.uniform(2.4, 2.8), height=r.uniform(1.5, 1.9), gate=0.55)
    b.seam(-0.8, 0.0, 0)
    b.block(r.uniform(3.0, 3.3), height=r.uniform(1.2, 1.6))
    b.seam(-r.uniform(0.7, 0.85), -90.0, 1)
    b.ramp(r.uniform(2.6, 2.9), r.uniform(0.4, 0.6))
    b.pin()
    lv.tap = True
    lv.launch = 2.9
    lv.tip = "Tippen startet · Tippen stoppt · dann drehen und weiter"
    lv.hint = "Vor der zweiten Fuge antippen, eine Vierteldrehung weiter, wieder antippen."


def lvl_hold3(lv):
    b = Builder(lv, -4.8, 3.2)
    b.block(2.3, depth=2.9, height=1.6, gate=0.5)
    b.seam(-0.75, 0.0, 0)
    b.block(2.7, depth=2.9, height=1.3)
    b.seam(-0.7, -90.0, 1)
    b.block(2.5, depth=2.9, height=1.2)
    b.seam(-0.7, 0.0, 2)
    b.ramp(2.6, 0.5)
    b.pin()
    lv.tap = True
    lv.launch = 2.6
    lv.tip = "Tippen startet · Tippen stoppt · dann neu drehen"
    lv.hint = "Zweimal anhalten und weiterdrehen – jede Fuge braucht ihre eigene Vierteldrehung."


# ------------------------------------------------------------------- Plan
PLAN = [
    (lvl_block_ramp, "Die Schräge", {}),
    (lvl_pipes, "Die Rinne", {}),
    (lvl_stairs, "Die Treppe", {}),
    (lvl_ramps, "Zwei Neigungen", {}),
    (lvl_ring, "Der Schlund", {}),
    (lvl_gates, "Zwei Tore", {}),
    (lvl_three, "Drei Stücke", {}),
    (lvl_beam, "Der schmale Grat", {}),
    (lvl_long, "Der lange Weg", {}),
    (lvl_block_ramp, "Das Plateau", {}),
    (lvl_tower, "Der Fallturm", {}),
    (lvl_ramps, "Gegenlicht", {"mirror": True, "tap": True}),
    (lvl_stairs, "Die Stufen", {}),
    (lvl_three, "Die Fallfolge", {}),
    (lvl_ring, "Der Trichter", {}),
    (lvl_gates, "Das Tor", {}),
    (lvl_pipes, "Die Halbrinne", {}),
    (lvl_hold2, "Die Pause", {}),
    (lvl_beam, "Der Grat", {}),
    (lvl_long, "Die Brücke", {}),
    (lvl_block_ramp, "Der Absatz", {"mirror": True}),
    (lvl_three, "Drei Bahnen", {}),
    (lvl_tower, "Der Abgrund", {"mirror": True}),
    (lvl_stairs, "Die Staffel", {}),
    (lvl_ring, "Der Kessel", {}),
    (lvl_ramps, "Die Platte", {"tap": True}),
    (lvl_gates, "Das Fenster", {}),
    (lvl_three, "Die Furche", {}),
    (lvl_block_ramp, "Die Kante", {}),
    (lvl_pipes, "Der Riss", {}),
    (lvl_hold3, "Der Halt", {}),
    (lvl_stairs, "Die Stiege", {"mirror": True}),
    (lvl_ramps, "Der Spalt", {}),
    (lvl_long, "Der Steg", {}),
    (lvl_ring, "Das Nadelöhr", {}),
    (lvl_beam, "Der schmale Weg", {"tap": True}),
    (lvl_three, "Die Biegung", {"mirror": True}),
    (lvl_block_ramp, "Der Überhang", {}),
    (lvl_gates, "Der Durchblick", {}),
    (lvl_tower, "Der Sturz", {}),
    (lvl_hold2, "Die Wende", {"mirror": True}),
    (lvl_ramps, "Der Bogen", {}),
    (lvl_long, "Die Terrasse", {"tap": True}),
    (lvl_pipes, "Die Furt", {}),
    (lvl_stairs, "Die Schwellen", {}),
    (lvl_ring, "Die Schüssel", {}),
    (lvl_three, "Der Knick", {}),
    (lvl_block_ramp, "Die Naht", {}),
    (lvl_ramps, "Der Abschied", {}),
    (lvl_hold3, "Der zweite Blick", {"mirror": True}),
]


def build():
    levels = []
    for i, (fn, name, opts) in enumerate(PLAN):
        lv = Level(name, seed=2000 + i * 41 + 7, mirror=opts.get("mirror", False))
        fn(lv)
        if opts.get("tap"):
            lv.tap = True
            lv.tip = "Tippen startet und stoppt die Kugel · Ziehen dreht"
        lv.offset = lv.rnd.uniform(0.85, 1.55) * lv.rnd.choice([-1, 1])
        levels.append(lv)
    return levels


def self_check(levels):
    """Prüft Fugenwinkel, Anschlüsse, Pin-Lage und Ausmaße."""
    widths, heights = [], []
    n_links = 0
    for i, lv in enumerate(levels):
        if not lv.pin or not lv.tracks:
            raise SystemExit(f"Level {i + 1} ({lv.name}) hat keine Bahn oder keinen Pin")
        for (a, b), ang in zip(lv.links, lv.angles):
            e = lv.tracks[a][-1]
            s = lv.tracks[b][0]
            d = (s[0] - e[0], s[1] - e[1], s[2] - e[2])
            dd = rot_y(d, ang)
            r_off = dd[0] * RIGHT[0] + dd[1] * RIGHT[1] + dd[2] * RIGHT[2]
            u_off = dd[0] * UP[0] + dd[1] * UP[1] + dd[2] * UP[2]
            # 3 Nachkommastellen in den Daten -> kleine Rundungsreste erlaubt
            if abs(r_off) > 2e-3 or abs(u_off) > 2e-3:
                raise SystemExit(
                    f"Fuge krumm in Level {i + 1} ({lv.name}): r={r_off:.5f} u={u_off:.5f}"
                )
            n_links += 1
        last = lv.tracks[-1][-1]
        if abs((lv.pin[1] + BALL_R) - last[1]) > 0.01:
            raise SystemExit(f"Pin sitzt nicht auf der Bahn in Level {i + 1} ({lv.name})")
        xs = [p[0] for t in lv.tracks for p in t]
        ys = [p[1] for t in lv.tracks for p in t]
        widths.append(max(xs) - min(xs))
        heights.append(max(ys) - min(ys))
        if widths[-1] > 13.5:
            raise SystemExit(f"Level {i + 1} ({lv.name}) ist zu breit: {widths[-1]:.2f}")
        if heights[-1] > 9.0:
            raise SystemExit(f"Level {i + 1} ({lv.name}) ist zu hoch: {heights[-1]:.2f}")

    names = [lv.name for lv in levels]
    if len(set(names)) != len(names):
        raise SystemExit("Level-Namen sind nicht eindeutig")
    taps = sum(1 for lv in levels if lv.tap)
    multi = sum(1 for lv in levels if any(p for p in lv.phases))
    print(
        f"{len(levels)} Level, {n_links} Fugen, {taps} mit Stopp-Tipp, "
        f"{multi} mehrphasig, Breite {min(widths):.1f}-{max(widths):.1f}, "
        f"Höhe {min(heights):.1f}-{max(heights):.1f}"
    )


if __name__ == "__main__":
    levels = build()
    self_check(levels)
    js = [lv.to_js() for lv in levels]
    head = (
        "/**\n"
        " * 50 erzeugte Zusatz-Level für \"Illusion Bowling\".\n"
        " *\n"
        " * Jede Fuge ist so gebaut, dass sie bei genau einer Drehung im Bild\n"
        " * deckungsgleich liegt (Versatz parallel zur Blickrichtung der Kamera).\n"
        " * Bahn-Punkte sind Kugelmitten.\n"
        " *\n"
        " * tapToStop: Tippen startet und stoppt die Kugel.\n"
        " * phases:    Fugen mit unterschiedlicher nötiger Drehung – dazwischen\n"
        " *            muss angehalten und weitergedreht werden.\n"
        " *\n"
        " * Erzeugt mit gen-levels.py (nicht von Hand ändern).\n"
        " */\n\n"
        "export const EXTRA_LEVELS = [\n"
    )
    with open("levels-extra.js", "w", encoding="utf-8") as fh:
        fh.write(head)
        fh.write("\n\n".join(js))
        fh.write("\n];\n")
    print(f"{len(js)} Level geschrieben -> levels-extra.js")
