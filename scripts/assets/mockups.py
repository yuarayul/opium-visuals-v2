"""Builds the mockup images in public/mockups/ from the artwork in public/.

Run from the repo root:  python3 scripts/assets/mockups.py
Needs Pillow and numpy. Everything is drawn in code, so no stock photos are used.
"""
import math
import random
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parents[2]
PUB = ROOT / "public"
OUT = PUB / "mockups"
PINK = (255, 0, 127)
BLACK = (10, 10, 10)
random.seed(7)
np.random.seed(7)


def art(name, box=None):
    im = Image.open(PUB / name).convert("RGB")
    return im.crop(box) if box else im


# Crops of single pieces from the presentation boards (pixel boxes on the 2160x2700 boards).
NURU = "eventidentity2.webp"
NURU_MAIN = (772, 50, 1389, 822)
NURU_ARTISTS = [(1493, 50, 2110, 822), (50, 914, 667, 1686), (772, 914, 1389, 1686), (1493, 914, 2110, 1686),
                (50, 1786, 667, 2557), (771, 1786, 1387, 2557), (1493, 1786, 2110, 2557)]
FUSION = "eventidentity1.webp"
FUSION_MAIN = (196, 175, 1044, 1305)
FUSION_SPICE = (1100, 175, 1947, 1305)
FUSION_DATE = (198, 1395, 1044, 2524)
KAAS = "brandidentity1.webp"
KAAS_II = (1096, 1474, 1965, 2560)
KAAS_GUTA = (195, 883, 645, 1446)
CHRCH = "albumdirection1.webp"
CHRCH_COVER = (50, 143, 921, 1014)


def noise(w, h, scale, amp):
    small = np.random.rand(max(2, h // scale), max(2, w // scale)) * 255
    im = Image.fromarray(small.astype("uint8")).resize((w, h), Image.BICUBIC)
    return (np.asarray(im).astype(float) - 128) * amp


def wall(w, h, base=(148, 146, 142)):
    n = noise(w, h, 160, 0.10) + noise(w, h, 40, 0.10) + noise(w, h, 6, 0.10) + (np.random.rand(h, w) - 0.5) * 22
    arr = np.clip(np.array(base, float)[None, None, :] + n[..., None], 0, 255)
    # soft vignette
    yy, xx = np.mgrid[0:h, 0:w]
    d = np.sqrt(((xx - w / 2) / (w / 2)) ** 2 + ((yy - h / 2) / (h / 2)) ** 2)
    arr *= (1 - 0.28 * np.clip(d - 0.35, 0, 1))[..., None]
    return Image.fromarray(arr.astype("uint8"))


def paper(img, strength=0.10):
    """Adds paper grain and a couple of creases so a flat file reads as a printed poster."""
    w, h = img.size
    g = noise(w, h, 3, 0.25) + noise(w, h, 60, 0.15)
    arr = np.asarray(img).astype(float) + g[..., None] * strength * 4
    im = Image.fromarray(np.clip(arr, 0, 255).astype("uint8"))
    crease = Image.new("L", (w, h), 0)
    d = ImageDraw.Draw(crease)
    for _ in range(2):
        y = random.randint(int(h * 0.25), int(h * 0.75))
        d.line([(0, y), (w, y + random.randint(-12, 12))], fill=60, width=2)
    crease = crease.filter(ImageFilter.GaussianBlur(2))
    white = Image.new("RGB", (w, h), (255, 255, 255))
    return Image.composite(white, im, crease.point(lambda v: v // 3))


def paste(bg, img, x, y, w, angle=0.0, tape=True, shadow=18):
    h = round(img.height * w / img.width)
    p = paper(img.resize((w, h), Image.LANCZOS)).convert("RGBA")
    if tape:
        d = ImageDraw.Draw(p, "RGBA")
        for cx, cy in [(0, 0), (w, 0), (0, h), (w, h)]:
            tw, th = w * 0.14, w * 0.05
            box = [cx - tw / 2, cy - th / 2, cx + tw / 2, cy + th / 2]
            d.rectangle(box, fill=(236, 230, 214, 170))
    p = p.rotate(angle, resample=Image.BICUBIC, expand=True)
    if shadow:
        a = p.split()[3]
        sh = Image.new("RGBA", p.size, (0, 0, 0, 0))
        sh.putalpha(a.point(lambda v: int(v * 0.55)))
        sh = sh.filter(ImageFilter.GaussianBlur(shadow))
        bg.paste(sh, (x + shadow // 2, y + shadow), sh)
    bg.paste(p, (x, y), p)
    return bg


def round_mask(size, r):
    m = Image.new("L", size, 0)
    ImageDraw.Draw(m).rounded_rectangle([0, 0, size[0] - 1, size[1] - 1], r, fill=255)
    return m


def phone(screen_img, sw=720):
    sh = round(sw * 19.5 / 9)
    bez = round(sw * 0.045)
    W, H = sw + bez * 2, sh + bez * 2
    body = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(body).rounded_rectangle([0, 0, W - 1, H - 1], round(W * 0.13), fill=(18, 18, 18, 255))
    screen = Image.new("RGB", (sw, sh), BLACK)
    fit = ImageOps.contain(screen_img, (sw, sh), Image.LANCZOS)
    screen.paste(fit, ((sw - fit.width) // 2, (sh - fit.height) // 2))
    body.paste(screen, (bez, bez), round_mask((sw, sh), round(sw * 0.11)))
    d = ImageDraw.Draw(body)
    d.rounded_rectangle([W / 2 - sw * 0.14, bez + sw * 0.03, W / 2 + sw * 0.14, bez + sw * 0.095], sw, fill=(0, 0, 0))
    # subtle glass highlight
    hl = Image.new("L", (W, H), 0)
    ImageDraw.Draw(hl).polygon([(0, 0), (W * 0.55, 0), (0, H * 0.4)], fill=22)
    body.paste(Image.new("RGBA", (W, H), (255, 255, 255, 255)), (0, 0), Image.composite(hl, Image.new("L", (W, H), 0), body.split()[3]))
    return body


def drop(bg, obj, x, y, blur=40, off=(30, 40), alpha=0.45):
    a = obj.split()[3]
    sh = Image.new("RGBA", obj.size, (0, 0, 0, 0))
    sh.putalpha(a.point(lambda v: int(v * alpha)))
    sh = sh.filter(ImageFilter.GaussianBlur(blur))
    bg.paste(sh, (x + off[0], y + off[1]), sh)
    bg.paste(obj, (x, y), obj)


def flat_bg(w, h, color):
    n = noise(w, h, 200, 0.06) + (np.random.rand(h, w) - 0.5) * 6
    arr = np.clip(np.array(color, float)[None, None, :] + n[..., None], 0, 255)
    return Image.fromarray(arr.astype("uint8"))


def phone_scene(img, color=PINK, angle=-8):
    bg = flat_bg(1600, 2000, color).convert("RGBA")
    ph = phone(img).rotate(angle, resample=Image.BICUBIC, expand=True)
    ph.thumbnail((1250, 1800), Image.LANCZOS)
    drop(bg, ph, (1600 - ph.width) // 2, (2000 - ph.height) // 2 - 20)
    return bg.convert("RGB")


def vinyl(disc_size, label_img=None):
    s = disc_size
    disc = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(disc)
    d.ellipse([0, 0, s - 1, s - 1], fill=(14, 14, 14, 255))
    for r in range(int(s * 0.17), int(s * 0.49), 5):
        c = 22 + (r % 3) * 6
        d.ellipse([s / 2 - r, s / 2 - r, s / 2 + r, s / 2 + r], outline=(c, c, c, 255), width=1)
    lr = int(s * 0.17)
    if label_img is not None:
        lab = ImageOps.fit(label_img, (lr * 2, lr * 2), Image.LANCZOS)
        m = Image.new("L", (lr * 2, lr * 2), 0)
        ImageDraw.Draw(m).ellipse([0, 0, lr * 2 - 1, lr * 2 - 1], fill=255)
        disc.paste(lab, (s // 2 - lr, s // 2 - lr), m)
    d.ellipse([s / 2 - 8, s / 2 - 8, s / 2 + 8, s / 2 + 8], fill=(230, 226, 218, 255))
    sheen = Image.new("L", (s, s), 0)
    ImageDraw.Draw(sheen).pieslice([0, 0, s - 1, s - 1], 200, 250, fill=30)
    disc.paste(Image.new("RGBA", (s, s), (255, 255, 255, 255)), (0, 0), Image.composite(sheen, Image.new("L", (s, s), 0), disc.split()[3]))
    return disc


def save(im, name):
    OUT.mkdir(parents=True, exist_ok=True)
    im.save(OUT / name, "WEBP", quality=82, method=6)
    print("wrote", OUT / name, im.size)


def main():
    # Kaaskazini: two headline posters on a wall, and an artist poster on a phone.
    bg = wall(2000, 1400).convert("RGBA")
    paste(bg, art("ov2.webp"), 260, 230, 680, angle=1.2)
    paste(bg, art(KAAS, KAAS_II), 1080, 250, 680, angle=-1.0)
    save(bg.convert("RGB"), "kaaskazini-wall.webp")
    save(phone_scene(art(KAAS, KAAS_GUTA), color=(232, 228, 220), angle=7), "kaaskazini-phone.webp")

    # Nuru: the full line-up wheat-pasted in two rows, and the main poster on a phone.
    bg = wall(2000, 1400, base=(120, 116, 112)).convert("RGBA")
    pieces = [NURU_MAIN] + NURU_ARTISTS
    w = 430
    for i, box in enumerate(pieces):
        col, row = i % 4, i // 4
        paste(bg, art(NURU, box), 120 + col * 450 + random.randint(-6, 6), 90 + row * 610 + random.randint(-6, 6), w,
              angle=random.uniform(-1.2, 1.2), tape=False, shadow=8)
    save(bg.convert("RGB"), "nuru-wheatpaste.webp")
    save(phone_scene(art(NURU, NURU_MAIN), color=PINK, angle=-8), "nuru-phone.webp")

    # Fusion Dance: a run of posters along a wall.
    bg = wall(2000, 1000, base=(156, 152, 146)).convert("RGBA")
    run = [FUSION_MAIN, FUSION_SPICE, FUSION_DATE, FUSION_MAIN]
    for i, box in enumerate(run):
        paste(bg, art(FUSION, box), 90 + i * 460, 150 + random.randint(-10, 10), 440,
              angle=random.uniform(-1.5, 1.5), tape=False, shadow=8)
    save(bg.convert("RGB"), "fusion-dance-wall.webp")

    # Chrch: the record sleeve with the vinyl sliding out.
    bg = flat_bg(1800, 1400, (232, 228, 220)).convert("RGBA")
    sleeve = paper(art(CHRCH, CHRCH_COVER).resize((960, 960), Image.LANCZOS), 0.05).convert("RGBA")
    disc = vinyl(920, label_img=art(CHRCH, (1540, 470, 1780, 710)))
    drop(bg, disc, 640, 240, blur=30, off=(18, 24), alpha=0.35)
    drop(bg, sleeve, 220, 220, blur=40, off=(26, 34), alpha=0.45)
    save(bg.convert("RGB"), "chrch-sleeve.webp")


if __name__ == "__main__":
    main()
