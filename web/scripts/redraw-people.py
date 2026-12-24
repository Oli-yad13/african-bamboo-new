"""Replace the solid blob figures in the value-chain sketches with drawn people.

python -I people.py <src dir> <out dir>
"""
import cv2, numpy as np, sys, os, math

SRC, OUT = sys.argv[1], sys.argv[2]
SS = 4  # supersample factor for drawing

INK = (46, 37, 35)       # BGR of navy-black ink (#23252e)
SKIN = (104, 139, 181)   # warm brown wash (#b58b68)
SKIN_D = (78, 108, 146)
COL = {
    'white': (226, 238, 244),
    'green': (142, 185, 169),
    'olive': (120, 160, 150),
    'ochre': (138, 192, 217),
    'brown': (128, 168, 200),
    'clay': (110, 130, 186),
    'blue': (194, 180, 167),
    'grey': (180, 178, 172),
    'navy': (110, 80, 62),
}


def chaikin(pts, it):
    for _ in range(it):
        q = []
        for i in range(len(pts)):
            a, b = pts[i], pts[(i + 1) % len(pts)]
            q.append((a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25))
            q.append((a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75))
        pts = q
    return pts


def P(p):
    return (int(round(p[0] * SS)), int(round(p[1] * SS)))


def poly(img, pts, fill, ink=INK, lw=1.5, closed=True):
    arr = np.array([P(p) for p in pts], np.int32)
    if fill is not None:
        cv2.fillPoly(img, [arr], fill + (255,), cv2.LINE_AA)
    cv2.polylines(img, [arr], closed, ink + (255,), max(1, int(lw * SS)), cv2.LINE_AA)


def limb(img, pts, w, fill, lw=1.5):
    """A limb as a filled, ink-outlined tube with round ends."""
    pts = [P(p) for p in pts]
    W = int(w * SS); L = int(lw * SS)
    for a, b in zip(pts, pts[1:]):
        cv2.line(img, a, b, INK + (255,), W + 2 * L, cv2.LINE_AA)
    for p in pts:
        cv2.circle(img, p, (W + 2 * L) // 2, INK + (255,), -1, cv2.LINE_AA)
    for a, b in zip(pts, pts[1:]):
        cv2.line(img, a, b, fill + (255,), W, cv2.LINE_AA)
    for p in pts:
        cv2.circle(img, p, W // 2, fill + (255,), -1, cv2.LINE_AA)


def disc(img, c, r, fill, lw=1.5):
    cv2.circle(img, P(c), int(r * SS), fill + (255,), -1, cv2.LINE_AA)
    cv2.circle(img, P(c), int(r * SS), INK + (255,), max(1, int(lw * SS)), cv2.LINE_AA)


def dot(img, c, r):
    cv2.circle(img, P(c), max(1, int(r * SS)), INK + (255,), -1, cv2.LINE_AA)


def add(a, b, k=1.0):
    return (a[0] + b[0] * k, a[1] + b[1] * k)


def sub(a, b):
    return (a[0] - b[0], a[1] - b[1])


def norm(v):
    l = math.hypot(*v) or 1
    return (v[0] / l, v[1] / l)


def person(img, j, H, face, wear):
    """j: joints; H: figure height in px; face: +1 right, -1 left."""
    lw = max(1.0, H / 75)
    r = j.get('r', H * 0.085)
    limb_w = H * 0.06
    shirt = COL[wear.get('shirt', 'blue')]
    trousers = COL[wear.get('trousers', 'brown')]
    sh, hip = j['sh'], j['hip']

    # back arm and back leg first
    limb(img, [sh, j['elbB'], j['handB']], limb_w * 0.72, shirt, lw)
    disc(img, j['handB'], limb_w * 0.55, SKIN, lw * 0.8)
    limb(img, [hip, j['kneeB'], j['footB']], limb_w * 1.05, trousers, lw)
    foot(img, j['footB'], face, limb_w, lw)

    # torso
    d = norm(sub(hip, sh)); n = (-d[1], d[0])
    ws, wh = H * 0.19, H * 0.14
    top = add(sh, d, -H * 0.01)
    torso = [add(top, n, ws / 2), add(top, n, -ws / 2), add(hip, n, -wh / 2), add(hip, n, wh / 2)]
    poly(img, chaikin(torso, 2), shirt, lw=lw)
    # belt / waist line
    poly(img, [add(add(hip, d, -H * 0.03), n, wh / 2), add(add(hip, d, -H * 0.03), n, -wh / 2)], None, lw=lw * 0.7, closed=False)

    # front leg
    limb(img, [hip, j['kneeF'], j['footF']], limb_w * 1.05, trousers, lw)
    foot(img, j['footF'], face, limb_w, lw)

    # neck + head
    limb(img, [j['neck'], add(j['neck'], d, H * 0.03)], limb_w * 0.7, SKIN, lw * 0.8)
    hc = j['head']
    disc(img, hc, r, SKIN, lw)
    hw = wear.get('head')
    if hw == 'wrap':
        c = COL[wear.get('wrapc', 'ochre')]
        pts = []
        for a in range(200, 341, 10):
            t = math.radians(a)
            pts.append((hc[0] + math.cos(t) * r * 1.08, hc[1] + math.sin(t) * r * 1.08 - r * 0.05))
        pts.append((hc[0] + r * 1.05, hc[1] - r * 0.15))
        pts.append((hc[0] - r * 1.05, hc[1] - r * 0.15))
        poly(img, pts, c, lw=lw * 0.9)
        # knot at the back
        disc(img, (hc[0] - face * r * 1.05, hc[1] - r * 0.55), r * 0.32, c, lw * 0.8)
    elif hw == 'cap':
        c = COL[wear.get('capc', 'olive')]
        pts = []
        for a in range(190, 351, 10):
            t = math.radians(a)
            pts.append((hc[0] + math.cos(t) * r * 1.02, hc[1] + math.sin(t) * r * 1.02))
        poly(img, pts, c, lw=lw * 0.9)
        poly(img, [(hc[0], hc[1] - r * 0.2), (hc[0] + face * r * 1.7, hc[1] - r * 0.15)], None, lw=lw * 1.1, closed=False)
    elif hw == 'hair':
        # short hair drawn as a hatched cap, never a solid mass
        for a in range(195, 346, 18):
            t = math.radians(a)
            p1 = (hc[0] + math.cos(t) * r * 0.55, hc[1] + math.sin(t) * r * 0.55)
            p2 = (hc[0] + math.cos(t) * r * 1.0, hc[1] + math.sin(t) * r * 1.0)
            poly(img, [p1, p2], None, lw=lw * 0.8, closed=False)
    # eyes
    ex = hc[0] + face * r * 0.32
    dot(img, (ex - r * 0.2, hc[1] + r * 0.12), max(0.7, r * 0.11))
    dot(img, (ex + r * 0.28, hc[1] + r * 0.12), max(0.7, r * 0.11))

    # netela shawl over shoulders (and head when asked)
    if wear.get('shawl'):
        over = wear.get('shawl') == 'head'
        s_top = (hc[0] - face * r * 0.2, hc[1] - r * 1.05) if over else add(sh, d, -H * 0.02)
        a = add(add(sh, n, ws * 0.62), d, H * 0.02)
        b = add(add(sh, n, -ws * 0.62), d, H * 0.02)
        lowA = add(add(sh, n, ws * 0.55), d, H * 0.2)
        lowB = add(add(sh, n, -ws * 0.5), d, H * 0.24)
        if over:
            back = (hc[0] - face * r * 1.25, hc[1] + r * 0.2)
            front = (hc[0] + face * r * 0.55, hc[1] + r * 1.1)
            shp = [s_top, back, a if face < 0 else b, lowA if face < 0 else lowB,
                   lowB if face < 0 else lowA, b if face < 0 else a, front]
        else:
            shp = [a, lowA, lowB, b]
        poly(img, chaikin(shp, 2) if not over else shp, COL['white'], lw=lw * 0.9)
        # tibeb border: a thin coloured band near the hem
        hem = [add(lowA, d, -H * 0.025), add(lowB, d, -H * 0.025)]
        cv2.line(img, P(hem[0]), P(hem[1]), COL['green'] + (255,), max(1, int(lw * 1.2 * SS)), cv2.LINE_AA)
        # fringe
        for t in np.linspace(0.1, 0.9, 5):
            p = (lowA[0] + (lowB[0] - lowA[0]) * t, lowA[1] + (lowB[1] - lowA[1]) * t)
            poly(img, [p, add(p, d, H * 0.03)], None, lw=lw * 0.6, closed=False)
        if over:
            disc(img, hc, 0.01, SKIN, 0.01)
            # re-draw face opening so the eyes stay visible
            fc = (hc[0] + face * r * 0.18, hc[1] + r * 0.12)
            cv2.ellipse(img, P(fc), (int(r * 0.78 * SS), int(r * 0.8 * SS)), 0, 0, 360, SKIN + (255,), -1, cv2.LINE_AA)
            cv2.ellipse(img, P(fc), (int(r * 0.78 * SS), int(r * 0.8 * SS)), 0, 0, 360, INK + (255,), max(1, int(lw * 0.8 * SS)), cv2.LINE_AA)
            ex = fc[0] + face * r * 0.15
            dot(img, (ex - r * 0.2, fc[1] - r * 0.02), max(0.7, r * 0.11))
            dot(img, (ex + r * 0.26, fc[1] - r * 0.02), max(0.7, r * 0.11))

    # front arm last
    limb(img, [add(sh, d, H * 0.03), j['elbF'], j['handF']], limb_w * 0.72, shirt, lw)
    disc(img, j['handF'], limb_w * 0.55, SKIN, lw * 0.8)


def foot(img, p, face, w, lw):
    c = (p[0] + face * w * 0.6, p[1] + w * 0.15)
    cv2.ellipse(img, P(c), (int(w * 1.05 * SS), int(w * 0.5 * SS)), 0, 0, 360, COL['brown'] + (255,), -1, cv2.LINE_AA)
    cv2.ellipse(img, P(c), (int(w * 1.05 * SS), int(w * 0.5 * SS)), 0, 0, 360, INK + (255,), max(1, int(lw * SS)), cv2.LINE_AA)


def blob_mask(img, box):
    x, y, w, h = box
    g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    dark = ((g < 70) & (hsv[..., 1] < 110)).astype(np.uint8) * 255
    roi = np.zeros_like(dark); roi[y:y + h, x:x + w] = dark[y:y + h, x:x + w]
    body = cv2.morphologyEx(roi, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7)))
    limbs = cv2.morphologyEx(roi, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3)))
    n, lab = cv2.connectedComponents(limbs)
    keep = np.zeros_like(limbs)
    for i in range(1, n):
        comp = lab == i
        # any solid dark piece in the box: limbs cut off by a held object count too
        if (body[comp] > 0).any() or comp.sum() > 25:
            keep[comp] = 255
    darker = np.zeros_like(dark); darker[y:y + h, x:x + w] = ((g < 95) & (hsv[..., 1] < 130))[y:y + h, x:x + w].astype(np.uint8) * 255
    k3 = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))
    for _ in range(6):
        keep = cv2.dilate(keep, k3) & darker | keep
    return cv2.dilate(keep, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)))


def process(name, figs):
    img = cv2.imread(os.path.join(SRC, name))
    orig = img.copy()
    mask = np.zeros(img.shape[:2], np.uint8)
    for f in figs:
        mask |= blob_mask(img, f['box'])
    clean = cv2.inpaint(img, mask, 5, cv2.INPAINT_TELEA)
    Hh, Ww = img.shape[:2]
    layer = np.zeros((Hh * SS, Ww * SS, 4), np.uint8)
    for f in figs:
        person(layer, f['j'], f['H'], f['face'], f['wear'])
    small = cv2.resize(layer, (Ww, Hh), interpolation=cv2.INTER_AREA).astype(np.float32)
    a = small[..., 3:4] / 255.0
    out = clean.astype(np.float32) * (1 - a) + small[..., :3] * a
    out = out.astype(np.uint8)
    # objects that sit in front of the person go back on top
    paper = np.median(orig[0:40, 0:200].reshape(-1, 3), axis=0)
    for f in figs:
        for fp in f.get('front', []):
            m = np.zeros(img.shape[:2], np.uint8)
            cv2.fillPoly(m, [np.array(fp, np.int32)], 255)
            diff = np.abs(orig.astype(np.int16) - paper.astype(np.int16)).sum(axis=2)
            sel = (m > 0) & (mask == 0) & (diff > 40)
            out[sel] = orig[sel]
    cv2.imwrite(os.path.join(OUT, name), out, [cv2.IMWRITE_JPEG_QUALITY, 94])
    cv2.imwrite(os.path.join(OUT, name[:-4] + '-mask.png'), mask)


FIGS = {
    '01-agroforestry-loop.jpg': [dict(
        box=(585, 290, 100, 105), H=92, face=1,
        wear=dict(shirt='green', trousers='brown', shawl='head'),
        j=dict(head=(641, 309), r=8.5, neck=(639, 319), sh=(637, 324), hip=(626, 352),
               kneeB=(612, 380), footB=(594, 384), kneeF=(648, 364), footF=(642, 385),
               elbB=(650, 343), handB=(662, 351), elbF=(653, 333), handF=(666, 336)))],
    '02-biochar-cycle.jpg': [dict(
        box=(270, 335, 200, 245), H=215, face=1,
        wear=dict(shirt='blue', trousers='brown', head='cap', capc='olive'),
        j=dict(head=(347, 366), r=15, neck=(342, 383), sh=(338, 392), hip=(327, 472),
               kneeB=(305, 520), footB=(287, 561), kneeF=(360, 518), footF=(373, 559),
               elbB=(383, 418), handB=(426, 412), elbF=(380, 398), handF=(421, 401)))],
    '03-scrimber-press.jpg': [dict(
        box=(715, 360, 95, 140), H=120, face=-1,
        wear=dict(shirt='ochre', trousers='navy', head='cap', capc='clay'),
        j=dict(head=(776, 385), r=10, neck=(774, 396), sh=(772, 403), hip=(775, 455),
               kneeB=(791, 473), footB=(795, 492), kneeF=(768, 474), footF=(767, 492),
               elbB=(747, 426), handB=(726, 421), elbF=(749, 405), handF=(731, 392)))],
    '04-afromontane-exchange.jpg': [
        dict(box=(530, 270, 75, 135), H=115, face=1,
             wear=dict(shirt='blue', trousers='grey', head='hair'),
             j=dict(head=(553, 300), r=9.5, neck=(553, 311), sh=(555, 318), hip=(556, 357),
                    kneeB=(548, 378), footB=(543, 396), kneeF=(568, 378), footF=(573, 396),
                    elbB=(571, 301), handB=(582, 287), elbF=(584, 300), handF=(596, 283))),
        dict(box=(740, 262, 90, 138), H=115, face=-1,
             wear=dict(shirt='green', trousers='brown', shawl='head'),
             j=dict(head=(802, 293), r=9.5, neck=(802, 304), sh=(802, 311), hip=(803, 349),
                    kneeB=(812, 369), footB=(818, 388), kneeF=(793, 370), footF=(788, 389),
                    elbB=(788, 292), handB=(768, 273), elbF=(781, 299), handF=(753, 281))),
    ],
    '05-bamboo-pavilion.jpg': [dict(
        box=(735, 360, 85, 120), H=100, face=-1,
        wear=dict(shirt='clay', trousers='navy', head='wrap', wrapc='green'),
        j=dict(head=(797, 388), r=8.5, neck=(797, 398), sh=(797, 404), hip=(798, 444),
               kneeB=(803, 456), footB=(803, 468), kneeF=(791, 456), footF=(789, 468),
               elbB=(783, 384), handB=(774, 371), elbF=(770, 397), handF=(750, 387)))],
    '06-cooperative-aggregation.jpg': [
        dict(box=(615, 210, 50, 90), H=78, face=1,
             wear=dict(shirt='green', trousers='brown', head='wrap', wrapc='ochre'),
             j=dict(head=(640, 230), r=6.5, neck=(640, 237), sh=(640, 242), hip=(639, 270),
                    kneeB=(632, 283), footB=(624, 295), kneeF=(647, 283), footF=(652, 296),
                    elbB=(633, 256), handB=(630, 262), elbF=(650, 256), handF=(658, 261)),
             front=[[(596, 240), (678, 240), (678, 278), (596, 278)]]),
        dict(box=(478, 305, 50, 90), H=78, face=1,
             wear=dict(shirt='blue', trousers='grey', head='cap', capc='olive'),
             j=dict(head=(501, 324), r=6.5, neck=(501, 331), sh=(501, 336), hip=(501, 364),
                    kneeB=(494, 377), footB=(487, 391), kneeF=(510, 377), footF=(517, 391),
                    elbB=(493, 350), handB=(490, 356), elbF=(511, 350), handF=(518, 355)),
             front=[[(463, 330), (547, 330), (547, 372), (463, 372)]]),
        dict(box=(605, 470, 50, 90), H=78, face=1,
             wear=dict(shirt='ochre', trousers='navy', shawl='shoulders', head='wrap', wrapc='green'),
             j=dict(head=(630, 493), r=6.5, neck=(630, 500), sh=(630, 505), hip=(630, 532),
                    kneeB=(622, 545), footB=(614, 556), kneeF=(638, 545), footF=(643, 554),
                    elbB=(622, 498), handB=(619, 487), elbF=(640, 497), handF=(643, 486)),
             front=[[(585, 470), (678, 470), (678, 492), (585, 492)]]),
        dict(box=(870, 320, 80, 115), H=95, face=-1,
             wear=dict(shirt='clay', trousers='brown', head='hair'),
             j=dict(head=(912, 346), r=8.5, neck=(916, 356), sh=(918, 362), hip=(932, 403),
                    kneeB=(934, 418), footB=(941, 430), kneeF=(926, 416), footF=(923, 428),
                    elbB=(905, 385), handB=(893, 393), elbF=(900, 381), handF=(882, 396))),
    ],
}

for name, figs in FIGS.items():
    process(name, figs)
    print('done', name)
