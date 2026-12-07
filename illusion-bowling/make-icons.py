# Erzeugt die PNG-Varianten des Ball-Logos (Favicon 32 px, Apple-Touch 180 px)
# ohne externe Bildbibliothek: weiches Rendering mit Supersampling + eigenem
# PNG-Encoder. Optik entspricht dem Ball aus main.js (magenta glühende Kugel).
import math
import struct
import zlib

BG = (5, 7, 15)
GLOW = (255, 45, 94)
BALL_HI = (255, 216, 228)
BALL_MID = (255, 92, 134)
BALL_LOW = (255, 45, 94)
BALL_DARK = (140, 18, 56)
HOLE = (74, 10, 32)

R = 0.305
HOLES = ((0.585, 0.415, 0.045), (0.655, 0.520, 0.036), (0.555, 0.585, 0.040))


def clamp01(v):
    return 0.0 if v < 0 else 1.0 if v > 1 else v


def mix(a, b, t):
    return (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t)


def shade(x, y, size):
    col = BG

    # Magenta-Aura um die Kugel
    d = math.hypot(x - 0.5, y - 0.5)
    col = mix(col, GLOW, clamp01(1 - d / 0.48) ** 2 * 0.6)

    # Kugel mit weicher Kante
    bd = math.hypot(x - 0.5, y - 0.5)
    cov = clamp01((R - bd) * size / 1.2)
    if cov > 0:
        t = clamp01(math.hypot(x - 0.40, y - 0.385) / (R * 1.55))
        if t < 0.45:
            bc = mix(BALL_HI, BALL_MID, t / 0.45)
        elif t < 0.8:
            bc = mix(BALL_MID, BALL_LOW, (t - 0.45) / 0.35)
        else:
            bc = mix(BALL_LOW, BALL_DARK, (t - 0.8) / 0.2)

        hl = math.exp(-(((x - 0.405) / 0.075) ** 2 + ((y - 0.39) / 0.055) ** 2)) * 0.85
        bc = mix(bc, (255, 255, 255), clamp01(hl))

        for hx, hy, hr in HOLES:
            hc = clamp01((hr - math.hypot(x - hx, y - hy)) * size / 1.2)
            if hc > 0:
                bc = mix(bc, HOLE, hc * 0.85)

        col = mix(col, bc, cov)

    return col


def render(size, ss=3):
    rows = []
    n = ss * ss
    for py in range(size):
        row = []
        for px in range(size):
            acc = [0.0, 0.0, 0.0]
            for sy in range(ss):
                for sx in range(ss):
                    x = (px + (sx + 0.5) / ss) / size
                    y = (py + (sy + 0.5) / ss) / size
                    c = shade(x, y, size)
                    acc[0] += c[0]
                    acc[1] += c[1]
                    acc[2] += c[2]
            row.extend(int(round(v / n)) for v in acc)
        rows.append(row)
    return rows


def write_png(path, size, rows):
    raw = b"".join(b"\x00" + bytes(r) for r in rows)

    def chunk(tag, data):
        return (
            struct.pack(">I", len(data))
            + tag
            + data
            + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)
        )

    ihdr = struct.pack(">IIBBBBB", size, size, 8, 2, 0, 0, 0)
    with open(path, "wb") as fh:
        fh.write(b"\x89PNG\r\n\x1a\n")
        fh.write(chunk(b"IHDR", ihdr))
        fh.write(chunk(b"IDAT", zlib.compress(raw, 9)))
        fh.write(chunk(b"IEND", b""))


for size, supersample, name in ((32, 4, "icon-32.png"), (180, 3, "icon-180.png")):
    write_png(name, size, render(size, supersample))
    print("geschrieben:", name, size, "px")
