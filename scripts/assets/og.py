"""Builds the link-preview images in public/og/ (1200x630, shown when a link is shared).

Run from the repo root:  python3 scripts/assets/og.py
Needs Pillow and the Inter font (Inter-Black.otf). Set INTER_DIR if it lives elsewhere.
"""
import os
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[2]
PUB = ROOT / "public"
OUT = PUB / "og"
FONT_DIR = Path(os.environ.get("INTER_DIR", "/usr/share/fonts/opentype/inter"))
PINK, BLACK, WHITE = (255, 0, 127), (10, 10, 10), (253, 250, 241)
W, H, M = 1200, 630, 56


def font(size, weight="Black"):
    return ImageFont.truetype(str(FONT_DIR / f"Inter-{weight}.otf"), size)


def wrap(draw, text, fnt, width):
    lines, line = [], ""
    for word in text.split():
        test = f"{line} {word}".strip()
        if draw.textlength(test, font=fnt) <= width or not line:
            line = test
        else:
            lines.append(line)
            line = word
    lines.append(line)
    return lines


def fit_title(draw, text, width, max_h, start=120, min_size=48):
    size = start
    while size > min_size:
        f = font(size)
        lines = wrap(draw, text, f, width)
        if len(lines) * size * 0.92 <= max_h and all(draw.textlength(l, font=f) <= width for l in lines):
            return f, lines, size
        size -= 4
    f = font(min_size)
    return f, wrap(draw, text, f, width), min_size


def framed(img, box_h):
    im = ImageOps.contain(img.convert("RGB"), (2000, box_h - 8), Image.LANCZOS)
    out = Image.new("RGB", (im.width + 8, im.height + 8), BLACK)
    out.paste(im, (4, 4))
    return out


def card(slug, label, title, image, footer="OPIUM VISUALS®"):
    im = Image.new("RGB", (W, H), PINK)
    d = ImageDraw.Draw(im)
    piece = framed(Image.open(PUB / image), H - 2 * M)
    im.paste(piece, (W - M - piece.width, M))
    left_w = W - piece.width - 3 * M
    d.text((M, M), label, font=font(26), fill=BLACK)
    f, lines, size = fit_title(d, title, left_w, H - 2 * M - 140)
    y = M + 56
    for line in lines:
        d.text((M, y), line, font=f, fill=WHITE)
        y += int(size * 0.92)
    d.text((M, H - M - 30), footer, font=font(28), fill=WHITE)
    OUT.mkdir(parents=True, exist_ok=True)
    im.save(OUT / f"{slug}.jpg", "JPEG", quality=88, optimize=True, progressive=True)
    print("wrote", OUT / f"{slug}.jpg")


def main():
    card("home", "BRAND • EVENT • ALBUM IDENTITY", "IDENTITIES FOR MUSIC, EVENTS & BRANDS", "ov2.webp")
    card("resume", "IDENTITY DESIGNER • OPEN TO REMOTE ROLES", "YUAR AYUL KUROSAKI", "brandidentity1.webp")
    card("kaaskazini", "BRAND IDENTITY • CASE STUDY", "KAASKAZINI", "brandidentity1.webp")
    card("maskani", "BRAND IDENTITY • CASE STUDY", "MASKANI", "work/maskani/showcase-01.webp")
    card("nuru-soul-tie", "EVENT IDENTITY • CASE STUDY", "NURU: SOUL-TIE", "eventidentity2.webp")
    card("siah", "ALBUM IDENTITY • CASE STUDY", "SIAH", "work/siah/cover.webp")
    card("chrch", "ALBUM IDENTITY • CASE STUDY", "CHRCH", "albumdirection1.webp")
    card("fusion-dance", "EVENT IDENTITY • CASE STUDY", "FUSION DANCE", "eventidentity1.webp")


if __name__ == "__main__":
    main()
