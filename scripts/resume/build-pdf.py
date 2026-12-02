"""
Builds public/resume/Himanshu-Gotra-Resume.pdf from scripts/resume/resume.json.

    python scripts/resume/build-pdf.py        (or: npm run resume)

Requires Python 3 and ReportLab (pip install reportlab).

Layout reproduces the reference resume template (A4, 29.8 pt margins, Arial,
#1C033C text, 24.8 pt centred name, 14.35 pt section headings over a 0.4 pt
rule, 10 pt body on 12 pt leading, justified text, round bullets, dates
right-aligned on the employer/school line). The reference's contact icons are
left out on purpose: icons are not ATS friendly and come out as stray
characters when the text is extracted.

ATS: one column, real selectable text, no tables, text boxes, images or icons,
nothing in the page header/footer. Keep in step with build-docx.mjs.
"""
import json
import os
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY, TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import BaseDocTemplate, Flowable, Frame, KeepTogether, PageTemplate, Paragraph, Spacer

ROOT = Path(__file__).resolve().parents[2]
DATA = json.loads((Path(__file__).parent / "resume.json").read_text(encoding="utf-8"))

# ---------------------------------------------------------------- Fonts
# Real Arial if this machine has it (Windows, macOS, msttcorefonts), otherwise
# Liberation Sans, which has identical metrics, otherwise built-in Helvetica.
FONT_CANDIDATES = [
    ("C:/Windows/Fonts/arial.ttf", "C:/Windows/Fonts/arialbd.ttf", "C:/Windows/Fonts/ariali.ttf"),
    ("/Library/Fonts/Arial.ttf", "/Library/Fonts/Arial Bold.ttf", "/Library/Fonts/Arial Italic.ttf"),
    ("/System/Library/Fonts/Supplemental/Arial.ttf", "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
     "/System/Library/Fonts/Supplemental/Arial Italic.ttf"),
    ("/usr/share/fonts/truetype/msttcorefonts/Arial.ttf", "/usr/share/fonts/truetype/msttcorefonts/Arial_Bold.ttf",
     "/usr/share/fonts/truetype/msttcorefonts/Arial_Italic.ttf"),
    ("/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
     "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
     "/usr/share/fonts/truetype/liberation/LiberationSans-Italic.ttf"),
    ("/usr/share/fonts/truetype/liberation2/LiberationSans-Regular.ttf",
     "/usr/share/fonts/truetype/liberation2/LiberationSans-Bold.ttf",
     "/usr/share/fonts/truetype/liberation2/LiberationSans-Italic.ttf"),
]
REG, BOLD, ITAL = "Helvetica", "Helvetica-Bold", "Helvetica-Oblique"
FONT_USED = "Helvetica (built-in)"
for regular, bold, italic in FONT_CANDIDATES:
    if all(os.path.exists(f) for f in (regular, bold, italic)):
        pdfmetrics.registerFont(TTFont("ResumeSans", regular))
        pdfmetrics.registerFont(TTFont("ResumeSans-Bold", bold))
        pdfmetrics.registerFont(TTFont("ResumeSans-Italic", italic))
        pdfmetrics.registerFontFamily("ResumeSans", normal="ResumeSans", bold="ResumeSans-Bold",
                                      italic="ResumeSans-Italic", boldItalic="ResumeSans-Bold")
        REG, BOLD, ITAL = "ResumeSans", "ResumeSans-Bold", "ResumeSans-Italic"
        FONT_USED = Path(regular).name
        break

# ---------------------------------------------------------------- Template measurements (pt)
TEXT = HexColor("#1C033C")   # main text and headings
BLACK = HexColor("#000000")  # dates, role titles, degree, contact details
MARGIN = 29.8
BODY = 9.96
LEAD = 12.0
WIDTH = A4[0] - 2 * MARGIN

S = {
    "name": ParagraphStyle("name", fontName=REG, fontSize=24.79, leading=26, alignment=TA_CENTER, textColor=TEXT),
    "contact": ParagraphStyle("contact", fontName=REG, fontSize=BODY, leading=LEAD, alignment=TA_CENTER,
                              textColor=BLACK, spaceBefore=0, spaceAfter=0),
    "h": ParagraphStyle("h", fontName=REG, fontSize=14.35, leading=16.5, textColor=TEXT, spaceBefore=5.3,
                        spaceAfter=0, keepWithNext=1),
    "body": ParagraphStyle("body", fontName=REG, fontSize=BODY, leading=LEAD, textColor=TEXT, alignment=TA_JUSTIFY),
    "skill": ParagraphStyle("skill", fontName=REG, fontSize=BODY, leading=LEAD, textColor=TEXT, alignment=TA_LEFT,
                            spaceAfter=2.9),
    "role": ParagraphStyle("role", fontName=ITAL, fontSize=BODY, leading=LEAD, textColor=BLACK, spaceAfter=9.9,
                           keepWithNext=1),
    "ptitle": ParagraphStyle("ptitle", fontName=BOLD, fontSize=BODY, leading=LEAD, textColor=TEXT, keepWithNext=1),
    "ptech": ParagraphStyle("ptech", fontName=ITAL, fontSize=BODY, leading=LEAD, textColor=TEXT, spaceAfter=6,
                            keepWithNext=1),
    "degree": ParagraphStyle("degree", fontName=REG, fontSize=BODY, leading=LEAD, textColor=BLACK),
    "bullet": ParagraphStyle("bullet", fontName=REG, fontSize=BODY, leading=LEAD, textColor=TEXT, alignment=TA_JUSTIFY,
                             leftIndent=19.9, bulletIndent=11.4, bulletFontName=REG, bulletFontSize=BODY,
                             spaceAfter=2.9),
}
e = lambda s: escape(str(s))  # noqa: E731


class Rule(Flowable):
    """The thin full-width line under each section heading."""

    def __init__(self, gap_before=3.2, gap_after=2.3):
        super().__init__()
        self.gap_before, self.gap_after = gap_before, gap_after

    def wrap(self, aw, ah):
        self.width = aw
        return aw, self.gap_before + 0.4 + self.gap_after

    def draw(self):
        c = self.canv
        c.setStrokeColor(TEXT)
        c.setLineWidth(0.4)
        y = self.gap_after + 0.2
        c.line(0, y, self.width, y)


class LeftRight(Flowable):
    """One line with bold text on the left and a date right-aligned (employer/school line)."""

    def __init__(self, left, right, space_before=0.0):
        super().__init__()
        self.left, self.right, self.space_before = left, right, space_before

    def wrap(self, aw, ah):
        self.width = aw
        return aw, LEAD + self.space_before

    def draw(self):
        c = self.canv
        baseline = LEAD - BODY * 0.905 - (LEAD - BODY) / 2 + 1.4
        c.setFillColor(TEXT)
        c.setFont(BOLD, BODY)
        c.drawString(0, baseline, self.left)
        if self.right:
            c.setFillColor(BLACK)
            c.setFont(REG, BODY)
            c.drawRightString(self.width, baseline, self.right)


def heading(text):
    return [Paragraph(e(text), S["h"]), Rule()]


def bullet(html, last=False):
    style = S["bullet"]
    if last:
        style = ParagraphStyle("bullet-last", parent=style, spaceAfter=0)
    return Paragraph(html, style, bulletText="\u2022")


def build(path: Path):
    doc = BaseDocTemplate(
        str(path), pagesize=A4, leftMargin=MARGIN, rightMargin=MARGIN, topMargin=MARGIN, bottomMargin=MARGIN,
        title=DATA["meta"]["title"], author=DATA["name"], subject=DATA["meta"]["subject"],
        creator="scripts/resume/build-pdf.py",
    )
    # Frame without padding, so text starts exactly at the 29.8 pt margin like the reference.
    frame = Frame(MARGIN, MARGIN, WIDTH, A4[1] - 2 * MARGIN, leftPadding=0, rightPadding=0, topPadding=0,
                  bottomPadding=0, id="body")
    doc.addPageTemplates([PageTemplate(id="page", frames=[frame])])
    H = DATA["headings"]
    s = []

    # Name and contact line (plain text; links are clickable but carry no icons)
    s.append(Spacer(1, 4.2))
    s.append(Paragraph(e(DATA["name"]), S["name"]))
    s.append(Spacer(1, 2))
    sep = ' <font color="#1C033C">|</font> '
    parts = [f'<a href="{e(c["href"])}">{e(c["text"])}</a>' if c["href"] else e(c["text"]) for c in DATA["contact"]]
    # Line 1 matches the reference (email | phone | LinkedIn); GitHub and location follow on line 2.
    s.append(Paragraph(sep.join(parts[:3]), S["contact"]))
    if parts[3:]:
        s.append(Paragraph(sep.join(parts[3:]), S["contact"]))
    s.append(Spacer(1, 11.2))

    # Professional Summary
    s += heading(H["summary"])
    s.append(Paragraph(e(DATA["summary"]), S["body"]))

    # Technical Skills
    s += heading(H["skills"])
    for row in DATA["skills"]:
        s.append(Paragraph(f'<font name="{BOLD}">{e(row["label"])}:</font> {e(row["items"])}', S["skill"]))

    # Professional Experience
    s += heading(H["experience"])
    for job in DATA["experience"]:
        role = job["role"] + (f", {job['location']}" if job["location"] else "")
        head = [LeftRight(job["organization"], job["period"], space_before=4.5), Paragraph(e(role), S["role"])]
        bl = job["bullets"]
        s.append(KeepTogether(head + [bullet(e(bl[0]))]))
        for i, b in enumerate(bl[1:], 1):
            s.append(bullet(e(b), last=i == len(bl) - 1))

    # Key Projects
    s += heading(H["projects"])
    for i, p in enumerate(DATA["projects"]):
        title = p["name"] + (f" ({p['label']})" if p["label"] else "")
        block = [
            Spacer(1, 1.9 if i == 0 else 7),
            Paragraph(e(title), S["ptitle"]),
            Paragraph(e(", ".join(p["tech"])), S["ptech"]),
        ]
        bl = [e(b) for b in p["bullets"]]
        if p.get("challenge"):
            bl.append(f'<font name="{ITAL}">Key challenge:</font> {e(p["challenge"])}')
        flow = [bullet(b, last=j == len(bl) - 1) for j, b in enumerate(bl)]
        s.append(KeepTogether(block + flow[:2]))
        s += flow[2:]

    # Education
    s += heading(H["education"])
    for ed in DATA["education"]:
        s.append(KeepTogether([LeftRight(ed["school"], ed["period"], space_before=4.5),
                               Paragraph(e(ed["degree"]), S["degree"])]))

    # Certifications & Recognition
    s += heading(H["recognition"])
    rec = DATA["recognition"]
    for i, r in enumerate(rec):
        html = f'<font name="{BOLD}">{e(r["title"])}</font>' + (f' - {e(r["detail"])}' if r["detail"] else "")
        s.append(bullet(html, last=i == len(rec) - 1))

    doc.build(s)


if __name__ == "__main__":
    out = ROOT / DATA["files"]["pdf"]
    out.parent.mkdir(parents=True, exist_ok=True)
    build(out)
    print(f"PDF written to {out.relative_to(ROOT).as_posix()} (font: {FONT_USED})")
