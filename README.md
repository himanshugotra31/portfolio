# Himanshu Gotra: Personal Portfolio

The personal website of **Himanshu Gotra**, an engineer working across AI, web and cloud systems. It's built with Next.js, TypeScript and Tailwind CSS.

Personal details live in **one config file**, `src/config/site.config.ts`. That covers your name, years of experience, contact links, résumé, photo, default theme, hero text, stats, SEO text, skills and the FDE projects. Longer copy lives in `src/content/`. Updating the site never requires editing components.

![Home page, dark theme](docs/screenshots/home-dark.jpg)

| Light theme | Mobile | Project write-up |
| --- | --- | --- |
| ![Light theme](docs/screenshots/home-light.jpg) | ![Mobile](docs/screenshots/mobile.jpg) | ![Project write-up](docs/screenshots/work-dark.jpg) |

## Contents

1. [Overview](#overview)
2. [Features](#features)
3. [Tech stack](#tech-stack)
4. [Running locally](#running-locally)
5. [Environment variables](#environment-variables)
6. [The config file](#the-config-file-srcconfigsiteconfigts)
7. [Default theme](#default-theme)
8. [Updating skills](#updating-skills)
9. [FDE projects](#fde-projects)
10. [Contact form email](#contact-form-email)
11. [Replacing the profile photo](#replacing-the-profile-photo)
12. [Resume](#resume)
13. [Footer year](#footer-year)
14. [Updating other content](#updating-other-content)
15. [Folder and file structure](#folder-and-file-structure)
16. [Scripts, testing and production build](#scripts-testing-and-production-build)
17. [Pushing to GitHub](#pushing-to-github)
18. [Deploying to Vercel](#deploying-to-vercel)
19. [Assumptions, known limitations and future improvements](#assumptions-known-limitations-and-future-improvements)
20. [Contributing and license](#contributing-and-license)

## Overview

The site is Himanshu's professional home on the web: a single page that a recruiter, hiring manager or client can read in a few minutes, plus a detail page for each project. It shows him as a versatile engineer rather than a specialist in one language. It's built around three points:

1. Enterprise backend and full stack experience (the number of years is set in the config).
2. Building scalable applications and integrating complex systems, such as APIs, CTI/VoIP and payments.
3. AI-powered features and forward deployed engineering.

The layout and interactions take inspiration from [aahil-khan.xyz](https://www.aahil-khan.xyz/). The visual identity, content and code are original.

## Features

- **One-page home:** Hero, About, Skills, Experience, Work, FDE & AI, Credentials and Contact. Smooth scrolling between sections, and the header highlights the section in view.
- **Project write-up pages** at `/work/<slug>`, generated from `src/content/projects.ts`. Each one has the problem, solution, features, an architecture diagram, the stack, links, and previous/next navigation.
- **FDE project pages** at `/fde/<slug>` (DocDrift and ReproBot), generated from `fdeProjects` in the config. Each one has the problem, a numbered "How it works" flow, where AI is and isn't used, what the customer gets, and the hard parts. They share the layout and navigation of the work pages.
- **Honest labelling:** concept projects carry a status badge and a note explaining what they are. Links that don't exist yet show as "coming soon".
- **Dark theme by default**, regardless of the visitor's OS setting, with a light toggle. A choice made with the toggle is remembered, and the right theme is applied before the first paint, so there's no flash. See [Default theme](#default-theme).
- **Experience switcher:** pick a role from the list to see its details. It works with the arrow keys, and each role has a shareable link such as `/#role-quadrafort`.
- **Contact form** with validation on both sides and spam protection (a hidden honeypot field plus rate limiting). It sends a clean HTML email with a plain-text fallback through **Resend** (see [Contact form email](#contact-form-email)). If Resend isn't set up or fails, it opens the visitor's email app with the message filled in.
- **Résumé download:** an ATS-friendly PDF on your reference résumé layout, built from the site's own content and served from `public/resume/`. It's offered in the header, the mobile menu and the Contact section; the Contact section also offers the editable Word version. See [Resume](#resume).
- **Footer year** that updates itself, calculated in Indian Standard Time. See [Footer year](#footer-year).
- **GitHub contribution heatmap:** built, but hidden until you switch it on.
- **SEO:** page titles and descriptions, Open Graph and Twitter preview tags (using your profile photo), `Person` structured data (JSON-LD), `sitemap.xml`, `robots.txt` and canonical URLs.
- **Accessibility:** a skip link, visible keyboard focus, labelled controls, a mobile menu that manages focus and closes with Escape, and support for reduced motion.
- **Responsive** from 320px wide, with a slide-out mobile menu and a back-to-top button.

## Tech stack

| Area | Package (version in `package.json`) | Purpose |
| --- | --- | --- |
| Framework | `next` 16 (App Router) | Routing, pre-rendering, API route, image optimisation |
| UI | `react`, `react-dom` 19 | Components |
| Language | `typescript` 6 | Type checking, including the config and content files |
| Styling | `tailwindcss` 4, `@tailwindcss/postcss`, `postcss` | Utility CSS. Design tokens are CSS variables in `globals.css`. |
| Motion | `framer-motion`, `lenis` | Hero load sequence, panel and menu transitions, smooth scrolling |
| Theme | `next-themes` | Dark/light switching without a flash |
| Forms | `react-hook-form`, `zod`, `@hookform/resolvers` | One validation schema shared by the form and the API |
| Email | `resend` | Sends contact form messages |
| Icons | `lucide-react` | UI icons. GitHub and LinkedIn logos are inline SVGs in `icons.tsx`. |
| Fonts | `@fontsource-variable/bricolage-grotesque`, `@fontsource/ibm-plex-sans` | Bundled with the site, so there are no Google Fonts requests |
| Server guard | `server-only` | Keeps the GitHub fetching code out of the browser bundle |
| Linting | `eslint` 9, `eslint-config-next`, `@eslint/eslintrc` | Code checks |
| Résumé | `docx`, `tsx` (dev), Python 3 + ReportLab | Generate the Word and PDF résumé from the site content (`npm run resume`) |

## Running locally

**Prerequisites:** Node.js **20.9 or newer** (Next.js 16 requires it; the current LTS is recommended) and npm 10+. Python 3 with ReportLab is only needed to regenerate the résumé PDF.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. Pages reload automatically when you save a file.

> **Windows tip:** if `npm install` reports errors about missing binaries (for example `@next/swc` or `lightningcss`), delete the `node_modules` folder and `package-lock.json`, then run `npm install` again.

## Environment variables

Copy `.env.example` to `.env.local` and fill in the values you need. Every variable is optional: without them, the site still runs, and the contact form falls back to opening the visitor's email app.

```bash
copy .env.example .env.local    # Windows
cp .env.example .env.local      # macOS / Linux
```

| Variable | What it does |
| --- | --- |
| `RESEND_API_KEY` | Turns on email sending from the contact form. |
| `CONTACT_TO_EMAIL` | The inbox that receives contact messages, for example `himanshugotra234@gmail.com`. Separate several addresses with commas. If empty, `site.email` from the config is used. |
| `CONTACT_FROM_EMAIL` | The sender shown in your inbox, written as `Name <address>`, for example `Himanshu Gotra - Portfolio <onboarding@resend.dev>`. Keep the `onboarding@resend.dev` address until you verify your own domain in Resend. If empty, that same test sender is used. |
| `NEXT_PUBLIC_SITE_URL` | Your public address, for example `https://himanshugotra.dev`. Used in canonical links, link previews and the sitemap. |
| `GITHUB_TOKEN` | Optional, for the GitHub heatmap. Not needed for public contributions. |

**Security:** `.env.local` is ignored by git. `.env.example` is committed, so **never put a real key in it**. If a key ever lands in a committed file, create a new key in Resend and delete the old one.

**Setting up Resend:** create an account at [resend.com](https://resend.com), go to **API Keys → Create**, and paste the key into `RESEND_API_KEY` in `.env.local`. With the `onboarding@resend.dev` sender, Resend only delivers to the email address that owns the account, which is fine for testing. Before going live, verify a domain under **Domains** and set `CONTACT_FROM_EMAIL` to an address on it. Restart `npm run dev` after changing any `.env.local` value.

## The config file: `src/config/site.config.ts`

**This is the file to edit to change your personal details.** Every value below is used across the site; none of them are typed into components.

### `experienceYears` (top of the file)

| Variable | Current value | What it controls |
| --- | --- | --- |
| `experienceYears` | `4` | The single source for years of experience. It feeds `experience.years` (`4`), `experience.short` (`"4+"`) and `experience.label` (`"4+ years"`). These appear in the hero footnote, the About paragraph, the About stats and the SEO description. To change them, edit the number, for example `const experienceYears = 5;`. |

### `site`: personal details, contact, links, files and toggles

| Variable | What it controls |
| --- | --- |
| `site.name` | Your full name: hero heading, page titles, footer, structured data. The first word goes on the first hero line and the rest on the second. |
| `site.initials` | The logo badge in the header. |
| `site.title` | Your headline role ("Full Stack Engineer"): page titles, footer, structured data. |
| `site.currentRole` | Current job title: hero footnote, About stats, Experience. |
| `site.currentCompany` | Current employer: hero footnote, About stats, Experience, structured data. |
| `site.degree`, `site.university` | Education, in the About stats, Credentials and structured data. |
| `site.location` | The location in the hero, About stats and footer, and on the current role. |
| `site.city`, `site.countryCode` | Your location for search engines (structured data, keywords). |
| `site.email` | Email links, the contact form fallback, the mobile menu, and the default inbox for contact messages. |
| `site.phone` | Phone number shown in Contact. The clickable link `site.phoneHref` is built from it automatically. |
| `site.linkedin`, `site.github` | Social links in Contact and structured data. |
| `site.githubUsername` | The account used for the GitHub heatmap. |
| `site.resume.path` | URL of the résumé PDF: `/resume/Himanshu-Gotra-Resume.pdf`, which is the file `public/resume/Himanshu-Gotra-Resume.pdf`. Every "Résumé" download button uses it. See [Resume](#resume). |
| `site.resume.downloadName` | The file name visitors' browsers save the PDF as. |
| `site.resume.docxPath` | URL of the Word copy: `/resume/Himanshu-Gotra-Resume.docx`. Shown as "Résumé (Word)" in the Contact section. Set it to `""` to hide that link. |
| `site.resume.docxDownloadName` | The file name visitors' browsers save the Word copy as. |
| `site.photo.src`, `.width`, `.height`, `.alt` | The profile photo, its real size in pixels, and its description for screen readers. It's also the image in link previews. |
| `site.defaultTheme` | `"dark"` or `"light"`: the theme a visitor sees on their first visit. See [Default theme](#default-theme). |
| `site.features.showGithub` | `true` shows the GitHub heatmap under Work. `false` hides it (the current setting). |

### `hero`: the first screen

| Variable | What it controls |
| --- | --- |
| `hero.heading` | The line under your name ("Engineer across AI, Web, and Cloud Systems"). |
| `hero.body` | The paragraph under it. |
| `hero.footnote` | The small line at the bottom of the hero. It's built from `currentRole`, `currentCompany` and the experience label. |
| `hero.primaryCta`, `hero.secondaryCta` | Button text (`label`) and target (`href`, a section id such as `#work`). |

### `stats`: the facts list under the photo in About

An array of `{ label, value }` rows. Add, remove or reorder them freely. For example, to add a row:

```ts
{ label: "Languages", value: "English, Hindi" },
```

### `seo`: search results and link previews

| Variable | What it controls |
| --- | --- |
| `seo.title` | The browser tab and search result title on the home page (`Himanshu Gotra \| Full Stack Engineer`). |
| `seo.titleTemplate` | The title pattern for other pages. `%s` is replaced by the page name. |
| `seo.description` | The search result snippet and link preview text. It includes the experience label automatically. |
| `seo.keywords` | The keywords meta tag. |
| `seo.locale` | The Open Graph locale (`en_IN`). |

The public site address isn't in this file. It's the `NEXT_PUBLIC_SITE_URL` environment variable (see above).

### `nav`: navigation links

An array of `{ label, href }` for the header, mobile menu and footer. Each `href` must match a section `id` on the home page: `#about`, `#skills`, `#experience`, `#work`, `#fde` or `#contact`. There's also a `#credentials` section, which isn't in the nav by default.

### `skills`

See [Updating skills](#updating-skills).

### `fdeProjects`

The projects in the FDE & AI section and their detail pages. See [FDE projects](#fde-projects).

## Default theme

The site opens in the **dark theme** for every first-time visitor, even if their operating system is set to light mode.

- **To change the default:** in `src/config/site.config.ts`, set `site.defaultTheme` to `"light"` or `"dark"`.
- **Saved choice:** when a visitor uses the sun/moon toggle, their choice is saved in their browser (`localStorage`, key `theme`) and used on every later visit instead of the default.
- **No flash:** the page HTML is sent with the default theme already applied, and a tiny script in the page `<head>` (in `src/app/layout.tsx`) applies a saved choice before anything is drawn. The theme logic lives in `src/components/providers/theme-provider.tsx` (next-themes). If you change the storage key there, change it in `layout.tsx` too.
- **Colors** for both themes are in `src/app/globals.css`: light in `:root`, dark in `.dark`.

## Updating skills

Skills are the `skills` array at the bottom of `src/config/site.config.ts`. Each object is one row in the Skills section, in the order shown:

```ts
{
  title: "Backend",                                    // row heading
  description: "Where most of my professional work lives.", // line under the heading
  badge: "Learning",                                   // optional
  items: ["PHP", "CodeIgniter", "Laravel"],            // the skill chips
}
```

The page renders from this array automatically. You never need to edit HTML or components.

- **Add a skill:** add a string to a category's `items`, for example `items: ["PHP", "CodeIgniter", "Go"]`.
- **Remove or reorder skills:** delete or move strings in `items`.
- **Add a category (a new row):** add a new object to the array where you want it to appear:
  ```ts
  {
    title: "Mobile",
    description: "Apps I build for phones.",
    items: ["React Native", "Expo"],
  },
  ```
- **Add a badge:** add `badge: "Learning"` (or any short text) to a category. The badge appears next to the title, and that row's skills get a dashed outline to show they're developing. Delete the `badge` line to make the row standard again.

Save the file and the page updates. Run `npm run typecheck` if you want to confirm there are no typos, such as a missing comma.

## FDE projects

The "Project concepts" cards in the FDE & AI section, and their **Read more** pages at `/fde/<slug>`, are generated from the `fdeProjects` array at the bottom of `src/config/site.config.ts`. There are two: **DocDrift** (`/fde/docdrift`) and **ReproBot** (`/fde/reprobot`). Both have the status `"Concept"`, because neither is built yet.

Each project object has these fields:

| Field | Shown as |
| --- | --- |
| `slug` | The page address: `/fde/<slug>`. Lowercase letters and hyphens only. |
| `name`, `tagline` | Card and page title, and the line under it. |
| `summary` | Card text, the page intro, and the search/link preview description. |
| `status` | The badge: `"Concept"`, `"In progress"` or `"Shipped"`. Anything other than `"Shipped"` also shows a note on the page explaining the status. |
| `connectsTo` | "Connects to" tags on the card and page. |
| `problem.intro`, `problem.points`, `problem.closing` | "The problem": an opening paragraph, an optional bullet list, then closing paragraphs. |
| `howItWorks` | "How it works" as a numbered flow. Each step is `{ title, detail }`. |
| `aiSplit.rules`, `aiSplit.ai` | "Where AI is used, and where it isn't", as two side-by-side lists. |
| `customerGets` | "What the customer gets". |
| `hardParts` | "The hard parts". Each item is `{ title?, detail }`; the title is optional and shown in bold. |
| `links` (optional) | `{ github, live }`. They replace the "coming soon" placeholders. |

In any text, wrap code names in backticks (for example `` `customer_id` ``) to show them as inline code.

- **Edit a project:** change the text and save. The card and the page both update.
- **Add a project:** copy one object in the array, give it a new `slug`, and fill in the fields. The page, its title and preview tags, its sitemap entry and the previous/next links are created automatically.
- **Remove a project:** delete its object. Its page and sitemap entry go with it.
- **Change the section heading or intro above the cards:** edit `projectsHeading` and `projectsIntro` in `src/content/fde.ts`.

The page template is `src/app/fde/[slug]/page.tsx`. It shares its building blocks with the work pages (`src/components/work/detail-parts.tsx`): the status note, links, previous/next cards and back link. Each page has a "FDE projects" link in the header and a "Back to FDE projects" link at the bottom, and both return to the FDE section of the home page.

## Contact form email

When someone submits the contact form, `src/app/api/contact/route.ts` validates the message and sends it with Resend. **The email template is `src/lib/email/contact-email.ts`.** Edit that file to change how inquiries look in your inbox.

- **What you receive:** an HTML email with a "New portfolio inquiry" header, a details block (name, email as a clickable link, the date and time received in IST, and the subject if the visitor gave one), then the message in its own block with line breaks kept. A plain-text version is included for email apps that don't show HTML.
- **Subject:** `New Portfolio Inquiry from <name>`, plus `: <subject>` when the visitor entered one.
- **Replying:** the email's reply-to address is the visitor's, so pressing Reply in Gmail answers them directly.
- **Design:** inline CSS and table layout only (what Gmail supports). It's a single column up to 560px wide and works on phones. The colors are chosen so Gmail's automatic dark mode keeps everything readable.
- **Safety:** everything the visitor typed is HTML-escaped before it goes into the email. Line breaks are stripped from the name and email before they're used in the subject or reply-to header, so nobody can add email headers.
- **Validation** (`src/lib/contact-schema.ts`, used by both the form and the API): name 2 to 100 characters, a valid email up to 254 characters, an optional subject up to 150, and a message of 20 to 5,000 characters.
- **Spam protection:** a hidden "company" field that only bots fill in (the API pretends to succeed and sends nothing), plus a limit of 5 messages per 10 minutes per IP address.
- **Errors:** if Resend rejects the email or can't be reached, the details are logged on the server, and the visitor sees a plain message while their email app opens with the message filled in. If `RESEND_API_KEY` isn't set, the form goes straight to that fallback.
- **Settings:** `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` (see [Environment variables](#environment-variables)).

## Replacing the profile photo

1. Put the new image in `public/images/`. A square or portrait photo, at least 800 × 800 pixels, works best. PNG, JPG and WebP are all fine.
2. In `src/config/site.config.ts`, update `site.photo`:
   ```ts
   photo: {
     src: "/images/your-new-photo.png", // path inside public/, starting with "/"
     width: 1254,                        // the image's real width in pixels
     height: 1254,                       // the image's real height in pixels
     alt: "Portrait of Himanshu Gotra",
   },
   ```
   To find the size on Windows, right-click the file → **Properties → Details**.
3. Delete the old image from `public/images/` so it isn't deployed.
4. Run `npm run dev` and check the About section. To check the link preview image, open `/images/your-new-photo.png` in the browser.

Next.js resizes the photo and converts it to modern formats automatically, so a large original is fine.

## Resume

### Where the files live

Both résumé files live in **one place**, `public/resume/`. There are no other copies.

| File | URL on the site | Used by |
| --- | --- | --- |
| `public/resume/Himanshu-Gotra-Resume.pdf` | `/resume/Himanshu-Gotra-Resume.pdf` | Every "Résumé" download button (`site.resume.path`) |
| `public/resume/Himanshu-Gotra-Resume.docx` | `/resume/Himanshu-Gotra-Resume.docx` | The "Résumé (Word)" link in Contact (`site.resume.docxPath`) |

Next.js serves everything in `public/` from the site root, which is why the file `public/resume/x.pdf` has the URL `/resume/x.pdf`. Both links use the `download` attribute, so visitors save them as `Himanshu-Gotra-Resume.pdf` / `.docx` (`site.resume.downloadName` / `docxDownloadName`).

The generator scripts are in `scripts/resume/`:

| File | Purpose |
| --- | --- |
| `resume-data.ts` | Collects the résumé content from the site and writes `scripts/resume/resume.json` (git-ignored) |
| `build-docx.mjs` | Builds the Word file from `resume.json` (docx library) |
| `build-pdf.py` | Builds the PDF from `resume.json` (Python ReportLab) |

### Layout: the reference template

Both files follow your reference résumé:

- **Section order and headings:** Professional Summary, Technical Skills, Professional Experience, Key Projects, Education, Certifications & Recognition.
- **Page and type:** A4 with 29.8 pt margins, Arial, dark navy-purple text (`#1C033C`). The name is centred at about 25 pt, and section headings are 14.35 pt over a thin rule.
- **Body text:** 10 pt on 12 pt lines, justified, with round bullets indented like the reference.
- **Dates:** right-aligned on the employer and school lines, with the role in italics underneath.

Three things differ from the reference on purpose:

1. **No contact icons.** The reference's envelope, phone and LinkedIn icons are an icon font. They aren't ATS friendly, and they turn into stray characters when the text is extracted. The contact details are plain text, with GitHub and location on a second centred line.
2. **"Key Projects"** instead of "Key Projects & Technical Achievements", because every project on the site is a concept, not a delivered achievement. Each one is marked "(Concept)".
3. **Real spaces between words.** The reference PDF was made with LaTeX and its text extracts with no spaces ("HimanshuGotra"), which hurts ATS parsing. These files extract cleanly.

**Fonts:** the Word file uses Arial. The PDF embeds real Arial when the machine generating it has it (on Windows, `C:\Windows\Fonts\arial.ttf`). Otherwise it uses Liberation Sans, which has identical letter widths, and then Helvetica. The copy in the project was generated with Liberation Sans. Running `npm run resume` on Windows switches it to real Arial.

### Where the content comes from

Everything is read from the website, so the résumé and the site can't disagree:

| Résumé part | Source |
| --- | --- |
| Name, email, phone, LinkedIn, GitHub, location | `site` in `src/config/site.config.ts` |
| Professional Summary | `site.title`, `hero.heading` ("Engineer across AI, Web, and Cloud Systems"), the About facts and `experience.label` (4+ years), condensed in `resume-data.ts` |
| Technical Skills (with the "Learning" label) | `skills` in the config: every category and item |
| Professional Experience | `src/content/experience.ts`: employer, role, location, dates and all highlights |
| Key Projects | `fdeProjects` in the config (DocDrift, ReproBot) and `src/content/projects.ts` (CommerceFlow, AgentConnect, InfraPulse), each marked "(Concept)" |
| Education, Certifications & Recognition | `src/content/credentials.ts` |

The only wording written in `resume-data.ts` is the condensed summary and the project bullets. They restate facts from the project pages as action-verb bullets, and the "Key challenge" bullets come from each project's hard parts. If you change those pages, update the bullets as well.

### Regenerating after a content change

```bash
npm run resume
```

| Command | What it does |
| --- | --- |
| `npm run resume:data` | Reads the config and content files and writes `scripts/resume/resume.json` |
| `npm run resume:docx` | Builds `public/resume/Himanshu-Gotra-Resume.docx` |
| `npm run resume:pdf` | Builds `public/resume/Himanshu-Gotra-Resume.pdf` |

`resume:pdf` needs **Python 3** with ReportLab (`pip install reportlab`). On Windows, if `python` isn't found, run `py scripts/resume/build-pdf.py`. The résumé is currently two pages; if new content changes that, check that no heading is left alone at the bottom of page 1.

**Keep the .docx and .pdf in sync with the site.** Both are built from the same data, so regenerate them together with `npm run resume` whenever you change your details, skills, experience or projects. If you edit the Word file by hand, export it to PDF from Word too. Otherwise the two files drift apart, and the site no longer matches either of them.

### Replacing the files with a hand-made résumé

1. Save your résumé as PDF, and as Word if you want to offer that too.
2. **Same file names (simplest):** name them `Himanshu-Gotra-Resume.pdf` and `Himanshu-Gotra-Resume.docx` and put them in `public/resume/`, replacing the current files. No code changes are needed.
3. **Different file names:** put them in `public/resume/` (avoid spaces in names), then change `site.resume.path` and `site.resume.docxPath` in `src/config/site.config.ts` to match, for example `"/resume/Himanshu_Gotra_CV.pdf"`. Delete the old files so there's only one copy. To stop offering a Word version, set `docxPath: ""`.
4. Don't run `npm run resume` after replacing the files by hand: it would overwrite them with generated ones.

### Verifying the download

1. Run `npm run build`, then `npm start` (or just `npm run dev`).
2. Open <http://localhost:3000/resume/Himanshu-Gotra-Resume.pdf> (or your `site.resume.path`). The résumé should open, not a 404 page. Do the same for the `.docx` URL.
3. Click **Résumé** in the header, **Download résumé** in the mobile menu, and **Résumé** and **Résumé (Word)** in the Contact section. Each should download the right file with the expected name.
4. After deploying, repeat step 2 on your live site. If you see an old version, do a hard refresh with Ctrl+F5.

## Footer year

The footer reads "© <year> <name>". The name is `site.name` from the config, and the year is never typed in by hand:

- It's calculated in **Indian Standard Time** (`Asia/Kolkata`), not the visitor's time zone, using `istYear()` in `src/lib/date.ts`. On 1 January IST, every visitor sees the new year, wherever they are.
- **When the site is built**, the server works out the year, so it's in the HTML and shows on first paint.
- **When the page loads**, `src/components/layout/current-year.tsx` recalculates it in the browser. A page built in December therefore shows the new year in January without a rebuild.

To use a different time zone, change `SITE_TIME_ZONE` in `src/lib/date.ts`. The contact email's "Received" time uses the same setting.

Other years in the project are real dates and are meant to stay fixed: your degree (2019 to 2023), the start of your current role (Mar 2023) and each project's `year`.

## Updating other content

Longer copy lives in `src/content/`. Each file is plain data with comments.

| What you want to change | File | Notes |
| --- | --- | --- |
| Name, role, years, contact, links, résumé paths, photo, default theme, hero, stats, SEO, nav, skills, FDE projects | `src/config/site.config.ts` | See [The config file](#the-config-file-srcconfigsiteconfigts). |
| About heading, paragraphs and "What I work on" areas | `src/content/profile.ts` | Use `${experience.label}` in text to show the years from the config. |
| Experience | `src/content/experience.ts` | Each role has an `id` (used in the link), `organization`, `title`, optional `period` and `location`, `kind`, `summary`, `highlights` and an optional `stack`. Leave `period` out rather than guessing dates. Roles appear newest first. |
| Projects | `src/content/projects.ts` | See below. |
| FDE & AI section text | `src/content/fde.ts` | The section intro, the approach steps, the heading and intro above the project cards, and the "Currently exploring" topics. |
| FDE projects (cards and `/fde/<slug>` pages) | `src/config/site.config.ts` → `fdeProjects` | See [FDE projects](#fde-projects). |
| Contact email layout | `src/lib/email/contact-email.ts` | See [Contact form email](#contact-form-email). |
| Education, certifications, mentoring | `src/content/credentials.ts` | Three arrays of `{ title, issuer, detail?, period? }`. |
| Contact links | `src/config/site.config.ts` | `site.email`, `site.phone`, `site.linkedin`, `site.github`. |
| Contact section heading and text | `src/components/sections/contact.tsx` | The only section with copy inside its component. |
| SEO title, description, keywords | `src/config/site.config.ts` → `seo` | Each project page (`/work/…` and `/fde/…`) builds its title, description and link preview from the project's `name`, `tagline` and `summary`. The preview image is the profile photo (`src/lib/seo.ts`). |
| Colors and fonts | `src/app/globals.css` | Light theme in `:root`, dark theme in `.dark`. |

### Projects

Each object in `src/content/projects.ts` becomes a card under Work and a page at `/work/<slug>`.

- **Add a project:** copy an existing object, give it a unique `slug` (lowercase, hyphens only), and fill in the fields. The page and sitemap entry are created automatically.
- **Turn a concept into a real project:** set `status` to `"Shipped"` or `"In progress"`. Update the text, `stack` and `architecture`. Add `links.github` and/or `links.live`. Optionally add screenshots to `public/images/projects/` and list them as `screenshots: [{ src: "/images/projects/name.png", alt: "…" }]`. Once no projects are concepts, the "These are concept projects" note under Work disappears on its own.
- **Architecture diagram:** `architecture` is a list of layers (left to right), each with a list of nodes. `architectureNotes` are the bullet points under "Architecture".

## Folder and file structure

```
portfolio/
├── .env.example                 Template for environment variables (no real values; committed)
├── .gitignore                   Files git should not track (node_modules, builds, .env files, OS files)
├── README.md                    This document
├── eslint.config.mjs            ESLint rules (Next.js recommended + TypeScript)
├── next.config.ts               Next.js settings (strict mode, AVIF/WebP image formats)
├── package.json                 Dependencies, npm scripts and the required Node version
├── package-lock.json            Exact dependency versions for repeatable installs
├── postcss.config.mjs           Connects Tailwind CSS to the build
├── tsconfig.json                TypeScript settings and the "@/..." import alias for src/
├── docs/
│   └── screenshots/             Images used in this README (not part of the site)
├── public/                      Files served as-is from the site root
│   ├── resume/
│   │   ├── Himanshu-Gotra-Resume.pdf        Résumé PDF, the only copy (download buttons)
│   │   └── Himanshu-Gotra-Resume.docx       Résumé Word version, the only copy (Contact link)
│   └── images/
│       ├── himanshu-gotra-profile-photo.png Profile photo (About section and link previews)
│       └── projects/                        Put project screenshots here (empty for now)
├── scripts/
│   └── resume/
│       ├── resume-data.ts       Collects résumé content from the config and content files into resume.json
│       ├── build-docx.mjs       Builds public/resume/…docx on the reference layout
│       └── build-pdf.py         Builds public/resume/…pdf on the reference layout (needs Python + ReportLab)
└── src/
    ├── config/
    │   └── site.config.ts       ★ Central config: personal details, years, links, résumé, photo, default theme, hero, stats, SEO, nav, skills, FDE projects
    ├── content/
    │   ├── profile.ts           About heading, paragraphs and focus areas
    │   ├── experience.ts        Roles shown in the Experience switcher
    │   ├── projects.ts          Projects and their write-ups (creates /work/<slug> pages)
    │   ├── fde.ts               FDE & AI section text: intro, approach steps, project-cards heading, topics
    │   ├── credentials.ts       Education, certifications, mentoring and teaching
    │   └── types.ts             TypeScript shapes for all config and content data
    ├── app/                     Routes (Next.js App Router)
    │   ├── layout.tsx           Page shell: fonts, metadata, link previews, JSON-LD, default theme and no-flash script, smooth scroll
    │   ├── page.tsx             Home page: puts the sections in order
    │   ├── globals.css          Design tokens (colors, fonts) for both themes, plus base styles
    │   ├── icon.svg             Browser tab icon (HG monogram)
    │   ├── not-found.tsx        404 page
    │   ├── robots.ts            Generates /robots.txt
    │   ├── sitemap.ts           Generates /sitemap.xml (home, every /work and /fde page)
    │   ├── work/[slug]/page.tsx Work project write-up page template
    │   ├── fde/[slug]/page.tsx  FDE project "Read more" page template
    │   └── api/contact/route.ts Contact form endpoint: validates, rate-limits, sends with Resend
    ├── components/
    │   ├── layout/
    │   │   ├── header.tsx       Sticky header, active-section highlight, theme toggle, résumé button, mobile menu
    │   │   ├── footer.tsx       Footer with name, links and copyright
    │   │   ├── current-year.tsx Footer year in IST, refreshed in the browser
    │   │   └── back-to-top.tsx  Floating back-to-top button
    │   ├── providers/
    │   │   ├── theme-provider.tsx  Theme switching and saved choice (next-themes); default from the config
    │   │   └── smooth-scroll.tsx   Lenis smooth scrolling (off for reduced motion)
    │   ├── sections/            One component per home-page section
    │   │   ├── hero.tsx         Name, hero heading and body, buttons, pointer-following glow
    │   │   ├── about.tsx        Photo, stats, About copy, "What I work on"
    │   │   ├── skills.tsx       Renders the skills array from the config
    │   │   ├── experience.tsx   Role list/detail switcher
    │   │   ├── work.tsx         Project cards (and the GitHub heatmap when enabled)
    │   │   ├── fde.tsx          FDE & AI section, including the project cards
    │   │   ├── credentials.tsx  Education, certifications, mentoring
    │   │   ├── contact.tsx      Contact details and links
    │   │   └── contact-form.tsx Contact form with validation and email-app fallback
    │   ├── ui/
    │   │   ├── button.tsx       Button and link-button styles
    │   │   ├── icons.tsx        GitHub and LinkedIn logos
    │   │   ├── section.tsx      Shared section wrapper (label + heading)
    │   │   ├── rich-text.tsx    Shows config text with `backticks` as inline code
    │   │   ├── status-badge.tsx "Concept project" / "In progress" / "Shipped" badge
    │   │   ├── tag.tsx          Small tags used for tech stacks
    │   │   └── theme-toggle.tsx Sun/moon theme button
    │   └── work/
    │       ├── architecture-diagram.tsx  Draws a project's architecture from data
    │       ├── detail-parts.tsx          Shared detail-page parts: status note, links, prev/next, back link
    │       ├── flow-steps.tsx            Numbered "How it works" flow on FDE pages
    │       └── github-activity.tsx       GitHub contribution heatmap
    ├── lib/
    │   ├── email/
    │   │   └── contact-email.ts Contact email template: HTML + plain text, escaping, IST timestamp
    │   ├── contact-schema.ts    Contact form validation rules (shared by the form and the API)
    │   ├── date.ts              Site time zone (IST) and the istYear() helper
    │   ├── github.ts            Fetches and parses GitHub contributions (server only, cached daily)
    │   ├── seo.ts               Link-preview image used by every page
    │   └── utils.ts             Class-name helper and the site URL
    └── types/
        └── css.d.ts             Lets TypeScript accept CSS imports
```

Next.js generates `.next/` (the build output), `node_modules/` (installed packages) and `next-env.d.ts`. All three are git-ignored.

## Scripts, testing and production build

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server at <http://localhost:3000> with hot reload |
| `npm run build` | Production build (also type-checks) |
| `npm start` | Serves the production build (run `npm run build` first) |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check without building |
| `npm run resume` | Regenerates the résumé (.docx and .pdf) from the site content. See [Resume](#resume). |

There's no automated test suite. Before you commit or deploy, run:

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

Then check in the browser:

- `/`, `/work/commerceflow`, `/work/agentconnect`, `/work/infrapulse`, `/fde/docdrift`, `/fde/reprobot` (on the detail pages, try the header back link, Previous/Next and the bottom back link)
- A made-up address such as `/abc` (it should show the 404 page)
- `/sitemap.xml`, `/robots.txt`, `/resume/Himanshu-Gotra-Resume.pdf` and `/resume/Himanshu-Gotra-Resume.docx`
- That the first visit opens in dark (try a private window), then the theme toggle, the mobile menu (make the window narrow), the Experience switcher, and the contact form (submit it empty to see the validation messages)

## Pushing to GitHub

The `.gitignore` already keeps out `node_modules`, build output, `.env.local` and OS/editor files. The photo, `public/resume/` with both résumé files, and `.env.example` are included. The generated `scripts/resume/resume.json` is ignored, because `npm run resume` rebuilds it.

1. Create an empty repository on GitHub (no README or .gitignore), for example `portfolio`.
2. In the project folder, run:

```bash
git init
git add .
git commit -m "Initial commit: portfolio site"
git branch -M main
git remote add origin https://github.com/himanshugotra31/portfolio.git
git push -u origin main
```

Before your first commit, run `git status` and make sure `.env.local` is **not** listed. For later changes:

```bash
git add .
git commit -m "Describe the change"
git push
```

## Deploying to Vercel

1. Push the project to GitHub (see above).
2. On [vercel.com](https://vercel.com), choose **Add New → Project** and import the repository. Vercel detects Next.js; keep the default settings.
3. Under **Environment Variables**, add the values from your `.env.local`, and set `NEXT_PUBLIC_SITE_URL` to your production address.
4. Deploy. From then on, every push to `main` redeploys the site automatically.
5. Optionally, add a custom domain under **Settings → Domains**, then update `NEXT_PUBLIC_SITE_URL` to match and redeploy.

## Assumptions, known limitations and future improvements

**Assumptions**

- The three projects under Work (CommerceFlow, AgentConnect, InfraPulse) and the two FDE projects (DocDrift, ReproBot) are **concepts**: designed, not built. They're labelled that way on the site, and no metrics, customers or results are claimed.
- Skills in a row with a badge (currently "AI & forward deployed") are developing skills, not long professional experience.
- No measurable results are shown, because none were provided in a verifiable form. Add them to `highlights` in `experience.ts` when you have them.

**Known limitations**

- **The résumé contains only what the site contains.** It has no measurable results, no education months or coursework, no dates for the mentoring and teaching roles, and no certification dates, because the site doesn't have them yet. Add them to the content files, then run `npm run resume`.
- **The contact form rate limit is per server instance**, held in memory. On Vercel each instance keeps its own count, so it's basic protection, not a hard limit. Resend's own limits also apply.
- **Without `RESEND_API_KEY`**, the form can't send email itself and opens the visitor's email app instead.
- **Email dark mode:** Gmail re-colours emails in dark mode by its own rules. The template was checked with a simulation of that, but every email app differs slightly.
- **The GitHub heatmap is off** (`showGithub: false`). Without `GITHUB_TOKEN`, it reads GitHub's public contributions calendar, an unofficial source that could change format. If that happens, the heatmap hides itself and the page still works. Adding a token switches it to GitHub's official API.
- **The "Contact" section heading and text** are written inside `contact.tsx`, not in the config.
- **There are no automated tests.** Checks are lint, typecheck, build, and the manual list above.
- **`eslint-config-next` is on version 15** while Next.js is on 16. It works, but you can upgrade it to match.

**Future improvements**

- Replace the concept projects with real work, including screenshots and links. Move an FDE project to `"In progress"` once you start building it.
- Turn on the GitHub heatmap once there's activity.
- Design a link preview image (1200 × 630) instead of using the profile photo.
- Add privacy-friendly analytics, such as Vercel Analytics.
- Add a short writing or notes section.
- Add the "canvas" style interactive page from the reference site.

## Contributing and license

This is a personal site, but suggestions are welcome through issues or pull requests.

- Put personal details in `src/config/site.config.ts` and longer copy in `src/content/`. Don't hard-code them in components.
- Use the color tokens (`text-muted`, `border-line`, `bg-surface`…) rather than raw hex values.
- Components are Server Components by default. Add `"use client"` only when something needs state or browser APIs.
- Run `npm run lint`, `npm run typecheck` and `npm run build` before opening a pull request.

**License:** the code is available for reference. The personal content (text, photo and résumé) belongs to Himanshu Gotra and may not be reused without permission.
