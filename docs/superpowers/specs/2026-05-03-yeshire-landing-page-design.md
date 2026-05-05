# YesHire — One-page Marketing Site

**Date:** 2026-05-03
**Status:** Approved design, ready for implementation plan

## Goal

Single-page responsive marketing site for **YesHire**, an AI-powered job-exam platform that replaces resumes with skill-based exams. Audience: balanced — companies (buyers, ₹999/mo) and candidates (₹11/exam). Source content: 10-slide pitch deck (`YesHire_Presentation.pdf`).

Tagline: **"Say YES to the Right Fit."**
Subtitle: AI-powered Job Exam Platform — Prove your skill, top the leaderboard, get hired. NO RESUMES needed.

## Non-goals

- No backend, no forms that POST anywhere (CTAs are anchors / `mailto:` placeholders).
- No multi-page routing.
- No CMS — copy is hardcoded in HTML.
- No build step (no Vite/webpack/Tailwind/PostCSS) — vanilla HTML + CSS + JS only.
- No analytics/tracking.

## Tech stack

- **Single `index.html`** at project root.
- **Single `styles.css`** at project root.
- **Single `script.js`** at project root, ~50 lines: IntersectionObserver for scroll-reveals, count-up for stat numbers, mobile menu toggle. No frameworks.
- **Inline SVG** for the YesHire logo (the SVG the user supplied).
- **Google Fonts:** Plus Jakarta Sans (400, 500, 600, 700, 800).
- **No JS dependencies, no npm.** Open `index.html` in any browser and it works.

## Brand & visual system

| Token | Value | Usage |
|---|---|---|
| `--purple-900` | `#2A1B70` | Headings on dark, deep accents |
| `--purple-700` | `#502ACF` | Primary brand, buttons, logo |
| `--purple-500` | `#7B5FE0` | Hover, gradient stops |
| `--purple-100` | `#EDE7F8` | Section backgrounds, card fills |
| `--purple-50`  | `#F4F0FA` | Page background tint |
| `--red-500` | `#E94560` | Companies-pain accent (Problem section) |
| `--amber-500` | `#F59E0B` | Candidates-pain accent, highlights |
| `--green-500` | `#10B981` | Success checkmarks, "STRONG HIRE" |
| `--ink-900` | `#1F2937` | Body text |
| `--ink-500` | `#6B7280` | Subtext |
| `--white` | `#FFFFFF` | Cards on tinted bg |

Type scale (desktop): `h1 64px / h2 44px / h3 24px / body 16px / small 14px`. Mobile scales down ~70%.

Cards: rounded `16px`, soft shadow `0 4px 20px rgba(80,42,207,0.06)`, colored left border (3px) on role/benefit cards matching the deck.

## Page structure (top to bottom)

1. **Sticky nav** — logo (inline SVG, 36px tall) + links (`Features`, `How it works`, `Pricing`, `Compare`) + 2 CTAs (`For Companies`, `Get the App`). Mobile: hamburger toggles full-screen menu.
2. **Hero** — H1 "Say YES to the Right Fit." with `YES` colored `--purple-500`. Subtitle paragraph. 4 stat pills in a row (`₹999/mo Companies`, `₹11/exam Candidates`, `Every Role Not Just IT`, `Smart Exam AI Generated`). Dual CTA buttons. Background: 2–3 large soft purple blurred circles, slowly floating.
3. **The Problem** — 2 cards side-by-side. Left (red top-border): Companies — `500+ resumes`, `72% candidates don't match`, `₹25K+/mo for tools`, `36 days to hire`. Right (amber top-border): Candidates — `Zero access without brand college`, `₹50K broker fees`, `No way to prove non-coding skills`, `Weeks on ghost applications`.
4. **How YesHire Works** — 2 stacked rows. Row 1 "COMPANY" (5 steps with arrows): Sign up ₹999 → Enter role+exp+skills → Get auto-generated exam → Publish to candidates → View ranked results. Row 2 "CANDIDATE": Browse exams on app → Pay ₹11 via UPI → Take 45-min exam → Get instant score → Top scorer gets hired. Footer line: "No resume. No profile search. Filter by leaderboard. AI adapts exam to any role."
5. **Not Just Coders. Every Role.** — 3×3 grid of role cards: Developers, Managers, CTO/Architects, UI/UX Designers, QA/Testers, Teachers, Sales/BD, Business Analysts, HR/Recruiters. Each: inline-SVG icon (24px, simple line-style), title, exam type description. Colored left border alternating purple/amber/red. Footer line: "HackerRank = coders only. TestGorilla = limited non-tech. YesHire = every role."
6. **Why Candidates Love YesHire** — 3×3 grid of benefit cards with icons. (Just ₹11, Attempt Anytime 24hrs, No Fake Sick Leaves, Score = Application, Attempt From Anywhere, Instant Results, Level Playing Field, Build a Portfolio, Multiple Companies). Below grid: italicized testimonial quote in a tinted band.
7. **Why Companies Love YesHire** — 3×3 grid (Pre-Screened Leaderboard, Save 40+ Hours, ₹999 vs ₹25,000, Behavioral + Technical, Motivated Candidates, Every Role Covered, Free Publicity, Question Analytics, Deep Candidate View). Below: italicized pitch quote.
8. **Scoring & Behavioral Assessment** — 2 cards side-by-side. Left: "How Scoring Works" — list of MCQs/Coding/Scenarios/Prioritization/Case Study/Behavioral with point values. Right: "Behavioral Assessment" — 4 methods with green checkmarks (SJT, Forced-Choice Pairs, STAR Written Prompts, Role Trait Matching).
9. **What Companies See** — Mock leaderboard table (4 candidates: Priya, Rahul, Ankit, Neha with scores, columns: Rank, Candidate, Score, MCQ, Scenario, Behavioral, Time, Signal). Below: candidate detail card with animated horizontal progress bars (Technical 78%, Problem Solving 88%, Behavioral Fit 91%, Communication 82%) + "Behavioral Trait Profile" with 4 dual-ended bars (Planning↔Agility, Collaboration↔Independence, Diplomacy↔Directness, Detail-Oriented↔Big Picture).
10. **Pricing** — 3 plan cards: Starter ₹499/mo (5 postings), **Pro ₹999/mo (12 postings) — scaled +5% with "POPULAR" badge**, Elite ₹1999/mo (30 postings). Below: feature list strip "All plans include: AI exams • Ranked leaderboard • Behavioral insights • 24/7 access • Instant scoring".
11. **vs Competition** — 9-row × 6-col table. Columns: Feature / **YesHire (highlighted purple bg)** / Unstop / HackerRank / TestGorilla / Naukri. Rows from the deck.
12. **Final CTA band** — Full-width purple gradient band: "Ready to Say YES?" + dual CTAs.
13. **Footer** — Logo, 3 link columns (Product, Company, Legal — placeholder anchors), copyright.

## Animations

Implemented in `script.js` via a single `IntersectionObserver` that adds `.in-view` class when elements enter viewport. CSS handles the actual transitions.

- **Hero load:** title → subtitle → pills → CTAs fade up with 100ms stagger.
- **Floating orbs:** 3 absolutely-positioned blurred divs in hero, CSS `@keyframes float` (15–25s loops, different phases).
- **Section reveal:** every `<section>` and grid item gets `.reveal` class — translates `y: 24px → 0`, opacity `0 → 1`, 600ms ease, with stagger via CSS variable `--i` set inline.
- **Stat count-up:** elements with `data-count="500"` count from 0 to target over 1.2s when in view (small JS function).
- **Progress bars:** elements with `data-progress="78"` animate `width: 0 → 78%` over 1s when in view.
- **Hover:** cards lift `translateY(-4px)` + shadow grows; buttons scale `1.02` + shadow.
- **Smooth scroll:** `html { scroll-behavior: smooth; }` for anchor jumps.
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` disables all transforms/keyframes.

## Responsive

- **`< 640px` mobile:** all grids → 1 column. Nav collapses to hamburger. Hero pills wrap 2×2. How-it-works flow stacks vertically with down-arrows. Pricing cards stack. Competition table scrolls horizontally with `overflow-x: auto` and a subtle right-edge fade hint.
- **`640–1024px` tablet:** grids → 2 columns. Pricing 3-up still works. Side-by-side problem/scoring sections stack.
- **`> 1024px` desktop:** as designed (3-up grids, full table).

Max content width: `1200px` centered, `gutter: 24px` mobile / `48px` desktop.

## Accessibility

- Semantic HTML: `<header>`, `<nav>`, `<main>`, `<section>` with `aria-labelledby`, `<footer>`.
- Color contrast ≥ 4.5:1 for body, ≥ 3:1 for large text.
- Hamburger button: `aria-expanded`, `aria-controls`.
- Decorative SVGs: `aria-hidden="true"`. Logo SVG: `role="img"` + `<title>YesHire</title>`.
- Focus states: visible 2px purple outline on all interactive elements.
- Skip-to-content link.

## File layout

```
one-page/
├── index.html
├── styles.css
├── script.js
├── YesHire_Presentation.pdf       (already present)
└── docs/superpowers/specs/
    └── 2026-05-03-yeshire-landing-page-design.md
```

## Out of scope (explicit)

- Real form submissions, payment, app store links — placeholder `href="#"`.
- Dark mode.
- i18n.
- Image assets (we use inline SVG icons + CSS shapes only — no PNG/JPG dependency).
- Testing framework (visual QA only — manual browser check at 3 breakpoints).
