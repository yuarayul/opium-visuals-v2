"""Builds public/opiumvisuals-portfolio.pdf, a landscape portfolio for job applications.

Run from the repo root after mockups.py:  python3 scripts/assets/portfolio_pdf.py
Needs Pillow, reportlab and the Inter font. Text comes from the site's data; the case study
brief, approach and outcome are left out until they are filled in on the site (see CASES below);\na case with a "story" gets its own story page, and one with "showcase" a page of four deck pages.
"""
import io
import os
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps
from reportlab.lib.utils import ImageReader
from reportlab.pdfgen import canvas

ROOT = Path(__file__).resolve().parents[2]
PUB = ROOT / "public"
OUT = PUB / "opiumvisuals-portfolio.pdf"
FONT_DIR = Path(os.environ.get("INTER_DIR", "/usr/share/fonts/opentype/inter"))
PINK, BLACK, WHITE = (255, 0, 127), (10, 10, 10), (253, 250, 241)
W, H, M = 1920, 1080, 90
EMAIL, SITE, IG = "yuarfrank@gmail.com", "opium-visuals-v2.vercel.app", "instagram.com/opiumvisuals"
NAME, ROLE = "YUAR AYUL KUROSAKI", "BRAND & VISUAL IDENTITY DESIGNER"


def font(size, weight="Black"):
    return ImageFont.truetype(str(FONT_DIR / f"Inter-{weight}.otf"), size)


def wrap(d, text, f, width):
    lines, line = [], ""
    for word in text.split():
        test = f"{line} {word}".strip()
        if d.textlength(test, font=f) <= width or not line:
            line = test
        else:
            lines.append(line)
            line = word
    lines.append(line)
    return lines


def para(d, xy, text, f, width, fill=WHITE, lh=1.3):
    x, y = xy
    for line in wrap(d, text, f, width):
        d.text((x, y), line, font=f, fill=fill)
        y += int(f.size * lh)
    return y


def page(color=PINK):
    im = Image.new("RGB", (W, H), color)
    return im, ImageDraw.Draw(im)


def place(im, path, box, border=True, crop=None, align="center"):
    x0, y0, x1, y1 = box
    src = Image.open(PUB / path).convert("RGB")
    if crop:
        src = src.crop(crop)
    pad = 4 if border else 0
    fit = ImageOps.contain(src, (x1 - x0 - 2 * pad, y1 - y0 - 2 * pad), Image.LANCZOS)
    fw, fh = fit.width + 2 * pad, fit.height + 2 * pad
    ox, oy = (x0 if align == "left" else x0 + (x1 - x0 - fw) // 2), y0
    if border:
        ImageDraw.Draw(im).rectangle([ox, oy, ox + fw - 1, oy + fh - 1], fill=BLACK)
    im.paste(fit, (ox + pad, oy + pad))
    return ox, oy, ox + fw, oy + fh


def header(d, left, right):
    d.text((M, 50), left, font=font(22), fill=BLACK)
    tw = d.textlength(right, font=font(22))
    d.text((W - M - tw, 50), right, font=font(22), fill=BLACK)
    d.line([(M, 92), (W - M, 92)], fill=BLACK, width=3)


def rule_list(d, x, y, items, width, f=None, gap=18):
    f = f or font(26)
    for item in items:
        d.text((x, y), item, font=f, fill=WHITE)
        y += f.size + gap
        d.line([(x, y - gap // 2), (x + width, y - gap // 2)], fill=BLACK, width=3)
        y += gap // 2
    return y


CASES = [
    dict(slug="kaaskazini", n="01", label="BRAND IDENTITY", name="KAASKAZINI", board="brandidentity1.webp",
         summary="Identity system, poster series and pitch collateral for Kaaskazini, an African electronic music night in Leeds, UK.",
         facts=[("CLIENT", "KAASKAZINI, LEEDS"), ("YEAR", "2026"), ("LOCATION", "LEEDS, UK (REMOTE FROM NAIROBI)"),
                ("MY ROLE", "BRAND IDENTITY AND POSTER DESIGN")],
         deliverables=["HAND-DRAWN LOGOMARK", "CONDENSED WORDMARK AND PALETTE", "POSTERS FOR TWO EDITIONS",
                       "ARTIST LINE-UP POSTERS", "EVENT PROPOSAL DECK"],
         # Brief, approach and outcome come from the client's own showcase deck (same text as the site).
         story=[("THE BRIEF", "Kaaskazini, from the Swahili for \u201cnorth\u201d, is an African electronic music night in Leeds, built to "
                 "make room for more experimental sets and a new wave of DJs: tribal house, ancestral house, afrotech and gqom, "
                 "for rooms of 200+. The ask was a logomark and a poster system, starting with a poster that carried only the "
                 "name and the icon."),
                ("THE APPROACH", "Energised and liberated, like sand leaving your hands into open air: coarse texture for the heavy "
                 "pulse of gqom and afrotech, a smoother release for ancestral and tribal house. I drew three logomark directions "
                 "by hand and chose a symmetrical mark that reads as a carved mask until you spot the faders and speaker cones. "
                 "Ultra-condensed capitals in black, white and signal orange."),
                ("THE OUTCOME", "Edition I landed on a red field with DJ decks worn as a headdress, for Headrow House on "
                 "06/06/2026. Edition II moved from black and white drafts to a grainy red and black final with mirrored carved "
                 "masks, on 19.09.26. The system carries through the artist posters and an event proposal for venue partners.")],
         palette=[("BLACK", "#000000"), ("WHITE", "#FFFFFF"), ("SIGNAL ORANGE", "#FF6400")],
         showcase=["work/kaaskazini/showcase-04.webp", "work/kaaskazini/showcase-06.webp",
                   "work/kaaskazini/showcase-07.webp", "work/kaaskazini/showcase-09.webp"],
         mockups=["mockups/kaaskazini-wall.webp", "mockups/kaaskazini-phone.webp"]),
    dict(slug="maskani", n="02", label="BRAND IDENTITY", name="MASKANI", board="work/maskani/showcase-01.webp",
         summary="Identity, social and event collateral for Maskani, a live-music collective with a studio in Tacoma and pop-up nights in other cities.",
         facts=[("CLIENT", "MASKANI, TACOMA, WA"), ("YEAR", "2026"), ("LOCATION", "TACOMA, WA, USA"),
                ("MY ROLE", "BRAND IDENTITY AND SOCIAL DESIGN")],
         deliverables=["LIQUID CHROME WORDMARK", "M-IN-ARCH ICON AND OUTLINE", "PALETTE, TYPE AND EFFECTS",
                       "INSTAGRAM PROFILE, FEED, STORIES", "TICKETS, PASSES AND STUDIO NEON"],
         # Brief, approach and outcome come from the client's own showcase deck (same text as the site).
         story=[("THE BRIEF", "Maskani is the Swahili word for home. It is a live-music collective with a studio in Tacoma for "
                 "testing new sounds, and pop-up nights that carry that room to other cities. The owner is the resident DJ. "
                 "The identity had to read as a home for people who take music whole."),
                ("THE APPROACH", "A liquid chrome wordmark with a soft glow is the main signature. The icon puts the M inside an "
                 "arched Swahili-coast door, with an outlined version for jade and photography. Night green gives the logo a "
                 "stage: jade does the work, aqua catches highlights, chrome keeps it crisp."),
                ("THE OUTCOME", "The icon becomes the Instagram profile picture and highlights, and every post and story keeps to "
                 "one wordmark, one line, one action. Black tickets carry the glowing wordmark, a crew pass the icon, and the "
                 "Tacoma studio a neon wordmark in a room kept dark so the sound is the focus.")],
         palette=[("JADE", "#3FBF8F"), ("NIGHT GREEN", "#0B3A2B"), ("MIDNIGHT", "#031410"), ("AQUA GLINT", "#68E8D8"),
                  ("CHROME", "#EAF1F1")],
         showcase=["work/maskani/showcase-03.webp", "work/maskani/showcase-06.webp", "work/maskani/showcase-08.webp"],
         portrait=True,
         mockups=[]),
    dict(slug="nuru-soul-tie", n="03", label="EVENT IDENTITY", name="NURU: SOUL-TIE", board="eventidentity2.webp",
         summary="Event identity for Nuru: Soul-Tie at Nairobi Street Kitchen in August 2026.",
         facts=[("CLIENT", "NAIROBI STREET KITCHEN"), ("YEAR", "2026"), ("LOCATION", "NAIROBI, KENYA"),
                ("MY ROLE", "EVENT IDENTITY DESIGN")],
         deliverables=["NURU LOGO", "MAIN EVENT POSTER", "ARTIST LINE-UP POSTERS"],
         mockups=["mockups/nuru-wheatpaste.webp", "mockups/nuru-phone.webp"]),
    dict(slug="siah", n="04", label="ALBUM IDENTITY", name="SIAH", board="work/siah/cover.webp",
         summary="Cover art and CD artwork for Birrr's Afrohouse version of \u201cSiah\u201d by Tayna, release 005 on Birrr Production.",
         facts=[("CLIENT", "BIRRR"), ("YEAR", "2025"), ("LOCATION", "NAIROBI, KENYA"),
                ("MY ROLE", "ALBUM VISUAL DIRECTION")],
         deliverables=["COVER ART", "CD ARTWORK", "SLEEVE AND CD MOCKUPS"],
         mockups=["work/siah/sleeve-and-cd.webp", "work/siah/cd.webp"]),
    dict(slug="chrch", n="05", label="ALBUM IDENTITY", name="CHRCH", board="albumdirection1.webp",
         summary="Album visual direction for Chrch: cover art, an alternate cover and vinyl artwork.",
         facts=[("CLIENT", "CHRCH"), ("YEAR", "2025"), ("MY ROLE", "ALBUM VISUAL DIRECTION")],
         deliverables=["COVER ART", "ALTERNATE COVER", "VINYL ARTWORK"],
         mockups=["mockups/chrch-sleeve.webp"]),
    dict(slug="fusion-dance", n="06", label="EVENT IDENTITY", name="FUSION DANCE", board="eventidentity1.webp",
         summary="Event identity for Fusion Dance: key posters, headliner artwork, date graphics and tiered wristbands.",
         facts=[("CLIENT", "FUSION DANCE"), ("YEAR", "2025"), ("MY ROLE", "EVENT IDENTITY DESIGN")],
         deliverables=["KEY POSTER", "HEADLINER POSTER", "DATE AND TIME ARTWORK", "REGULAR, VIP AND VVIP WRISTBANDS"],
         mockups=["mockups/fusion-dance-wall.webp"]),
]


def cover():
    im, d = page()
    d.text((M, 70), "OPIUM VISUALS®", font=font(30), fill=BLACK)
    d.text((M, 120), "PORTFOLIO 2026", font=font(30), fill=BLACK)
    place(im, "ov2.webp", (1150, 70, W - M, H - 70))
    y = 330
    for line in ["YUAR", "AYUL", "KUROSAKI"]:
        d.text((M - 8, y), line, font=font(170), fill=WHITE)
        y += 158
    d.text((M, y + 30), ROLE, font=font(40), fill=BLACK)
    x, links = M, []
    for txt, url in [(EMAIL, f"mailto:{EMAIL}"), (SITE, f"https://{SITE}"), (IG, f"https://www.{IG}")]:
        f = font(26)
        tw = d.textlength(txt.upper(), font=f)
        d.text((x, H - 110), txt.upper(), font=f, fill=WHITE)
        links.append(((x, H - 110, x + tw, H - 78), url))
        x += tw + 50
    return im, links


def about():
    im, d = page()
    header(d, "ABOUT", NAME)
    d.text((M, 150), "HELLO.", font=font(110), fill=WHITE)
    intro = ("I'm Yuar Ayul Kurosaki, a brand and visual identity designer based in Nairobi. Four years in graphic "
             "design, the last two focused on identity, for clients in Kenya, the UK and the US. Opium Visuals is my studio, "
             "and I'm open to mid–senior remote roles in brand, visual and identity design.")
    y = para(d, (M, 300), intro, font(34, "Bold"), 760, lh=1.35)
    facts = [("BASED IN", "NAIROBI, KENYA — EAT (UTC+3)"), ("EXPERIENCE", "4 YEARS, THE LAST 2 IN BRAND IDENTITY"),
             ("STUDIO", "FOUNDER OF OPIUM VISUALS, THREE DESIGNERS"), ("CLIENTS", "MUSIC, EVENTS, ARTISTS AND BRANDS IN KENYA, THE UK AND THE US"),
             ("WORKING", "REMOTE-FIRST. OVERLAPS A EUROPEAN DAY AND US EAST COAST MORNINGS")]
    y += 40
    for k, v in facts:
        d.text((M, y + 4), k, font=font(18), fill=BLACK)
        y = para(d, (M + 180, y), v, font(24), 760 - 180, lh=1.25) + 18
    x0 = 1000
    d.text((x0, 150), "WHAT I BRING", font=font(30), fill=BLACK)
    strengths = [
        ("IDENTITY SYSTEMS, NOT ONE-OFFS", "Marks, wordmarks and the poster, social and print pieces that carry them, built to stay consistent across a whole rollout."),
        ("CAMPAIGN ARTWORK AT VOLUME", "Event key art plus full sets of artist and line-up posters that read as one family while every piece still stands alone."),
        ("IMAGE-MAKING CRAFT", "A background in hyper-realistic graphite drawing, which shows in the detail, texture and image treatment of the work."),
        ("END-TO-END CLIENT WORK", "I run projects at my own studio alongside two other designers, from the brief through to final files."),
        ("MOTION FOR SOCIAL", "Animated posters and short-form ads in After Effects, so identities move where audiences see them."),
    ]
    y = 205
    for i, (t, desc) in enumerate(strengths, 1):
        d.line([(x0, y), (W - M, y)], fill=BLACK, width=3)
        d.text((x0, y + 18), f"0{i}", font=font(22), fill=BLACK)
        d.text((x0 + 70, y + 14), t, font=font(30), fill=WHITE)
        y = para(d, (x0 + 70, y + 58), desc, font(22, "Bold"), W - M - x0 - 70, lh=1.3) + 22
    return im, []


def case_page(c):
    im, d = page()
    header(d, f"CASE STUDY {c['n']} — {c['label']}", c["name"])
    place(im, c["board"], (M, 130, M + 760, H - 60))
    x0 = M + 840
    d.text((x0, 140), c["label"], font=font(26), fill=BLACK)
    name_f = font(120 if len(c["name"]) < 12 else 96)
    d.text((x0 - 6, 180), c["name"], font=name_f, fill=WHITE)
    y = para(d, (x0, 340), c["summary"], font(34, "Bold"), W - M - x0, lh=1.3) + 40
    for k, v in c["facts"]:
        d.text((x0, y + 6), k, font=font(20), fill=BLACK)
        d.text((x0 + 190, y), v, font=font(28), fill=WHITE)
        y += 54
    y += 30
    d.text((x0, y), "DELIVERABLES", font=font(22), fill=BLACK)
    rule_list(d, x0, y + 46, c["deliverables"], W - M - x0, font(28))
    return im, []


def story_page(c):
    im, d = page()
    header(d, f"CASE STUDY {c['n']} — THE STORY", c["name"])
    cw = (W - 2 * M - 2 * 50) // 3
    for i, (label, text) in enumerate(c["story"]):
        x = M + i * (cw + 50)
        d.line([(x, 160), (x + cw, 160)], fill=BLACK, width=3)
        d.text((x, 185), label, font=font(30), fill=BLACK)
        para(d, (x, 260), text, font(33, "Bold"), cw, lh=1.36)
    if c.get("palette"):
        y = H - 230
        d.line([(M, y - 40), (W - M, y - 40)], fill=BLACK, width=3)
        d.text((M, y), "PALETTE", font=font(22), fill=BLACK)
        n = len(c["palette"])
        step = min(420, (W - 2 * M - 250) // n)
        sq = 120 if n <= 3 else 96
        for i, (name, hexv) in enumerate(c["palette"]):
            x = M + 250 + i * step
            d.rectangle([x, y, x + sq, y + sq], fill=hexv, outline=BLACK, width=3)
            d.text((x + sq + 22, y + sq // 2 - 32), name, font=font(26 if n <= 3 else 22), fill=WHITE)
            d.text((x + sq + 22, y + sq // 2 + 6), hexv, font=font(22 if n <= 3 else 19), fill=BLACK)
    return im, []


def showcase_page(c):
    im, d = page(BLACK)
    d.text((M, 50), f"{c['name']} — FROM THE SHOWCASE DECK", font=font(22), fill=PINK)
    note = "FULL DECK AT OPIUM-VISUALS-V2.VERCEL.APP"
    d.text((W - M - d.textlength(note, font=font(22)), 50), note, font=font(22), fill=PINK)
    d.line([(M, 92), (W - M, 92)], fill=PINK, width=3)
    gap, top = 40, 130
    if c.get("portrait"):
        # portrait (3:4) deck pages sit in one row
        k = len(c["showcase"])
        sw = (W - 2 * M - (k - 1) * gap) // k
        sh = sw * 4 // 3
        y = top + (H - top - 60 - sh) // 2
        for i, src in enumerate(c["showcase"]):
            x = M + i * (sw + gap)
            place(im, src, (x, y, x + sw, y + sh), border=False)
    else:
        sh = (H - top - 60 - gap) // 2
        sw = sh * 16 // 9
        x_start = (W - (2 * sw + gap)) // 2
        for i, src in enumerate(c["showcase"]):
            x = x_start + (i % 2) * (sw + gap)
            y = top + (i // 2) * (sh + gap)
            place(im, src, (x, y, x + sw, y + sh), border=False)
    return im, [((W - M - d.textlength(note, font=font(22)), 50, W - M, 76), f"https://{SITE}/work/{c['slug']}")]


def mockup_page(c):
    im, d = page(BLACK)
    d.text((M, 50), f"{c['name']} — IN USE", font=font(22), fill=PINK)
    note = "MOCKUPS"
    d.text((W - M - d.textlength(note, font=font(22)), 50), note, font=font(22), fill=PINK)
    d.line([(M, 92), (W - M, 92)], fill=PINK, width=3)
    m = c["mockups"]
    if len(m) == 2:
        place(im, m[0], (M, 130, 1370, H - 60), border=False)
        place(im, m[1], (1400, 130, W - M, H - 60), border=False)
    return im, []


def more_work():
    im, d = page()
    header(d, "MORE WORK", "POSTERS & ALBUM ART")
    items = [("ov3.webp", "THE LIVE ALBUM EXPERIENCE", "EVENT POSTER — LIL MAINA"), ("ov4.webp", "SPICY SUNDAYS", "EVENT POSTER"),
             ("ov6.webp", "TO THE WORLD", "POSTER — BLACK BASKET"), ("ov7.webp", "KINSIONA", "ALBUM ART — BIRRR"),
             ("ov8.webp", "PROXY", "ALBUM ART — CTRL"), ("ov9.webp", "CTRL", "ALBUM ART — CTRL")]
    cw, ih = (W - 2 * M - 2 * 60) // 3, 330
    for i, (img, name, sub) in enumerate(items):
        x = M + (i % 3) * (cw + 60)
        y = 130 + (i // 3) * (ih + 135)
        x0, _, x1, y1 = place(im, img, (x, y, x + cw, y + ih), align="left")
        tx = x1 + 30
        d.text((tx, y + ih - 90), name, font=font(28), fill=WHITE) if d.textlength(name, font=font(28)) < x + cw - tx else None
        if d.textlength(name, font=font(28)) >= x + cw - tx:
            para(d, (tx, y + ih - 120), name, font(28), x + cw - tx, lh=1.1)
        d.text((tx, y + ih - 40), sub, font=font(18), fill=BLACK)
    return im, []


def closing():
    im, d = page()
    header(d, "SERVICES & CONTACT", NAME)
    services = [
        ("EVENT IDENTITIES", "FOR EVENT ORGANISERS", "Key artwork, line-up posters and a rollout that moves from the feed to the venue."),
        ("BRAND IDENTITIES", "FOR BRANDS", "Identity systems, from a defining mark and visual language to every place the brand shows up."),
        ("ALBUM IDENTITIES", "FOR ARTISTS", "Cover art and visual direction for releases, built to sit alongside the sound."),
    ]
    cw = (W - 2 * M - 2 * 40) // 3
    for i, (t, who, desc) in enumerate(services):
        x = M + i * (cw + 40)
        d.rectangle([x, 140, x + cw, 430], outline=BLACK, width=3)
        d.text((x + 30, 170), who, font=font(20), fill=BLACK)
        d.text((x + 30, 205), t, font=font(40), fill=WHITE)
        para(d, (x + 30, 275), desc, font(24, "Bold"), cw - 60, lh=1.3)
    d.text((M - 10, 500), "LET'S CHAT.", font=font(200), fill=WHITE)
    links = []
    y = 780
    for label, txt, url in [("EMAIL", EMAIL.upper(), f"mailto:{EMAIL}"), ("PORTFOLIO", SITE.upper(), f"https://{SITE}"),
                            ("INSTAGRAM", "@OPIUMVISUALS", f"https://www.{IG}")]:
        d.text((M, y + 8), label, font=font(20), fill=BLACK)
        f = font(40)
        d.text((M + 220, y), txt, font=f, fill=WHITE)
        links.append(((M + 220, y, M + 220 + d.textlength(txt, font=f), y + 48), url))
        y += 70
    d.text((1150, 800), "NAIROBI, KENYA — WORKING WORLDWIDE", font=font(24), fill=BLACK)
    d.text((1150, 840), "OPEN TO MID–SENIOR REMOTE ROLES", font=font(24), fill=BLACK)
    d.text((1150, 880), "TAKING PROJECTS FOR 2027", font=font(24), fill=BLACK)
    return im, links


def main():
    pages = [cover(), about()]
    for c in CASES:
        pages.append(case_page(c))
        if c.get("story"):
            pages.append(story_page(c))
        if c.get("showcase"):
            pages.append(showcase_page(c))
        if len(c["mockups"]) == 2:
            pages.append(mockup_page(c))
    # single-mockup cases share one page
    singles = [c for c in CASES if len(c["mockups"]) == 1]
    im, d = page(BLACK)
    d.text((M, 50), "IN USE", font=font(22), fill=PINK)
    d.text((W - M - d.textlength("MOCKUPS", font=font(22)), 50), "MOCKUPS", font=font(22), fill=PINK)
    d.line([(M, 92), (W - M, 92)], fill=PINK, width=3)
    for i, c in enumerate(singles):
        x0 = M + i * ((W - 2 * M) // 2 + 15)
        x1 = x0 + (W - 2 * M) // 2 - 15
        _, _, _, y1 = place(im, c["mockups"][0], (x0, 140, x1, H - 140), border=False, align="left")
        d.text((x0, y1 + 24), c["name"], font=font(32), fill=WHITE)
    pages.append((im, []))
    pages += [more_work(), closing()]

    pw, ph = W * 0.75, H * 0.75
    c = canvas.Canvas(str(OUT), pagesize=(pw, ph))
    c.setTitle("Yuar Ayul Kurosaki — Opium Visuals portfolio")
    c.setAuthor(NAME.title())
    for im, links in pages:
        buf = io.BytesIO()
        im.save(buf, "JPEG", quality=84, optimize=True, progressive=True)
        buf.seek(0)
        c.drawImage(ImageReader(buf), 0, 0, pw, ph)
        for (x0, y0, x1, y1), url in links:
            c.linkURL(url, (x0 * 0.75, ph - y1 * 0.75, x1 * 0.75, ph - y0 * 0.75), relative=0)
        c.showPage()
    c.save()
    if os.environ.get("PREVIEW_DIR"):
        for i, (im, _) in enumerate(pages, 1):
            im.resize((W // 3, H // 3)).save(Path(os.environ["PREVIEW_DIR"]) / f"p{i:02d}.png")
    print("wrote", OUT, len(pages), "pages", round(OUT.stat().st_size / 1e6, 2), "MB")


if __name__ == "__main__":
    main()
