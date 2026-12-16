# Generated assets

These scripts build images and the PDF from the artwork in `public/`. Run them from the repo root
(they need Python 3 with Pillow, numpy and reportlab, plus the Inter font):

1. `python3 scripts/assets/mockups.py` builds `public/mockups/*.webp`. These are mockups of the work in use, shown under "In use" on each case study.
2. `python3 scripts/assets/og.py` builds `public/og/*.jpg`. These are the 1200×630 link-preview images for the home page, the resume page and each case study.
3. `python3 scripts/assets/portfolio_pdf.py` builds `public/opiumvisuals-portfolio.pdf`. This is the landscape PDF portfolio linked from the resume and contact pages.

The PDF copies its text from `src/data/`. If you change a case study there, also update `CASES` in `portfolio_pdf.py` and run it again.
Once the brief, approach and outcome are filled in, they can be added to the PDF the same way.

## CV

`python3 scripts/assets/cv.py` builds `public/yuar-ayul-cv.pdf`, the one-page CV behind the resume page's
Download CV button. Its text lives at the top of the script. It draws the page as an SVG with real text, converts
it with LibreOffice (`soffice`) so the Inter fonts are embedded and the text stays selectable, then adds the
clickable links with `pypdf`.

The studio logo's source file is `scripts/assets/src/opiumvisuals-logo.png`; the header uses the smaller
`public/brand/opiumvisuals-logo.webp`.
