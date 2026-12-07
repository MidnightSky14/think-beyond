# Erzeugt die Icon-Dateien des Ball-Logos ohne externe Bildbibliothek:
#   icon-32.png / icon-180.png  – Favicon-Fallback und Apple-Touch-Icon
#   favicon.ico                 – klassisches Icon (16/32/48 px) für Safari u. a.
# Optik entspricht dem Ball aus main.js (magenta glühende Kugel).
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


def _chunk(tag, data):
    return (
        struct.pack(">I", len(data))
        + tag
        + data
        + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)
    )


def png_bytes(size, rows):
    """RGB-PNG als Bytes (für Dateien und als Inhalt im ICO)."""
    raw = b"".join(b"\x00" + bytes(r) for r in rows)
    ihdr = struct.pack(">IIBBBBB", size, size, 8, 2, 0, 0, 0)
    return (
        b"\x89PNG\r\n\x1a\n"
        + _chunk(b"IHDR", ihdr)
        + _chunk(b"IDAT", zlib.compress(raw, 9))
        + _chunk(b"IEND", b"")
    )


def write_png(path, size, rows):
    with open(path, "wb") as fh:
        fh.write(png_bytes(size, rows))


def write_ico(path, images):
    """images: Liste von (size, png_bytes). PNG-Inhalte sind im ICO erlaubt."""
    header = struct.pack("<HHH", 0, 1, len(images))
    entries = b""
    blobs = b""
    offset = 6 + 16 * len(images)
    for size, data in images:
        entries += struct.pack(
            "<BBBBHHII",
            size if size < 256 else 0,  # Breite
            size if size < 256 else 0,  # Höhe
            0,  # Farbanzahl (0 = volle Palette)
            0,  # reserviert
            1,  # Ebenen
            32,  # Bit pro Pixel
            len(data),
            offset,
        )
        blobs += data
        offset += len(data)
    with open(path, "wb") as fh:
        fh.write(header + entries + blobs)


if __name__ == "__main__":
    write_png("icon-32.png", 32, render(32, 4))
    write_png("icon-180.png", 180, render(180, 3))
    write_ico(
        "favicon.ico",
        [(16, png_bytes(16, render(16, 6))), (32, png_bytes(32, render(32, 4))), (48, png_bytes(48, render(48, 4)))],
    )
    print("geschrieben: icon-32.png, icon-180.png, favicon.ico")
