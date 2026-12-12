"""Generate official RSDeck multi-resolution Windows .ico and Android launcher icons (pure Python, SSAA)."""
import math
import pathlib
import struct
import zlib

ROOT = pathlib.Path(__file__).resolve().parents[1]


def clamp(v: float, lo: float = 0.0, hi: float = 1.0) -> float:
    return lo if v < lo else (hi if v > hi else v)


def smoothstep(edge0: float, edge1: float, x: float) -> float:
    t = clamp((x - edge0) / (edge1 - edge0))
    return t * t * (3.0 - 2.0 * t)


def sdf_round_rect(px: float, py: float, cx: float, cy: float, hw: float, hh: float, r: float) -> float:
    dx = abs(px - cx) - (hw - r)
    dy = abs(py - cy) - (hh - r)
    out = math.hypot(max(dx, 0.0), max(dy, 0.0))
    ins = min(max(dx, dy), 0.0)
    return out + ins - r


def sdf_segment(px: float, py: float, ax: float, ay: float, bx: float, by: float) -> float:
    vx, vy = bx - ax, by - ay
    wx, wy = px - ax, py - ay
    l2 = vx * vx + vy * vy
    t = 0.0 if l2 == 0.0 else clamp((wx * vx + wy * vy) / l2)
    dx = px - (ax + t * vx)
    dy = py - (ay + t * vy)
    return math.hypot(dx, dy)


def sample_icon(u: float, v: float) -> tuple[float, float, float, float]:
    d_outer = sdf_round_rect(u, v, 0.5, 0.5, 0.455, 0.455, 0.21)
    if d_outer > 0.015:
        return (0.0, 0.0, 0.0, 0.0)
    alpha = 1.0 - smoothstep(-0.006, 0.006, d_outer)

    # Dark obsidian diagonal gradient (#080D1A -> #121B2F)
    t_bg = clamp(u * 0.55 + v * 0.65)
    r = (8.0 * (1.0 - t_bg) + 18.0 * t_bg) / 255.0
    g = (13.0 * (1.0 - t_bg) + 27.0 * t_bg) / 255.0
    b = (26.0 * (1.0 - t_bg) + 47.0 * t_bg) / 255.0

    # Ambient cyan-indigo glow
    glow = math.exp(-((u - 0.30) ** 2 + (v - 0.26) ** 2) / 0.14) * 0.18
    r += glow * (6.0 / 255.0)
    g += glow * (182.0 / 255.0)
    b += glow * (212.0 / 255.0)

    # Neon bezel border ring (cyan #06B6D4 -> indigo #6366F1)
    d_ring = abs(sdf_round_rect(u, v, 0.5, 0.5, 0.42, 0.42, 0.18)) - 0.016
    ring_cov = 1.0 - smoothstep(-0.005, 0.005, d_ring)
    if ring_cov > 0.0:
        tr = clamp(u * 0.7 + v * 0.3)
        rr = (6.0 * (1.0 - tr) + 99.0 * tr) / 255.0
        rg = (182.0 * (1.0 - tr) + 102.0 * tr) / 255.0
        rb = (212.0 * (1.0 - tr) + 241.0 * tr) / 255.0
        r = r * (1.0 - ring_cov * 0.88) + rr * (ring_cov * 0.88)
        g = g * (1.0 - ring_cov * 0.88) + rg * (ring_cov * 0.88)
        b = b * (1.0 - ring_cov * 0.88) + rb * (ring_cov * 0.88)

    stroke = 0.036

    # Bold "R" monogram (u: 0.21..0.39, v: 0.32..0.68)
    d_r_stem = sdf_segment(u, v, 0.225, 0.33, 0.225, 0.67) - stroke
    d_r_top = sdf_segment(u, v, 0.225, 0.33, 0.315, 0.33) - stroke
    d_r_mid = sdf_segment(u, v, 0.225, 0.49, 0.315, 0.49) - stroke
    d_r_arc = (abs(math.hypot(u - 0.315, v - 0.41) - 0.08) - stroke) if u >= 0.315 else 1.0
    d_r_leg = sdf_segment(u, v, 0.295, 0.49, 0.385, 0.67) - stroke
    d_r = min(d_r_stem, d_r_top, d_r_mid, d_r_arc, d_r_leg)
    r_cov = 1.0 - smoothstep(-0.005, 0.005, d_r)
    if r_cov > 0.0:
        r = r * (1.0 - r_cov) + (248.0 / 255.0) * r_cov
        g = g * (1.0 - r_cov) + (250.0 / 255.0) * r_cov
        b = b * (1.0 - r_cov) + (252.0 / 255.0) * r_cov

    # Bold "S" monogram in electric cyan (u: 0.45..0.62, v: 0.33..0.67)
    d_s_top = sdf_segment(u, v, 0.51, 0.33, 0.59, 0.33) - stroke
    d_s_mid = sdf_segment(u, v, 0.51, 0.50, 0.55, 0.50) - stroke
    d_s_bot = sdf_segment(u, v, 0.47, 0.67, 0.55, 0.67) - stroke
    d_s_uarc = (abs(math.hypot(u - 0.51, v - 0.415) - 0.085) - stroke) if u <= 0.51 else 1.0
    d_s_larc = (abs(math.hypot(u - 0.55, v - 0.585) - 0.085) - stroke) if u >= 0.55 else 1.0
    d_s = min(d_s_top, d_s_mid, d_s_bot, d_s_uarc, d_s_larc)
    s_cov = 1.0 - smoothstep(-0.005, 0.005, d_s)
    if s_cov > 0.0:
        r = r * (1.0 - s_cov) + (6.0 / 255.0) * s_cov
        g = g * (1.0 - s_cov) + (182.0 / 255.0) * s_cov
        b = b * (1.0 - s_cov) + (212.0 / 255.0) * s_cov

    # Right Deck Column: 3 glowing deck tiles (Indigo, Emerald, Amber)
    tiles = [
        (0.755, 0.37, 0.060, 0.055, 0.024, (99.0 / 255.0, 102.0 / 255.0, 241.0 / 255.0)),
        (0.755, 0.50, 0.060, 0.055, 0.024, (16.0 / 255.0, 185.0 / 255.0, 129.0 / 255.0)),
        (0.755, 0.63, 0.060, 0.055, 0.024, (245.0 / 255.0, 158.0 / 255.0, 11.0 / 255.0)),
    ]
    for cx, cy, hw, hh, rad, (tr, tg, tb) in tiles:
        dt = sdf_round_rect(u, v, cx, cy, hw, hh, rad)
        tcov = 1.0 - smoothstep(-0.005, 0.005, dt)
        if tcov > 0.0:
            r = r * (1.0 - tcov) + tr * tcov
            g = g * (1.0 - tcov) + tg * tcov
            b = b * (1.0 - tcov) + tb * tcov

    return (clamp(r), clamp(g), clamp(b), clamp(alpha))


def render_png(size: int) -> bytes:
    ss = 3 if size <= 64 else 2
    inv_ss = 1.0 / (ss * ss)
    rows = []
    for y in range(size):
        row = bytearray([0])
        for x in range(size):
            ar = ag = ab = aa = 0.0
            for sy in range(ss):
                v = (y + (sy + 0.5) / ss) / size
                for sx in range(ss):
                    u = (x + (sx + 0.5) / ss) / size
                    cr, cg, cb, ca = sample_icon(u, v)
                    ar += cr * ca
                    ag += cg * ca
                    ab += cb * ca
                    aa += ca
            aa *= inv_ss
            if aa > 1e-5:
                fr = clamp(ar * inv_ss / aa)
                fg = clamp(ag * inv_ss / aa)
                fb = clamp(ab * inv_ss / aa)
            else:
                fr = fg = fb = 0.0
            row.extend((int(round(fr * 255)), int(round(fg * 255)), int(round(fb * 255)), int(round(aa * 255))))
        rows.append(bytes(row))

    raw = b"".join(rows)

    def chunk(tag: bytes, data: bytes) -> bytes:
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)

    ihdr = struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0)
    idat = zlib.compress(raw, 9)
    return b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", ihdr) + chunk(b"IDAT", idat) + chunk(b"IEND", b"")


def build_ico(frames: list[tuple[int, bytes]]) -> bytes:
    header = struct.pack("<HHH", 0, 1, len(frames))
    offset = 6 + 16 * len(frames)
    entries = []
    payloads = []
    for sz, png in frames:
        w = 0 if sz >= 256 else sz
        h = 0 if sz >= 256 else sz
        entries.append(struct.pack("<BBBBHHII", w, h, 0, 0, 1, 32, len(png), offset))
        payloads.append(png)
        offset += len(png)
    return header + b"".join(entries) + b"".join(payloads)


def main() -> None:
    ico_sizes = [16, 24, 32, 48, 64, 128, 256]
    ico_frames = [(sz, render_png(sz)) for sz in ico_sizes]
    ico_path = ROOT / "agent/RSDeck.Agent/rsdeck.ico"
    ico_path.write_bytes(build_ico(ico_frames))
    print(f"Wrote Windows icon: {ico_path} ({ico_path.stat().st_size} bytes)")

    mipmaps = {
        "mipmap-mdpi": 48,
        "mipmap-hdpi": 72,
        "mipmap-xhdpi": 96,
        "mipmap-xxhdpi": 144,
        "mipmap-xxxhdpi": 192,
    }
    res_dir = ROOT / "android/app/src/main/res"
    for folder, sz in mipmaps.items():
        d = res_dir / folder
        d.mkdir(parents=True, exist_ok=True)
        out = d / "ic_launcher.png"
        out.write_bytes(render_png(sz))
        print(f"Wrote Android mipmap: {out} ({sz}x{sz})")


if __name__ == "__main__":
    main()
