# SPEC: Portfolio Visual Redesign (Editorial / Engineering Notebook)

## Goal
Restyle the existing Angular portfolio with a distinctive editorial look without changing any content or data.

## Hard constraints
- Content is immutable: text, projects, links, images, dates, skills, section order, route names, component logic.
- PROTECTED FILES (never edit):
  - `src/app/cv-data.ts`
  - `src/app/cv-pdf-base64.ts`
  - `src/app/cv-download.service.ts`
  - `src/app/seo.service.ts`
  - `public/assets/profile.jpg`
- Allowed to edit: SCSS/CSS, presentational HTML structure, design tokens, fonts, decorative elements, small presentational classes.
- Work on branch `design/editorial-redesign`. Local commits only. No push, no merge. No secrets.

## Out of scope
Content or copy changes, new sections or pages, new dependencies (font packages only), backend, SEO/i18n changes, animations libraries.

## Design direction
Technical magazine / engineer's notebook: lots of whitespace, large serif headings, small monospace details, thin rules, asymmetric layout. Calm and confident.

## Tokens (single file, CSS variables; components may use only these)
| Token | Value |
|---|---|
| --color-bg | #F4F1EA |
| --color-surface | #EBE6DA |
| --color-ink | #14130F |
| --color-ink-muted | #5F5A50 |
| --color-accent | #D94F1E |
| --color-danger | #B3261E |
| --color-line | ink at 15% opacity |
| --space-* | multiples of 8px (8, 16, 24, 32, 48, 64, 96, 128) |
| --radius | 4px |
Optional dark theme (bg #14130F, ink #F4F1EA) via prefers-color-scheme.
The accent is used sparingly: links, hover states, small markers.

## Typography
- Headings: Fraunces (light to medium weights, large sizes)
- Body: IBM Plex Sans
- Details (dates, tech tags, section numbers, labels): JetBrains Mono, small, uppercase, slight letter-spacing
- Arabic text (if any): IBM Plex Sans Arabic, RTL respected
- Max 3 font families, max 6 weights in total, font-display: swap

## Layout per section (restyle only)
- Header: simple, thin bottom rule, small mono nav links
- Hero: large typographic statement of the name, role as a mono label, contact links as text with accent underline on hover
- Projects: list rows (mono index, large project name, mono tech list, year), accent underline and slight shift on hover. NOT equal cards.
- Skills: text groups under subheadings with thin dividers. No progress bars, no colored badges.
- Experience/Education: two columns (narrow mono date/place column, wide details column)
- Contact: large text with clear links
- Footer: one calm line
- Content container max ~1100px, asymmetric columns

## Forbidden
Purple or colorful gradients, glassmorphism, glow/neon, emoji icons, random blobs, grids of identical cards, Inter or system fonts as the only font, skill progress bars, heavy shadows, excessive animation.

## Motion
Subtle reveal on scroll (opacity + 8-12px translate, ~400ms) using CSS/IntersectionObserver. Respect prefers-reduced-motion.

## Quality requirements
- Mobile-first, works from 360px to large desktop, no horizontal scroll
- Contrast AA, visible focus states using the accent, keyboard navigation, semantic HTML (header, main, section, nav)
- No hardcoded colors or px values in component styles outside the tokens file

## Acceptance criteria (all must pass)
1. `git diff` of the protected content files is empty.
2. Routes and section order are unchanged.
3. `ng build`, `ng build --configuration production`, and `ng lint` pass.
4. A grep finds no hex colors or hardcoded spacing outside the tokens file.
5. No horizontal scroll at 360px, 768px and 1440px.
6. Text contrast meets WCAG AA (report the lowest ratio you checked).
7. Fonts: at most 3 families and 6 weights.
8. prefers-reduced-motion disables the reveal animation.
9. Screenshots at 360, 768 and 1440 (and dark if built) saved in docs/design/.
10. Final report lists changed files, evidence for criterion 1, decisions made, and anything not verified.

## Process
1. Survey: list sections, content files and how styles are organized (max 10 lines).
2. Plan: 4-5 small phases, no code. Wait for approval.
3. Phase A: tokens + fonts + base styles. Phase B: header/hero. Phase C: projects. Phase D: skills/experience/contact/footer. Phase E: motion + dark theme + polish.
4. After each phase: build, screenshot, self-critique as a professional designer (hierarchy, contrast, spacing), fix the top 3 issues.

## Open questions (agent must ask before assuming)
- Is the portfolio bilingual or RTL?
- Is there an existing logo or brand color that must stay?
- Are there pages beyond the home page?