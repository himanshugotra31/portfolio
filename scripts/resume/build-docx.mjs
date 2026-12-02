/**
 * Builds public/resume/Himanshu-Gotra-Resume.docx from scripts/resume/resume.json.
 *
 *   node scripts/resume/build-docx.mjs        (or: npm run resume)
 *
 * Layout reproduces the reference resume template with the same measurements
 * as build-pdf.py: A4, 29.8 pt margins, Arial, #1C033C text, 25 pt centred
 * name, 14.5 pt section headings over a thin rule (paragraph border), 10 pt
 * body on exact 12 pt lines, justified text, round bullets, dates right-aligned
 * with a right tab on the employer/school line.
 *
 * ATS: one column, no tables, text boxes, images or icons, nothing in the page
 * header/footer, real Word bullets. Keep in step with build-pdf.py.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  AlignmentType,
  BorderStyle,
  Document,
  ExternalHyperlink,
  LevelFormat,
  LineRuleType,
  Packer,
  Paragraph,
  Tab,
  TabStopType,
  TextRun,
} from "docx";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..", "..");
const data = JSON.parse(readFileSync(join(here, "resume.json"), "utf8"));
const H = data.headings;

/* Template measurements. Sizes in half-points, spacing in twips (1 pt = 20). */
const FONT = "Arial";
const TEXT = "1C033C";
const BLACK = "000000";
const BODY = 20; // 10 pt (reference: 9.96 pt)
const LINE = 240; // exact 12 pt lines
const MARGIN = 596; // 29.8 pt
const PAGE_W = 11906; // A4
const CONTENT_W = PAGE_W - 2 * MARGIN; // right tab position for dates
const pt = (n) => Math.round(n * 20);

const r = (text, o = {}) => new TextRun({ text, font: FONT, size: BODY, color: TEXT, ...o });
const exact = (before = 0, after = 0) => ({ before: pt(before), after: pt(after), line: LINE, lineRule: LineRuleType.EXACT });

const heading = (text, before = 5.3) =>
  new Paragraph({
    keepNext: true,
    keepLines: true,
    spacing: { before: pt(before), after: pt(4.6), line: pt(16.5), lineRule: LineRuleType.EXACT },
    border: { bottom: { style: BorderStyle.SINGLE, size: 3, color: TEXT, space: 1 } },
    children: [r(text, { size: 29 })],
  });

const leftRight = (left, right) =>
  new Paragraph({
    keepNext: true,
    keepLines: true,
    tabStops: [{ type: TabStopType.RIGHT, position: CONTENT_W }],
    spacing: exact(4.5, 0),
    children: [r(left, { bold: true }), ...(right ? [new TextRun({ children: [new Tab(), right], font: FONT, size: BODY, color: BLACK })] : [])],
  });

const bullet = (runs, { last = false, keepNext = false } = {}) =>
  new Paragraph({
    numbering: { reference: "round", level: 0 },
    alignment: AlignmentType.JUSTIFIED,
    keepNext,
    spacing: exact(0, last ? 0 : 2.9),
    children: runs,
  });

const children = [];

/* Name and contact (plain text; links carry no icons) */
children.push(
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: pt(4.2), after: pt(2), line: pt(26), lineRule: LineRuleType.EXACT },
    children: [r(data.name, { size: 50 })],
  }),
);
const contactRuns = (items) =>
  items.flatMap((c, i) => [
    ...(i > 0 ? [r(" | ", { color: TEXT })] : []),
    c.href
      ? new ExternalHyperlink({ link: c.href, children: [r(c.text, { color: BLACK })] })
      : r(c.text, { color: BLACK }),
  ]);
// Line 1 matches the reference (email | phone | LinkedIn); GitHub and location follow on line 2.
children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: exact(), children: contactRuns(data.contact.slice(0, 3)) }));
if (data.contact.length > 3) {
  children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: exact(), children: contactRuns(data.contact.slice(3)) }));
}

/* Professional Summary */
children.push(heading(H.summary, 11.2));
children.push(new Paragraph({ alignment: AlignmentType.JUSTIFIED, spacing: exact(), children: [r(data.summary)] }));

/* Technical Skills */
children.push(heading(H.skills));
for (const row of data.skills) {
  children.push(new Paragraph({ spacing: exact(0, 2.9), children: [r(`${row.label}: `, { bold: true }), r(row.items)] }));
}

/* Professional Experience */
children.push(heading(H.experience));
for (const job of data.experience) {
  children.push(leftRight(job.organization, job.period));
  children.push(
    new Paragraph({
      keepNext: true,
      spacing: exact(0, 9.9),
      children: [r(job.role + (job.location ? `, ${job.location}` : ""), { italics: true, color: BLACK })],
    }),
  );
  job.bullets.forEach((b, i) => children.push(bullet([r(b)], { last: i === job.bullets.length - 1, keepNext: i === 0 })));
}

/* Key Projects */
children.push(heading(H.projects));
data.projects.forEach((p, i) => {
  children.push(
    new Paragraph({
      keepNext: true,
      keepLines: true,
      spacing: exact(i === 0 ? 1.9 : 7, 0),
      children: [r(p.name + (p.label ? ` (${p.label})` : ""), { bold: true })],
    }),
  );
  children.push(new Paragraph({ keepNext: true, spacing: exact(0, 6), children: [r(p.tech.join(", "), { italics: true })] }));
  const items = p.bullets.map((b) => [r(b)]);
  if (p.challenge) items.push([r("Key challenge: ", { italics: true }), r(p.challenge)]);
  items.forEach((runs, j) => children.push(bullet(runs, { last: j === items.length - 1, keepNext: j === 0 })));
});

/* Education */
children.push(heading(H.education));
for (const ed of data.education) {
  children.push(leftRight(ed.school, ed.period));
  children.push(new Paragraph({ spacing: exact(), children: [r(ed.degree, { color: BLACK })] }));
}

/* Certifications & Recognition */
children.push(heading(H.recognition));
data.recognition.forEach((item, i) =>
  children.push(
    bullet([r(item.title, { bold: true }), ...(item.detail ? [r(` - ${item.detail}`)] : [])], {
      last: i === data.recognition.length - 1,
    }),
  ),
);

const doc = new Document({
  creator: data.name,
  title: data.meta.title,
  subject: data.meta.subject,
  description: data.meta.subject,
  styles: { default: { document: { run: { font: FONT, size: BODY, color: TEXT } } } },
  numbering: {
    config: [
      {
        reference: "round",
        levels: [
          {
            level: 0,
            format: LevelFormat.BULLET,
            text: "•",
            alignment: AlignmentType.LEFT,
            // Bullet at 11.4 pt from the margin, text at 19.9 pt, as in the reference.
            style: { paragraph: { indent: { left: pt(19.9), hanging: pt(8.5) } }, run: { font: FONT, color: TEXT } },
          },
        ],
      },
    ],
  },
  sections: [
    {
      properties: {
        page: {
          size: { width: PAGE_W, height: 16838 },
          margin: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN, header: 0, footer: 0 },
        },
      },
      children,
    },
  ],
});

const out = join(root, data.files.docx);
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, await Packer.toBuffer(doc));
console.log(`DOCX written to ${data.files.docx.replace(/\\/g, "/")}`);
