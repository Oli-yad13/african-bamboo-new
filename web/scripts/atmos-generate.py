# Background atmosphere for the site: komorebi (sun through a bamboo canopy
# falling on the page) and a surveyor's contour sheet of the highlands.
#
#   python -I scripts/atmos-generate.py            -> scripts/.atmos/*.png
#   node scripts/atmos-encode.mjs                  -> public/sketches/atmos-*.webp
#
# Every output is an alpha mask (white = shade / ink). The page colours it with
# CSS mask-image, so the same file can be navy on white or deep green on the
# pale leaf band.
#
# Canopy: leaves are drawn as an occlusion map and then convolved with a disc,
# the way a real sun (half a degree wide) images every gap in a canopy as a
# round, soft-edged spot. High leaves get a wide disc (round dapples, deep
# penumbra), low leaves a narrow one (you can just read a leaf). Far and near
# are written as separate layers so they can drift at different speeds.

import math
import os
import sys

import cv2
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, ".atmos")
os.makedirs(OUT, exist_ok=True)

W, H = 1000, 1100  # canvas; close to the old 9:11 shadow so call sites keep their framing


# ---------------------------------------------------------------- helpers
def value_noise(rng, w, h, cells, octaves=4, falloff=0.5):
    acc = np.zeros((h, w), np.float32)
    amp, tot = 1.0, 0.0
    for o in range(octaves):
        c = cells * (2 ** o)
        g = rng.random((int(c * h / w) + 3, c + 3)).astype(np.float32)
        up = cv2.resize(g, (w + 2 * w // c, h + 2 * w // c), interpolation=cv2.INTER_CUBIC)
        ox, oy = rng.integers(0, max(1, w // c)), rng.integers(0, max(1, w // c))
        acc += amp * up[oy : oy + h, ox : ox + w]
        tot += amp
        amp *= falloff
    acc /= tot
    acc -= acc.min()
    acc /= max(acc.max(), 1e-6)
    return acc


def smoothstep(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


SUN_ANGLE = 28  # degrees: low afternoon sun, so each sun image is an ellipse on the wall
SUN_STRETCH = 1.45


def disc(r):
    """The sun's image through a pinhole gap: an ellipse, stretched along the light."""
    r = max(1, int(round(r)))
    R = int(math.ceil(r * SUN_STRETCH)) + 1
    k = np.zeros((2 * R + 1, 2 * R + 1), np.float32)
    cv2.ellipse(k, ((R, R), (2 * r * SUN_STRETCH, 2 * r), SUN_ANGLE), 1.0, -1, cv2.LINE_AA)
    return k / k.sum()


def envelope(rng, cx, cy, rx, ry, ang, wobble=0.35):
    """A soft, irregular pool: 1 in the middle, 0 well before the canvas edge."""
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    ca, sa = math.cos(ang), math.sin(ang)
    dx, dy = xx - cx, yy - cy
    u = (dx * ca + dy * sa) / rx
    v = (-dx * sa + dy * ca) / ry
    d = np.sqrt(u * u + v * v)
    n = value_noise(rng, W, H, 3, 3)
    d = d * (1 + wobble * (n - 0.5) * 2)
    e = 1 - smoothstep(0.35, 1.0, d)
    # never touch the frame, whatever the noise did
    m = 170
    edge = np.minimum.reduce([xx, yy, W - 1 - xx, H - 1 - yy])
    return (e * smoothstep(0, m, edge)).astype(np.float32)


# ---------------------------------------------------------------- canopy
def leaf_poly(x, y, ang, L, Wd, bend):
    """Lanceolate bamboo leaf: widest a third of the way up, long drawn-out tip."""
    n = 18
    ts = np.linspace(0, 1, n)
    prof = np.sqrt(ts) * (1 - ts) ** 1.25
    prof /= prof.max()
    ca, sa = math.cos(ang), math.sin(ang)
    left, right = [], []
    for t, p in zip(ts, prof):
        ax = t * L
        off = bend * L * t * t
        hw = 0.5 * Wd * p
        for side, lst in ((1, left), (-1, right)):
            lx, ly = ax, off + side * hw
            lst.append((x + lx * ca - ly * sa, y + lx * sa + ly * ca))
    pts = np.array(left + right[::-1], np.float32)
    return pts


def spray(img, rng, x, y, ang, scale, twig_w):
    """A twig with leaves alternating along it and a fan at its tip."""
    tl = scale * rng.uniform(70, 150)
    curve = rng.uniform(-0.5, 0.5)
    pts = []
    for i in range(12):
        t = i / 11
        a = ang + curve * t
        pts.append((x + math.cos(a) * tl * t, y + math.sin(a) * tl * t))
    pts = np.array(pts, np.float32)
    if twig_w > 0:
        cv2.polylines(img, [np.round(pts * 4).astype(np.int32)], False, 1.0, max(1, int(round(twig_w))), cv2.LINE_AA, 2)
    side = 1
    nodes = rng.integers(2, 5)
    for k in range(nodes):
        t = 0.35 + 0.6 * k / max(1, nodes)
        i = min(11, int(t * 11))
        px, py = pts[i]
        a = ang + curve * t + side * rng.uniform(0.45, 0.95)
        L = scale * rng.uniform(48, 92)
        poly = leaf_poly(px, py, a, L, L * rng.uniform(0.13, 0.18), side * rng.uniform(0.02, 0.12) + 0.06)
        cv2.fillPoly(img, [np.round(poly * 4).astype(np.int32)], 1.0, cv2.LINE_AA, 2)
        side = -side
    ex, ey = pts[-1]
    fan = rng.integers(3, 6)
    base = ang + curve
    for k in range(fan):
        a = base + (k - (fan - 1) / 2) * rng.uniform(0.32, 0.5)
        L = scale * rng.uniform(55, 105)
        poly = leaf_poly(ex, ey, a, L, L * rng.uniform(0.13, 0.17), rng.uniform(-0.1, 0.16))
        cv2.fillPoly(img, [np.round(poly * 4).astype(np.int32)], 1.0, cv2.LINE_AA, 2)


def canopy_layer(rng, env, count, scale, twig_w, droop, branch_w):
    """Occlusion map (1 = leaf) of arching branches carrying sprays."""
    occ = np.zeros((H, W), np.float32)
    placed = 0
    tries = 0
    while placed < count and tries < count * 40:
        tries += 1
        # walk along an arching branch
        bx, by = rng.uniform(-100, W + 100), rng.uniform(-100, H + 100)
        ba = droop + rng.uniform(-0.9, 0.9)
        steps = rng.integers(4, 9)
        path = [(bx, by)]
        for s in range(steps):
            ba += rng.uniform(-0.12, 0.2)
            bx += math.cos(ba) * 70 * scale
            by += math.sin(ba) * 70 * scale
            path.append((bx, by))
        arr = np.array(path, np.float32)
        ok = [(0 <= px < W and 0 <= py < H and rng.random() < env[int(py), int(px)] ** 0.7) for px, py in path]
        if sum(ok) < 2:
            continue
        if branch_w > 0:
            cv2.polylines(occ, [np.round(arr * 4).astype(np.int32)], False, 1.0, max(1, int(round(branch_w))), cv2.LINE_AA, 2)
        for (px, py), good in zip(path, ok):
            if not good:
                continue
            for _ in range(rng.integers(1, 3)):
                spray(occ, rng, px, py, ba + rng.choice([-1, 1]) * rng.uniform(0.5, 1.4) + 0.35, scale, twig_w)
                placed += 1
    return np.clip(occ, 0, 1)


def canopy(seed):
    rng = np.random.default_rng(seed)
    # where the pool of shade sits on the canvas, and its lean
    cx = W * rng.uniform(0.42, 0.58)
    cy = H * rng.uniform(0.42, 0.56)
    env = envelope(rng, cx, cy, W * rng.uniform(0.5, 0.58), H * rng.uniform(0.34, 0.4), rng.uniform(-1.05, -0.75), 0.45)
    droop = rng.uniform(0.2, 0.7)

    # the mass of the canopy: a loose layer of sprays, imaged through a wide sun
    # disc, gives the shade its ragged outline and uneven depth
    mass = canopy_layer(rng, env, MASS_N, 1.0, 1.4, droop, 3)
    mass = cv2.filter2D(mass, -1, disc(9), borderType=cv2.BORDER_CONSTANT)
    mass = cv2.GaussianBlur(mass, (0, 0), 2.5)
    mass /= max(float(mass.max()), 1e-6)
    shade = smoothstep(0.12, 0.85, env * (0.55 + 0.75 * mass))
    shade *= 0.72 + 0.28 * mass

    # sun images: every pinhole gap in the canopy throws an ellipse of light.
    # High gaps throw big, faint, very soft ones; low gaps small, bright, crisper.
    # They gather where the canopy thins, toward the edge of the pool.
    log_dark = np.zeros((H, W), np.float32)
    buckets = {}
    placed, tries = 0, 0
    def sun_image(x, y, r, bright, bite):
        key = int(min(6, r // 6))
        if key not in buckets:
            buckets[key] = np.zeros((H, W), np.float32)
        spot = np.zeros((H, W), np.float32) if bite else None
        tgt = spot if bite else buckets[key]
        ang = SUN_ANGLE + rng.normal(0, 5)
        st = SUN_STRETCH * rng.uniform(0.92, 1.08)
        cv2.ellipse(tgt, ((float(x), float(y)), (2 * r * st, 2 * r), ang), float(bright), -1, cv2.LINE_AA)
        if bite:
            # a near leaf bites into the gap: the spot becomes a crescent or a clipped lens
            ba = rng.uniform(0, 6.283)
            d = r * rng.uniform(0.75, 1.3)
            cv2.ellipse(spot, ((float(x + math.cos(ba) * d), float(y + math.sin(ba) * d)), (2.6 * r, 1.0 * r), math.degrees(ba) + 90), 0.0, -1, cv2.LINE_AA)
            buckets[key] = np.maximum(buckets[key], spot)

    # gaps come in lanes between sprays: place clusters, then a few sun images in each
    while placed < SPOTS and tries < SPOTS * 80:
        tries += 1
        x, y = rng.uniform(0, W), rng.uniform(0, H)
        sv = shade[int(y), int(x)]
        if sv < 0.05 or rng.random() > 0.12 + 1.8 * sv * (1 - sv):
            continue
        big = rng.random() < 0.2
        lane = rng.uniform(0, 6.283)
        for _ in range(rng.integers(1, 6)):
            r = rng.uniform(18, 36) if big else math.exp(rng.normal(math.log(11), 0.38))
            t = rng.normal(0, 1.6) * r
            px, py = x + math.cos(lane) * t + rng.normal(0, 0.4) * r, y + math.sin(lane) * t + rng.normal(0, 0.4) * r
            if not (0 <= px < W and 0 <= py < H) or shade[int(py), int(px)] < 0.03:
                continue
            bright = rng.uniform(0.22, 0.5) if big else rng.uniform(0.4, 0.9)
            sun_image(px, py, r, bright, rng.random() < 0.3)
            placed += 1
    for key, img in buckets.items():
        r = key * 6 + 3
        img = cv2.GaussianBlur(img, (0, 0), max(1.2, 0.13 * r))
        log_dark += np.log(1 - 0.97 * np.clip(img, 0, 1))
    light = 1 - np.exp(log_dark)
    far = shade * (1 - light)
    far = cv2.GaussianBlur(far, (0, 0), 1.0)
    print(f"  seed {seed}: {placed} sun images")

    # low sprays: very few, close to the wall; soft enough to read as shade, not as a drawing
    low_env = envelope(rng, cx + rng.uniform(-160, 160), cy + rng.uniform(-160, 160), W * 0.3, H * 0.27, rng.uniform(-1, 0), 0.5)
    low = canopy_layer(rng, low_env, LOW_N, 1.2, 1.4, droop, 0)
    near = cv2.filter2D(low, -1, disc(NEAR_R), borderType=cv2.BORDER_CONSTANT)
    near = cv2.GaussianBlur(near, (0, 0), 1.8) * low_env * smoothstep(0.25, 0.85, env) * 0.5
    return far, near


MASS_N, LOW_N, SPOTS = 80, 6, 290
NEAR_R = 5


# ---------------------------------------------------------------- contour
def contour(seed):
    rng = np.random.default_rng(seed)
    S = 2  # draw at 2x, then reduce, for clean anti-aliased hairlines
    w, h = W * S, H * S
    base = value_noise(rng, w, h, 2, 5, 0.5)
    # amba country: flat-topped tablelands broken by steep escarpments
    n = 5.0
    k = base * n
    fr = k - np.floor(k)
    hgt = (np.floor(k) + smoothstep(0.25, 0.75, fr) * 0.85 + fr * 0.15) / n
    # a gorge winding through it, like the Abay cutting the plateau
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    ph = rng.uniform(0, 6.28)
    cxl = w * (0.5 + 0.2 * np.sin(yy / h * 6.5 + ph) + 0.08 * np.sin(yy / h * 15 + ph * 2) + 0.15 * (yy / h - 0.5))
    dist = np.abs(xx - cxl)
    hgt = hgt - 0.16 * np.exp(-((dist / (w * 0.07)) ** 2))
    hgt = cv2.GaussianBlur(hgt.astype(np.float32), (0, 0), 3.5 * S)

    ink = np.zeros((h, w), np.float32)
    lo, hi = float(np.percentile(hgt, 2)), float(np.percentile(hgt, 99.5))
    levels = np.linspace(lo, hi, 32)[1:-1]
    for i, lv in enumerate(levels):
        m = (hgt > lv).astype(np.uint8)
        cs, _ = cv2.findContours(m, cv2.RETR_LIST, cv2.CHAIN_APPROX_NONE)
        index = i % 5 == 4
        for c in cs:
            if len(c) < 40:
                continue
            p = c[:, 0, :].astype(np.float32)
            # smooth the pixel staircase into a drawn line
            k_ = 9
            pad = np.concatenate([p[-k_:], p, p[:k_]])
            ker = np.ones(2 * k_ + 1, np.float32) / (2 * k_ + 1)
            sm = np.stack([np.convolve(pad[:, 0], ker, "valid"), np.convolve(pad[:, 1], ker, "valid")], 1)
            cv2.polylines(ink, [np.round(sm * 8).astype(np.int32)], True, 1.0 if index else 0.62,
                          (3 if index else 2), cv2.LINE_AA, 3)
    ink = cv2.resize(ink, (W, H), interpolation=cv2.INTER_AREA)
    ink = np.clip(ink * 1.6, 0, 1)
    # pen pressure: the line comes and goes like a survey copied by hand
    press = 0.35 + 0.65 * smoothstep(0.2, 0.75, value_noise(rng, W, H, 5, 3))
    env = envelope(rng, W * rng.uniform(0.45, 0.55), H * 0.5, W * 0.56, H * 0.5, rng.uniform(-0.6, 0.6), 0.45)
    return ink * press * env


def save(name, a):
    a8 = np.clip(a * 255 + 0.5, 0, 255).astype(np.uint8)
    cv2.imwrite(os.path.join(OUT, name + ".png"), a8)
    print(name, f"max={a.max():.2f} mean={a.mean():.3f}")


if __name__ == "__main__":
    which = sys.argv[1:] or ["canopy", "contour"]
    if "canopy" in which:
        for tag, seed in (("a", 11), ("b", 29), ("c", 47)):
            far, near = canopy(seed)
            save(f"atmos-canopy-{tag}-far", far)
            save(f"atmos-canopy-{tag}-near", near)
    if "contour" in which:
        for tag, seed in (("a", 5), ("b", 17)):
            save(f"atmos-contour-{tag}", contour(seed))
