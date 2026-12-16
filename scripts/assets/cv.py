"""Build the one-page CV at public/yuar-ayul-cv.pdf.

The page is drawn as an SVG with real (selectable) text, converted to PDF with LibreOffice
so the Inter fonts are embedded, then clickable links are added with pypdf.

Run from the repo root: python3 scripts/assets/cv.py
Needs: Python 3 with Pillow and pypdf, LibreOffice (soffice) and the Inter OTF fonts.
Set PREVIEW_DIR=/some/dir to also write a PNG preview there (needs pdftoppm).
"""

from __future__ import annotations

import base64
import os
import shutil
import subprocess
import tempfile
from pathlib import Path
from xml.sax.saxutils import escape

from PIL import ImageFont

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "public" / "yuar-ayul-cv.pdf"
LOGO = ROOT / "scripts" / "assets" / "src" / "opiumvisuals-logo.png"
FONT_DIR = Path("/usr/share/fonts/opentype/inter")

PINK = "#ff007f"
INK = "#0a0a0a"
OFF = "#fdfaf1"

W, H = 595, 842
M = 36  # page margin

# name -> (SVG font attributes, OTF file used to measure text)
FONTS = {
    "black": ('font-family="Inter Black"', "Inter-Black.otf"),
    "xbold": ('font-family="Inter ExtraBold"', "Inter-ExtraBold.otf"),
    "bold": ('font-family="Inter" font-weight="bold"', "Inter-Bold.otf"),
    "semi": ('font-family="Inter SemiBold"', "Inter-SemiBold.otf"),
    "med": ('font-family="Inter Medium"', "Inter-Medium.otf"),
    "reg": ('font-family="Inter"', "Inter-Regular.otf"),
}
_cache: dict[tuple[str, float], ImageFont.FreeTypeFont] = {}


def measure(text: str, font: str, size: float) -> float:
    key = (font, size)
    if key not in _cache:
        # Measure at 10x for accuracy, then scale back down.
        _cache[key] = ImageFont.truetype(str(FONT_DIR / FONTS[font][1]), int(size * 10))
    return _cache[key].getlength(text) / 10


def wrap(text: str, font: str, size: float, width: float) -> list[str]:
    lines: list[str] = []
    line = ""
    for word in text.split():
        trial = f"{line} {word}".strip()
        if measure(trial, font, size) <= width or not line:
            line = trial
        else:
            lines.append(line)
            line = word
    if line:
        lines.append(line)
    return lines


class Page:
    def __init__(self) -> None:
        self.parts: list[str] = []
        self.links: list[tuple[float, float, float, float, str]] = []  # x0, y0 (top), x1, y1, url

    def rect(self, x, y, w, h, fill):
        self.parts.append(f'<rect x="{x:.2f}" y="{y:.2f}" width="{w:.2f}" height="{h:.2f}" fill="{fill}"/>')

    def text(self, x, y, s, font, size, fill=INK, link: str | None = None):
        attrs = FONTS[font][0]
        self.parts.append(
            f'<text x="{x:.2f}" y="{y:.2f}" {attrs} font-size="{size}" fill="{fill}">{escape(s)}</text>'
        )
        if link:
            self.links.append((x, y - size * 0.85, x + measure(s, font, size), y + size * 0.25, link))
        return measure(s, font, size)

    def para(self, x, y, s, font, size, width, leading, fill=INK) -> float:
        """Draw wrapped text; return the y below the last line."""
        for line in wrap(s, font, size, width):
            self.text(x, y, line, font, size, fill)
            y += leading
        return y

    def image(self, x, y, w, h, path: Path):
        data = base64.b64encode(path.read_bytes()).decode()
        self.parts.append(
            f'<image x="{x:.2f}" y="{y:.2f}" width="{w:.2f}" height="{h:.2f}" '
            f'xlink:href="data:image/png;base64,{data}"/>'
        )

    def svg(self) -> str:
        return (
            f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" '
            f'width="{W}pt" height="{H}pt" viewBox="0 0 {W} {H}">' + "".join(self.parts) + "</svg>"
        )


# ---------------------------------------------------------------- content (from the CV the user sent)

NAME = "YUAR AYUL KUROSAKI"
ROLE = "GRAPHIC, BRAND IDENTITY & MOTION DESIGNER"
CONTACT = [
    ("NAIROBI, KENYA · EAT (UTC+3)", None),
    ("yuarfrank@gmail.com", "mailto:yuarfrank@gmail.com"),
    ("+254 115 503 135", "tel:+254115503135"),
    ("opium-visuals-v2.vercel.app", "https://opium-visuals-v2.vercel.app"),
]

PROFILE = (
    "Graphic and motion designer focused on brand identity. I enjoy experimenting with bold "
    "combinations of form and colour to make work that communicates and also feels alive. I lead "
    "design at Opium Visuals, my three-designer studio in Nairobi, making identities for event "
    "promoters, fashion brands and artists in Kenya, the UK and the US. Open to mid–senior remote roles."
)

EXPERIENCE = [
    (
        "FOUNDER & DESIGN HEAD",
        "OPIUM VISUALS, NAIROBI",
        "2024 – PRESENT",
        [
            "Lead all design work for the studio, alongside two other designers working across graphic and motion.",
            "Work with event promoters, fashion brands and local artists in Nairobi, music nights in the UK and a live-music collective in the US.",
            "Recent identities: Kaaskazini (Leeds, UK), Maskani (Tacoma, US) and Nuru: Soul-Tie (Nairobi Street Kitchen).",
        ],
    ),
    (
        "DESIGN HEAD",
        "OPIUM KENYA, NAIROBI",
        "2025 – PRESENT",
        ["Create all the social media promotional assets the online boutique needs day to day."],
    ),
    (
        "FREELANCE DESIGNER",
        "DELETEALTIER",
        "2026",
        ["Part of the graphic and motion design team."],
    ),
    (
        "TRADITIONAL ARTIST",
        "HYPER-REALISTIC GRAPHITE",
        "BEFORE DESIGN",
        ["The drawing background behind the detail and image-making in my design work."],
    ),
]

WORK = [
    ("KAASKAZINI", "kaaskazini", "Brand identity for an African electronic music night in Leeds, UK."),
    ("MASKANI", "maskani", "Brand identity for a live-music collective with a studio in Tacoma, US."),
    ("NURU: SOUL-TIE", "nuru-soul-tie", "Event identity: logo, main poster and artist line-up posters."),
    ("CHRCH", "chrch", "Album visual direction: cover art, alternate cover and vinyl artwork."),
    ("FUSION DANCE", "fusion-dance", "Event identity: key posters, headliner artwork, dates and wristbands."),
]

SKILLS = [
    "Brand identity systems",
    "Logo & wordmark design",
    "Event & poster design",
    "Album artwork",
    "Motion design",
    "Video editing",
]
TOOLS = [
    "Adobe Photoshop",
    "Adobe Illustrator",
    "Adobe After Effects",
    "Affinity",
    "DaVinci Resolve",
    "CapCut",
]
LANGUAGES = ["English (fluent)", "Kiswahili (fluent)", "Dinka", "Arabic"]
AVAILABILITY = (
    "Open to mid–senior remote roles. EAT (UTC+3) overlaps a full European working day "
    "and US East Coast mornings."
)
EDUCATION = [
    ("BACHELOR OF BUSINESS INFORMATION TECHNOLOGY (BBIT)", "Daystar University", "2023 – 2026"),
    ("DBIT, BUSINESS INFORMATION TECHNOLOGY", "Jomo Kenyatta University of Agriculture and Technology (JKUAT), School of Computing & Mathematics", "2021 – 2022"),
    ("HIGH SCHOOL", "Laiser Hill Academy, Nairobi", "2017 – 2020"),
]


# ---------------------------------------------------------------- layout


def section_heading(p: Page, x: float, y: float, width: float, title: str) -> float:
    p.rect(x, y, width, 2, INK)
    p.text(x, y + 15, title, "black", 10.5, PINK)
    return y + 28


def build() -> Page:
    p = Page()
    p.rect(0, 0, W, H, OFF)

    # Header: pink block with name, role and the studio mark.
    header_h = 128
    p.rect(0, 0, W, header_h, PINK)
    p.text(M, 30, "CURRICULUM VITAE", "black", 8, INK)
    name_size = 34
    while measure(NAME, "black", name_size) > W - 2 * M - 120:
        name_size -= 1
    p.text(M, 30 + 14 + name_size * 0.8 + 6, NAME, "black", name_size, OFF)
    p.text(M, header_h - 22, ROLE, "xbold", 10.5, INK)
    logo_w = 118
    logo_h = logo_w * 423 / 1210
    p.image(W - M - logo_w, 22, logo_w, logo_h, LOGO)
    p.text(W - M - measure("OPIUM VISUALS®", "black", 7.5), 22 + logo_h + 12, "OPIUM VISUALS®", "black", 7.5, INK)
    p.rect(0, header_h, W, 2, INK)

    # Contact bar: black strip with pink text, like the site's top strip.
    bar_y = header_h + 2
    bar_h = 22
    p.rect(0, bar_y, W, bar_h, INK)
    gap = (W - 2 * M - sum(measure(t, "bold", 7.8) for t, _ in CONTACT)) / (len(CONTACT) - 1)
    x = M
    for t, link in CONTACT:
        x += p.text(x, bar_y + 14.5, t, "bold", 7.8, PINK, link) + gap

    top = bar_y + bar_h + 22
    side_w = 168
    rule_x = W - M - side_w - 16
    main_w = rule_x - M - 16
    side_x = rule_x + 16
    p.rect(rule_x, top - 6, 2, H - top - 50, INK)

    # Main column
    y = section_heading(p, M, top, main_w, "PROFILE")
    y = p.para(M, y, PROFILE, "reg", 9.4, main_w, 13.8) + 14

    y = section_heading(p, M, y, main_w, "EXPERIENCE")
    for title, place, period, bullets in EXPERIENCE:
        p.text(M, y, title, "black", 9.5)
        pw = measure(period, "bold", 7.8)
        p.text(M + main_w - pw, y, period, "bold", 7.8, PINK)
        y += 12
        p.text(M, y, place, "semi", 7.8)
        y += 13
        for b in bullets:
            lines = wrap(b, "reg", 9, main_w - 10)
            p.rect(M + 1, y - 4.4, 3.6, 3.6, PINK)
            for line in lines:
                p.text(M + 10, y, line, "reg", 9)
                y += 12.8
        y += 11

    y = section_heading(p, M, y + 1, main_w, "SELECTED WORK")
    for name, slug, desc in WORK:
        url = f"https://opium-visuals-v2.vercel.app/work/{slug}"
        p.text(M, y, name, "black", 9.5, INK, url)
        p.text(M + main_w - measure("VIEW CASE STUDY →", "bold", 7.2), y, "VIEW CASE STUDY →", "bold", 7.2, PINK, url)
        y += 12.5
        y = p.para(M, y, desc, "reg", 9, main_w, 12.8) + 9

    # Sidebar
    y = section_heading(p, side_x, top, side_w, "SKILLS")
    for s in SKILLS:
        p.text(side_x, y, s, "med", 8.6)
        y += 12.5
    y += 8
    y = section_heading(p, side_x, y, side_w, "TOOLS")
    for s in TOOLS:
        p.text(side_x, y, s, "med", 8.6)
        y += 12.5
    y += 8
    y = section_heading(p, side_x, y, side_w, "LANGUAGES")
    for s in LANGUAGES:
        p.text(side_x, y, s, "med", 8.6)
        y += 12.5
    y += 8
    y = section_heading(p, side_x, y, side_w, "EDUCATION")
    for degree, school, period in EDUCATION:
        y = p.para(side_x, y, degree, "black", 8, side_w, 10.5)
        y = p.para(side_x, y + 1, school, "reg", 8, side_w, 10.5)
        p.text(side_x, y + 1, period, "bold", 7.6, PINK)
        y += 18
    y += 4
    y = section_heading(p, side_x, y, side_w, "WORKING REMOTELY")
    y = p.para(side_x, y, AVAILABILITY, "reg", 8.6, side_w, 12)

    # Footer
    fy = H - 34
    p.rect(M, fy - 12, W - 2 * M, 2, INK)
    p.text(M, fy + 4, "PORTFOLIO AND CASE STUDIES", "black", 8, INK)
    url_t = "OPIUM-VISUALS-V2.VERCEL.APP"
    p.text(M + measure("PORTFOLIO AND CASE STUDIES", "black", 8) + 10, fy + 4, url_t, "black", 8, PINK, "https://opium-visuals-v2.vercel.app")
    ig = "INSTAGRAM @OPIUMVISUALS"
    p.text(W - M - measure(ig, "black", 8), fy + 4, ig, "black", 8, INK, "https://www.instagram.com/opiumvisuals")
    return p


def add_links(pdf_path: Path, links, page_w: float, page_h: float) -> None:
    from pypdf import PdfReader, PdfWriter
    from pypdf.annotations import Link

    reader = PdfReader(str(pdf_path))
    writer = PdfWriter()
    writer.append(reader)
    box = writer.pages[0].mediabox
    sx = float(box.width) / page_w
    sy = float(box.height) / page_h
    for x0, y0, x1, y1, url in links:
        rect = (x0 * sx, float(box.height) - y1 * sy, x1 * sx, float(box.height) - y0 * sy)
        writer.add_annotation(0, Link(rect=rect, url=url, border=[0, 0, 0]))
    writer.add_metadata({"/Title": "Yuar Ayul Kurosaki — CV", "/Author": "Yuar Ayul Kurosaki"})
    with open(pdf_path, "wb") as f:
        writer.write(f)


def main() -> None:
    page = build()
    with tempfile.TemporaryDirectory() as tmp:
        svg = Path(tmp) / "cv.svg"
        svg.write_text(page.svg(), encoding="utf-8")
        subprocess.run(
            ["soffice", "--headless", "--convert-to", "pdf", "--outdir", tmp, str(svg)],
            check=True,
            stdin=subprocess.DEVNULL,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            timeout=180,
        )
        shutil.copy(Path(tmp) / "cv.pdf", OUT)
    add_links(OUT, page.links, W, H)
    preview = os.environ.get("PREVIEW_DIR")
    if preview:
        subprocess.run(["pdftoppm", "-r", "110", "-png", "-singlefile", str(OUT), str(Path(preview) / "cv")], check=True)
    print(f"wrote {OUT.relative_to(ROOT)} ({OUT.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
