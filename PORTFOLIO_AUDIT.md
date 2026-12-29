# Portfolio Audit — haytham-saba.vercel.app

**Read-only audit.** No source files were changed to produce this document. Verified against the working tree at commit `11748b4` (clean, `master`), by reading every file in `src/`, running `npm run build`, running the dev server, and auditing it live with Lighthouse + manual breakpoint screenshots (375 / 768 / 1280 / 1920). File:line references point to real lines. Findings below are left as originally written (including file:line references, which may have shifted slightly since); fixed items are marked **✅ Fixed** inline rather than rewritten, so this stays a record of what was wrong, not just what's left.

---

## Progress Since Audit

The sections below (everything from "Status after Round 2" onward) are the **original audit, left untouched as a historical record**. This section is new: it covers work done *after* the audit's last edit (commit `64308ce`), verified against `git log 64308ce..HEAD` (26 commits, all on `master`, not pushed).

**Content**
- **Hero description rewrite** — sharpened to the "I build fast, accessible..." direction the audit proposed in §13 (`5acbc62`, `276fe32`).
- **All project descriptions rewritten around decisions**, not just tech-stack lists — directly addresses the §6 content finding (`33247fd`, with a comment/copy cleanup pass in `c8362ea`).
- **New "Projects" section intro line** added alongside the hero rewrite (`276fe32`).

**Projects & Certificates UI**
- **Equal-height project cards** with a bottom-aligned stack and labeled "Live site" / "Code" links, replacing the old unlabeled icon row (`e8d16f6`).
- **Equal-height certificate cards** with a bottom-aligned "View Certificate" button; this same commit also removed the `rounded-b-lg` inner-radius inconsistency flagged in §5 (`e0e108d`). The same fix was applied to `HireMeCard.jsx` separately (`77d104a`).

**Cleanup round**
- **`NavContent.jsx` extracted** from `Header.jsx`'s duplicated scrolled/unscrolled nav markup — the exact duplication called out in §12 (`06d2633`), plus a follow-up spacing/shadow polish pass (`0f9e162`).
- **ESLint flat config added** (`react-hooks` + `jsx-a11y` plugins) — the gap called out in §12 — and every flagged issue across components fixed (`5ef50c9`, `7aec501`).
- **`HireMeCard`'s title/description extracted to named constants** (`ebd1684`).
- **Shared `itemVariants` deduped** — components that were re-declaring the same fade-in variant now import it from `data/Animation.js`, the exact §5 finding (`06f977a`).
- Unused `<body>` classes removed (`2ee5665`); unused `GridLines.jsx` component deleted entirely (`6341c51`).
- `bg-primary-500`/`text-primary-500` usages consolidated to the `400` shade for consistency across `Header`, `NavContent`, `ScrollUpButton`, `Button`, `CertificateCard`, `CertificateModal`, `Interlude` (`691bd5a`).

**New section & visual direction**
- **Interlude pull-quote band added** between Projects and Skills ("Good interfaces aren't decorated. They're decided.") — this is the §13 "light interlude panel" design direction, implemented (`f9f2ba6`). It was then redesigned from the original cream-background treatment to a `primary-400` green band with a shorter quote-only layout (`8e615d1`), with a follow-up fix for a z-index/layering conflict against the header (`f61aae8`).
- **Footer wordmark refresh** — a responsive decorative wordmark plus refreshed footer copy (`445bd61`).
- **Hero switched to a dark starry background** for stronger contrast behind the hero text (`7c79cdb`), with accompanying positioning tweaks to the green curve (`6239a36`) and header padding (`4e3b52e`).

*(Also: `8c8d3b5` merges the Phase 2 branch into `master`; `7a02612` is a one-character `llms.txt` typo fix.)*

## Remaining

- **HabitFlow case study** (§13's "Project case studies" direction) — next priority.
- **Kova Studio case study** — same direction, second project.
- **Testimonial from Siciliamia** (§13) — optional, depends on availability.
- **Low priority, not yet addressed**: `StarsBackground.jsx` resize-event debounce (§8 Polish), `@studio-freight/lenis` → `lenis` package rename (§8 Polish), SVG favicon/web-app manifest (§11).
- **Decided against**: dropping `react-router-dom` (§9/§12 flagged it as one dependency for a single 404 route, but it stays — not worth the churn for the KB saved); a separate "How I work" section (§13) — superseded by the Interlude band and the planned case studies, which cover the same ground without adding a new section.

---

## Status after Round 2

**Everything from Phase 1 and Phase 2 is done**, including the two items that were left open for a decision — 22 commits across two rounds, committed to `master` but not pushed (per instruction). Lighthouse on the production preview (`npm run build && npm run preview`), confirmed after every round of changes: **Accessibility 100, SEO 100, Best Practices 96** (the one point under 100 is `/_vercel/insights/script.js` 404ing, which only happens on `localhost` — Vercel Analytics has no endpoint to answer that locally; it resolves on the real deployment), **Agentic Browsing 100** (was 67, fixed by adding `llms.txt`).

The two design decisions were resolved as follows:
1. **Mobile About-section scroll length** — shortened responsively (below the same 900px breakpoint PhotoCascade already uses: `40vh/photo + 30vh` instead of `60vh/photo + 40vh`), *and* the bio text's word-reveal now finishes by scroll progress 0.5 on every screen size (not just mobile), so the full statement is readable well before the photo deck finishes cascading.
2. **`featured` field** — wired up: `true` on HabitFlow and Kova Studio only (Vermera set to `false`). `Projects.jsx` now renders a featured row first, then the regular grid (Vermera, Lights Up, Secret Santa, HireMeCard). HireMeCard spans the full row at `lg+` as a horizontal band instead of sitting orphaned in a 4-items-in-3-columns grid.

See the inline **✅ Fixed** notes throughout for every individual finding.

---

## 1. Executive Summary

- **The hero already has a real visual identity** — the green gradient "dome," grid-lines, floating tech icons, rotating monogram ring, and the Gilroy/Cormorant type pairing read as intentional, not templated. Protect this; don't restyle it away.
- **Two concrete, reproducible bugs**: the desktop nav pill wraps onto two lines between ~1024–1400px (`Header.jsx`), and the About section's 3D photo deck visibly overlaps/garbles two captions at the 768px tablet breakpoint.
- **The About section's scroll-reveal text has a real contrast problem** — words start at 18% opacity (1.55:1 contrast, WCAG AA needs 4.5:1), confirmed by both Lighthouse and a live screenshot mid-scroll.
- **Images are costing more than they should**: all 5 About photos load immediately despite `loading="lazy"` (CSS position defeats it), the certificate grid reuses full-resolution modal images as thumbnails (one is 272 KB), and the Open Graph share image is 413 KB.
- **No SEO floor laid**: no `robots.txt`, no sitemap, no structured data (`Person`/`WebSite` JSON-LD) — all free, all quick, all things a recruiter's tooling or a Google crawl will notice.

The codebase itself is clean: no ESLint errors, build is warning-free, accessibility basics (focus traps, `aria-label`s, `prefers-reduced-motion` handling) are already in place almost everywhere. This is a polish-and-fix pass, not a rebuild.

---

## 2. Folder Structure & Architecture

```
src/
├── main.jsx, App.jsx          — ReactDOM root; Router + Lenis + Vercel Analytics wrapper
├── index.css                  — Tailwind layers, @font-face, .template padding, PhotoCascade 3D CSS
├── pages/
│   ├── Home.jsx                 — the whole single-page site, section by section
│   └── NotFound.jsx             — animated 404 (glitch effect)
├── data/
│   ├── StaticData.js            — TECH_ICONS, projects, certificates, skills (hardcoded arrays)
│   └── Animation.js             — two shared Framer Motion variants
└── components/
    ├── layout/   — Header, SectionLayout, StarsBackground, ScrollUpButton
    ├── sections/ — Hero, About, Projects, Skills, Certificates, Footer, Contact/*
    ├── ui/       — ProjectCard, CertificateCard(+Modal), SkillCard, HireMeCard, Button
    │               (✅ merged from GreenButton/OutlineButton in Round 2), SectionHeader,
    │               ProfileRing, FloatingIcon, GridLines, ShimmerLine, SplitText, TypeWriter,
    │               PhotoCascade, TextScrollWordReveal
    └── icons/    — TechIcons.jsx, ~30 hand-written inline SVGs
```

This organization makes sense: `layout` (chrome) vs `sections` (content) vs `ui` (reusable) vs `icons` is a clean split, and it's shallow — nothing is buried more than 3 levels deep. Compared to the stale version of this audit (commit `d4e34ef`), the unused `hooks/useMobile.js`, the unused `SkillCircle.jsx`, and the unused `react-icons` dependency have all since been removed — good cleanup already done.

**Data flow**: everything is hardcoded JS in `src/data/StaticData.js` (239 lines) — no CMS, no MDX, no fetch. That's appropriate for a portfolio this size; don't add a CMS layer for 5 projects and 3 certificates.

**Remaining dead code:**
- `StaticData.js:146,158,177,188,200` — every project object carries `featured: true/false`, but `Projects.jsx:26` (`<ProjectCard key={project.title} project={project} />`) never passes it through, and `ProjectCard.jsx:13` only reads a `featured` **prop**, never `project.featured`. The field has been inert since the last audit and still is. Either wire it up (e.g., render featured projects larger, as `ProjectCard.jsx`'s own `featured` prop branch already half-supports) or delete it from the data. **✅ Fixed** — `featured: true` on HabitFlow and Kova Studio, `false` on Vermera (alongside the already-`false` Lights Up and Secret Santa). `Projects.jsx` now filters on it to render a featured row first, then the regular grid.
- `index.html:37` — `<body class="bg-white text-primary-900">`. The root `<div id="root">` immediately covers the viewport with `bg-darkBackground`, so this body styling is never seen. Harmless, but misleading if someone edits it expecting an effect.

**Routing**: `react-router-dom` 7.8 is pulled in for exactly one job — a catch-all 404 (`App.jsx:11-14`) on what is otherwise a single scrolling page with Lenis-driven anchor scroll (`Header.jsx:35-41`, `Footer.jsx:31-33`). That's a real dependency (and real KB) for one route; see §9.

---

## 3. Color System

### Tokens (`tailwind.config.js:6-32`)

| Token | Hex | Role |
|---|---|---|
| `primary-400` | `#82e0aa` | Main brand green — buttons, glows, accents |
| `secondary-400` | `#f7dc6f` | Main brand gold — "Frontend Developer," accents, CTAs |
| `background` | `#f0e7db` | Cream — certificate cards, footer surface, hover-states |
| `darkBackground` | `#0c0c0c` | Near-black page/card surface |
| `textColor` | `#0d1117` | Near-black text-on-button color |

### Near-duplicates and one-offs (not in the table above, but in the code)

| Value | File:line | Issue |
|---|---|---|
| `#161b22` | `Hero.jsx:81` (gradient start), `Header.jsx:124` (hover bg) | A fifth dark tone, hand-typed twice, never added to the token system. Visually close to `textColor`/`darkBackground` but not identical to either — three near-black values in play (`#0c0c0c`, `#0d1117`, `#161b22`) with no documented reason for three. |
| `#0f172a` | `index.html:20` (`<meta name="theme-color">`) | This is the mobile browser-chrome tint color, and it **doesn't match the page** at all — it's Tailwind's stock `slate-900`, not `darkBackground` (`#0c0c0c`) or the hero gradient. On a phone, the status bar will visibly mismatch the page background. One-line fix. **✅ Fixed** — now `#0c0c0c`. |
| `rgb(130,224,171)` | `GridLines.jsx:7-8` | Off-by-one from `primary-400`'s actual `rgb(130,224,170)` — a copy-paste typo, invisible to the eye but worth fixing for consistency since every other hardcoded rgba in the codebase (ProfileRing, ShimmerLine) correctly matches the token. **✅ Fixed**. |

### Contrast failures (Lighthouse, confirmed visually)

`TextScrollWordReveal.jsx:9,22-33` sets each word's resting opacity to `START_OPACITY = 0.18` against `darkBackground`. Lighthouse flags this as a **1.55:1** contrast ratio (needs 4.5:1) on every single word span — because most of the sentence sits well under full opacity at any given scroll position (that's the intended "reveal" effect). I confirmed this is genuinely hard to read, not just a Lighthouse false positive: in a live screenshot mid-scroll, the tail of the bio sentence ("...people can read and build on.") is visibly much dimmer than the lead words. This is a deliberate design choice (progressive reveal), but the floor is too low for comfortable reading before a word's "turn" arrives. **Fix**: raise `START_OPACITY` to ~0.45–0.5 — still reads as an animated reveal, but never drops below a legible baseline. One constant, one line (`TextScrollWordReveal.jsx:9`). **✅ Fixed** — raised to `0.5` (per your explicit value, not the suggested 0.45); Lighthouse's `color-contrast` audit no longer appears in the failed list at all.

Everything else passes: slate-300/400 body text on `darkBackground` is comfortably >10:1, and the cream certificate cards with dark text are fine too.

---

## 4. Typography

Two families, used with actual intent — not just "heading font + body font":
- **Gilroy** (`index.css:13-26`, self-hosted `.woff2`) — the workhorse: body text, nav, headings (`@layer base`, `index.css:36-57`).
- **Cormorant** (Google Fonts, italic 500/600 only — `index.html:14`) — used sparingly as an accent voice: "Frontend Developer" in the hero (`Hero.jsx:143`), emphasis spans in `SectionHeader.jsx:26,29`, the contact form heading (`ContactForm.jsx:25`), `HireMeCard.jsx:40`. This is a legitimate editorial pairing (sans body + italic serif accent) and it's one of the site's stronger design decisions — it shows up consistently enough to read as a system, not a one-off.

**Loading**: the Cormorant `<link>` uses the `media="print" onload="this.media='all'"` trick (`index.html:14-15`) to avoid render-blocking, with a `<noscript>` fallback — correctly done, no notes.

**Scale**: `index.css:40-57` sets a plain `h1`–`h6` scale via `@layer base` (`text-4xl` → `text-base`), but almost every heading in the actual sections overrides it inline with its own responsive clamp (`SectionHeader.jsx:18`: `text-3xl md:text-7xl`; `Hero.jsx:133`: `text-5xl md:text-7xl min-[1537px]:text-[90px] min-[1920px]:text-[110px]`). The base-layer scale is effectively dead weight — every real heading bypasses it. Not broken, just: either use the base scale as the actual system and stop overriding it per-section, or delete the base-layer rule since nothing relies on it.

---

## 5. Design System

**What's real and working:**
- `boxShadow.glow*` family (`tailwind.config.js:43-48`) — one named shadow per use case (`glow`, `glow-soft`, `glow-strong`, `glow-wide`), replacing what the code comments say used to be scattered inline `boxShadow` styles. This is exactly the right instinct and it's already done.
- `--space-section` / `--space-section-header` (`index.css:5-11`, wired to Tailwind via `tailwind.config.js:38-40`) — a single responsive spacing token controlling the gap between every section and between every header and its content. Also already done (a recent commit, per git log, specifically introduced this to replace doubled padding).
- `.focus-ring` (`index.css:29-33`) — one shared focus-visible treatment for every pill button, used consistently (`CertificateCard.jsx:29`, `ScrollUpButton.jsx:27`, `GreenButton`/`OutlineButton` via their own `focus-ring` class in `baseClasses`).

**What's inconsistent:**
- **Button component duplication.** `GreenButton.jsx` and `OutlineButton.jsx` are ~50 lines each, structurally identical (`forwardRef`, href-or-button branch, `motionProps` spread) with only the color values and hover targets differing. This is a textbook case for one `Button` component taking a `variant` prop (`"solid" | "outline"`) instead of two near-duplicate files — real repetition, not speculative. **✅ Fixed** — merged into `Button.jsx` with `variant="solid" | "outline"`, all 8 call sites updated, verified visually identical across every usage.
- **Card radii are inconsistent without a reason**: `ProjectCard.jsx:18` and `CertificateCard.jsx:8` use `rounded-3xl`, but the card *body* (`ProjectCard.jsx:37`) uses `rounded-b-lg` — a much smaller radius glued to the bottom of a much rounder card. Same pattern in `CertificateCard.jsx:19`. Looks like a leftover from before the outer radius was increased.
- **Badge color logic is arbitrary, not semantic**: `ProjectCard.jsx:65` colors each dev-stack pill by array position (`odd:bg-primary-400 even:bg-secondary-400`) rather than by what the tag means. Visually fine, but it means the same technology (e.g. "React") renders green in one card and gold in another purely based on list order — a recruiter scanning multiple cards for "does he know X" gets a color cue that means nothing.
- **Animation durations/easings are declared per-component** rather than from `data/Animation.js`'s two shared variants. That's fine for one-off flourishes (`ShimmerLine`, `SplitText`'s liquid filter), but several components redeclare the *same* `{opacity:0,y:40} → {opacity:1,y:0}, duration:0.6, ease:"easeOut"` pattern independently (`ProjectCard.jsx:4-11`, `CertificateCard.jsx` via `itemVariants`, `HireMeCard.jsx:5-12`) — two of these three could just import `itemVariants` from `Animation.js` instead of re-declaring it.

---

## 6. Content Review

**Hero** (`Hero.jsx:183-185`): "Building beautiful, responsive web experiences with React and modern frontend technologies." — generic, no proof, could be any bootcamp grad's portfolio. The badge above it ("Based in Ljubljana · Open to frontend & full-stack roles in Slovenia and Europe") is actually the strongest line on the page — specific, location-relevant for your actual target market, and absent from the meta description entirely.

**About statement** (`About.jsx:20-21`): this is good — specific tools (React, Next.js 15, TypeScript, Tailwind), a concrete workplace detail (Siciliamia, PR review workflow, feature branches, production deploys), and a point of view ("a website should feel like the company behind it"). This is the single best piece of writing on the site. Its only problem is delivery, not content: it's gated behind ~3.6 viewport-heights of scroll on mobile (see §9) and the tail of the sentence is low-contrast (see §3) — good writing, undermined by presentation.

**Project descriptions** (`StaticData.js:127-199`): mostly single generic sentences ("A Luxury e-commerce platform built with React, JavaScript, TailwindCSS, Framer Motion, for seamless shopping experiences.") — tech-stack list dressed as a description, no outcome, no decision, no number. A recruiter reads five of these in under 20 seconds and retains none of them.

**CTAs/Contact**: clear and not over-written. "Let's get in touch" / "Message Sent! Thanks for reaching out — I'll reply as soon as possible." (`ContactForm.jsx:25,11-13`) is appropriately short.

---

## 7. What Stands Out — Protect These

1. **The Hero's visual identity.** The green-dome gradient + grid-lines + floating tech icons with per-icon parallax (`Hero.jsx:27-39`, tied to spring-smoothed mouse position) + the rotating dashed/solid monogram ring (`ProfileRing.jsx`) is genuinely distinctive at 1920px and still coherent at 375px. This is not a template hero.
2. **PhotoCascade** (`PhotoCascade.jsx`) — a real scroll-driven 3D card deck with physically-motivated pose math (lift, depth, rotateX, scale all derived from distance-to-active-card), a reduced-motion fallback that swaps to a static grid instead of just disabling animation, and per-card alt text/captions. This is portfolio-differentiating work; very few candidate portfolios build a custom 3D scroll primitive instead of reaching for a library.
3. **Accessibility groundwork already done, unprompted**: `CertificateModal.jsx` has a real focus trap (`handleKeyDown:20-38`) and focus restoration to the trigger element on close (`useEffect:11-18`) — many production sites skip this. `useReducedMotion()` is checked in six different components. Buttons and icon-only controls consistently carry `aria-label`.
4. **The "Your Idea Here?" HireMeCard** (`HireMeCard.jsx`) — a sixth "project card" that's actually a CTA with personality ("I'll bring the code (and probably too much coffee)"). This is exactly the kind of small, specific, memorable touch that makes a portfolio feel human instead of templated — the audit brief's own goal.
5. **The cream/green/gold palette contrast** you asked to keep is already doing real work: it's confined to certificate cards and the footer, which reads as "this person made one deliberate choice, not three competing themes." Section 13 below proposes ways to let it breathe into one or two more places without diluting that restraint.

---

## 8. Issues by Severity

### Critical
*(none — no broken core flows, no data loss, no security issues found. Contact form posts to Formspree over HTTPS, no secrets in the repo, no XSS surface — no user content is ever rendered as HTML.)*

### Important

| # | Where | Issue | Fix |
|---|---|---|---|
| 1 | `Header.jsx:117-133` (desktop nav `<ul>`) | At viewport widths roughly **1100–1400px** (confirmed live at 1280px, fine again by 1920px), the pill nav wraps each multi-word item onto two lines ("About / Me", "Tech / Stack", "Contact / Me"), breaking the pill's shape. | Add `whitespace-nowrap` to the nav `<button>`/`<li>`, or reduce `gap-6`/`text-lg` at the `lg` breakpoint and scale back up past `xl`. **✅ Fixed** — `whitespace-nowrap` added to both nav variants; re-verified clean at 1280px. |
| 2 | `PhotoCascade.jsx` + `index.css:142-154` (768px range) | At the tablet breakpoint, two cascade cards visibly overlap mid-scroll with both captions ("Kamniška Bistrica") legible at once, on top of each other — confirmed in a live screenshot, not just a static CSS read. | Re-check the `visibleAhead`/pose math (`PhotoCascade.jsx:20-41`) and the `--card-h`/`--deck-top` values in the `900px` media query against real content height at 768×1024 specifically; the deck may need its own breakpoint between the current "desktop" and "≤900px" states. **✅ Fixed** — root cause was actually breakpoint-independent (a slow `textOpacity` fade-out, matching the component's own code comment), not CSS-dimension-specific: as the deck scrolled continuously between cards, a receding card's caption stayed legible well into the next card's transition. Steepened the fade multiplier `1.8 → 3.2`; re-verified clean at 375/768/1024/1280/1920. |
| 3 | `TextScrollWordReveal.jsx:9` | Resting word opacity (0.18) fails WCAG AA contrast (1.55:1); see §3. | Raise `START_OPACITY` to ~0.45–0.5. **✅ Fixed** (see §3). |
| 4 | `PhotoCascade.jsx:83` | `loading={index < 2 ? "eager" : "lazy"}` doesn't actually defer anything — all 5 images (profile-pic 67 KB + 4 travel photos 69–101 KB each, ~420 KB total) fetch immediately on initial page load, confirmed via network trace, because the images sit inside a `position: absolute` container that's already within the visible viewport box (the pinned section), so the browser's lazy-load distance heuristic never kicks in regardless of the `loading` attribute. | Either accept the eager load (it's the About section, which most visitors do reach) and drop the misleading `lazy` value, or gate the later cards behind an `IntersectionObserver`/manual `src` swap so they truly don't fetch until scroll gets close. **✅ Fixed** — replaced with an `IntersectionObserver` on the deck root; confirmed in the Network tab on a clean navigation that the 3 later photos are completely absent from the initial request list. |
| 5 | `CertificateCard.jsx:12-16` | The `<img>` has no `loading`, `width`, or `height` attributes — inconsistent with `ProjectCard.jsx:22-27`, which has all three. Also: this component loads the **same full-resolution file** used in the modal (`university-Certificate.webp` is 272 KB) just to render a 256px-tall grid thumbnail. | Add `loading="lazy"` + explicit dimensions; consider a smaller `-thumb` variant for the grid if certificate images grow in number. **✅ Fixed** (dimensions/lazy attribute added; the shared-full-res-file note stands as a possible future optimization if the certificate count grows). |
| 6 | `public/og-image.png` | 413 KB PNG for a social-share image (1162×638) — by far the largest asset in `public/`, and it's fetched by every crawler/unfurler (Slack, LinkedIn, X, iMessage) that renders a link preview, not by real visitors. | Re-export as WebP or a compressed PNG; 1200×630 share images are typically 60–150 KB. **✅ Fixed** — re-encoded as JPEG quality 85, 413,592 → 54,842 bytes. |
| 7 | — | No `public/robots.txt`, no sitemap, no `llms.txt` — Lighthouse SEO flags `robots-txt` and `llms-txt` as failing (score 0) because neither exists. | Add a minimal `robots.txt` (`User-agent: *` / `Allow: /` / `Sitemap: https://haytham-saba.vercel.app/sitemap.xml`) and a one-URL sitemap. Five minutes, direct SEO signal. **✅ Fixed** — `robots.txt`/`sitemap.xml` added in Round 1; `llms.txt` added in Round 2 and listed in the sitemap. Lighthouse's Agentic Browsing score went 67 → 100. |
| 8 | — | No structured data (JSON-LD). A `Person`/`WebSite` schema is what lets Google show a knowledge panel or sitelinks for your name, and costs nothing to add. | Add a `<script type="application/ld+json">` block in `index.html` with `@type: Person`, `name`, `jobTitle`, `url`, `sameAs: [github, linkedin]`. **✅ Fixed** — added as a single `@graph` block; validated as parseable JSON. |
| 9 | `ContactForm.jsx:32-38,45-52` | Name/email inputs have no `autocomplete` attribute — Lighthouse flags this (count 2). Small thing, but it's friction on a form whose entire job is to generate a lead. | `autoComplete="name"` / `autoComplete="email"` on the two inputs. **✅ Fixed**. |
| 10 | `About.jsx:87` (`scrollLength={`${ABOUT_PHOTOS.length * 60 + 40}vh`}`) | On mobile, the pinned About section requires roughly **3.6 viewport heights** of scrolling to pass through (measured live at 375×800: the section's rendered height is 2876px against an 800px viewport). The PhotoCascade content inside it is genuinely animated throughout, but 3.6 screens is a long stretch for one section, and it's the section carrying the site's best piece of writing (see §6) — worth confirming intentionally, not just inherited from the desktop-tuned formula. | Needs a decision, not just a fix: either shorten `scrollLength` specifically on mobile (e.g. a smaller multiplier below the `md` breakpoint), or confirm the current pacing is deliberate after watching it scroll on a real phone. **✅ Fixed** — `scrollLength` is now responsive (shorter below the same 900px breakpoint PhotoCascade's compact cards use, cutting the 375px section height to 2070px, ~28% shorter), and `TextScrollWordReveal`'s word-reveal window was also halved so the full statement finishes revealing by scroll progress 0.5 on every screen size, not just mobile. |

### Polish

- **Console warning on every load**: *"Please ensure that the container has a non-static position, like 'relative', 'fixed', or 'absolute' to ensure scroll offset is calculated correctly."* This is a Framer Motion `useScroll` warning, most likely from `TextScrollWordReveal.jsx`'s `useScroll({ target: sectionRef })` — worth tracking down even though it doesn't currently break anything, since it indicates a scroll-offset calculation that could silently be wrong on some layouts. **✅ Fixed** — root cause confirmed in Framer Motion's own source: `useScroll({ target })` without an explicit `container` defaults to `document.scrollingElement` (`<html>`), which is `position: static` by default. Added `html { position: relative; }`; confirmed live that the warning no longer appears.
- **Bundle is one chunk.** `npm run build` outputs a single `400.71 kB` (`132.11 kB` gzip) JS bundle plus one small lazy `CertificateModal` chunk — everything else (React Router, Lenis, Framer Motion, Formspree, the entire icon set) ships on first load for what is, functionally, a single scrolling page. For a landing-page-style site, a `150 kB` gzip budget is the usual target — this is already under that (132 kB), but there's room: `react-router-dom` (pulled in solely for a catch-all 404) is a reasonable candidate to drop in favor of a plain "page not found" render with no router at all, if the 404 page isn't load-bearing for anything. *(Not yet addressed — out of scope for Round 2, still a candidate for a future round.)*
- **`@studio-freight/lenis` + `@studio-freight/react-lenis`** are the pre-rename packages — Studio Freight's smooth-scroll library is now published simply as `lenis` (with its own React adapter). Not urgent, but worth knowing before the next dependency bump, since the old scoped packages may stop receiving updates. *(Not yet addressed.)*
- **Two near-identical button components** (`GreenButton.jsx`, `OutlineButton.jsx`) — see §5. Candidate for a single `Button` with a `variant` prop. **✅ Fixed**.
- **`StarsBackground.jsx:47-61`** regenerates the entire star/meteor field (density based on `window.innerWidth * innerHeight`) on every `resize` event with no debounce — on a laggy resize (dragging a window edge) this recomputes potentially hundreds of random positions many times a second. Low risk given it's resize-only, but a cheap debounce/`requestAnimationFrame` throttle would remove the risk entirely. *(Not yet addressed — low priority, left for a future round.)*
- **`StaticData.js:146,158,177,188,200`** dead `featured` field — see §2. **✅ Fixed.**

---

## 9. Performance

- **Build**: clean, no warnings. `vite build` → `821 modules transformed`, `13.97s`.
- **JS**: `400.71 kB` raw / `132.11 kB` gzip in one bundle + a `1.63 kB` lazy chunk for `CertificateModal`. Under the 150 kB gzip landing-page budget, but close enough that trimming `react-router-dom` (see Polish above) would give real headroom.
- **CSS**: `31.04 kB` raw / `6.58 kB` gzip — fine.
- **Images**: total `public/` image weight is ~1.1 MB across 19 files. Individually most are reasonably sized (tech-stack icons are 3–7 KB each), but: `og-image.png` (413 KB), `university-Certificate.webp` (272 KB), and the four About travel photos (69–101 KB each, all loading at once — see Important #4) are the real weight. **Fixing just these two things (og-image + lazy-loading the About photos properly) removes roughly 650 KB from what loads before a visitor scrolls past the hero.** **✅ Both fixed** (og-image now 55 KB; the 3 later About photos no longer load until scroll approaches).
- **Lighthouse (mobile, dev server)**: Accessibility 96, Best Practices 100, SEO 92, Agentic Browsing 67. (Performance category wasn't scored by this audit's Lighthouse run — dev-server timing isn't representative of production; re-run Lighthouse against the deployed Vercel URL for real Core Web Vitals numbers.) **Updated, production preview, after Round 2: Accessibility 100, Best Practices 96 (see Status section — the 4-point gap is a local-only Vercel Analytics 404, not fixable outside the real deployment), SEO 100, Agentic Browsing 100.** This tool's Lighthouse integration doesn't score the Performance category at all (confirmed: it hard-codes `onlyCategories` to exclude it); a real Chrome performance trace against the production preview instead measured **LCP 567 ms, CLS 0.03** — both comfortably inside Google's "good" thresholds, though unthrottled on localhost so directional, not a lab-standard score.
- **Fonts**: Gilroy self-hosted as `.woff2` with `font-display: swap` (`index.css:13-26`) — correct. Cormorant loaded non-blocking via the `media="print"` swap trick — correct. Two font families total, within the usual "max two" guidance.
- **Animation**: Framer Motion usage is almost entirely `transform`/`opacity` (compositor-friendly) — `FloatingIcon`, `PhotoCascade`, `ProfileRing` all animate `x`/`y`/`scale`/`rotate`/`opacity`, not layout properties. No animated `width`/`height`/`top`/`left` found in the audited components except `FloatingIcon.jsx:45-61`, which animates `top`/`left` for the *initial fly-out-from-center* placement only (not a continuous animation) — acceptable given it's a one-time entrance, not a loop.

---

## 10. Accessibility

Strong baseline already in place:
- `prefers-reduced-motion` respected in `Hero.jsx`, `StarsBackground.jsx`, `PhotoCascade.jsx`, `ProfileRing.jsx`, `FloatingIcon.jsx`, `CertificateModal.jsx`, `SplitText.jsx`, `TextScrollWordReveal.jsx` — this is checked almost everywhere motion happens, not just once at the top.
- `CertificateModal.jsx` — real focus trap, `role="dialog"`/`aria-modal="true"`, Escape-to-close (`Certificates.jsx:18-20`), scroll lock (`Certificates.jsx:25-32`), and focus returned to the triggering button on close.
- Icon-only buttons consistently have `aria-label` (nav toggle, scroll-to-top, social links, contact icons).
- `<main>` landmark present (per recent commit history) and a single `<h1>` in the Hero (`Hero.jsx:128`, using `display:contents` to keep the visual layout while keeping correct heading semantics).

Gaps:
- **No skip-to-content link.** Keyboard/screen-reader users must tab through the home icon and the full nav list before reaching page content on every page load. A visually-hidden "Skip to main content" link anchored to `<main>` is a standard, cheap fix. **✅ Fixed** — added in `Home.jsx`, visually hidden until focused.
- **Color contrast** — see §3/§8 Important #3 (the scroll-reveal text). **✅ Fixed.**
- **Form autocomplete** — see §8 Important #9. **✅ Fixed.**
- The mobile fullscreen nav (`Header.jsx:216-249`) doesn't trap focus the way the certificate modal does — a keyboard user can Tab out of the open mobile menu into whatever's behind it (nothing visible, but still reachable). Lower priority than the modal since the menu is full-screen and opaque, but worth matching the same focus-trap pattern used in `CertificateModal.jsx` for consistency. **✅ Fixed** — same pattern reused (capture trigger, focus the close button, trap Tab/Shift+Tab, Escape-to-close, restore focus on close); verified live that both Tab directions wrap correctly and Escape returns focus to the hamburger button.

---

## 11. SEO & Sharing

| Check | Status |
|---|---|
| `<title>`, meta description | Present, reasonable (`index.html:7,22-23`) |
| Canonical URL | Present (`index.html:24`) |
| Open Graph (title/description/type/url/image+dims) | Present and complete (`index.html:27-34`) |
| Twitter Card meta | ~~**Missing**~~ **✅ Fixed** — `twitter:card`/`title`/`description`/`image` added |
| Favicon | PNG only (`index.html:9-10`) — no SVG favicon, no `manifest.json`/web-app-icons. Minor; PNG works everywhere. *(Not addressed — low priority.)* |
| `robots.txt` | ~~**Missing**~~ **✅ Fixed** |
| Sitemap | ~~**Missing**~~ **✅ Fixed** — now also lists `/llms.txt` |
| `llms.txt` | **✅ Added** (Round 2) — Lighthouse's Agentic Browsing score went 67 → 100 |
| Structured data (JSON-LD) | ~~**Missing**~~ **✅ Fixed** — `Person` + `WebSite` `@graph`, validated as parseable JSON |
| `lang` attribute | Present, correct (`index.html:2`) |

---

## 12. Code Quality

- **No ESLint config in the repo** — `npm run build`/`dev` both run clean with no config to enforce hook rules, unused vars, or accessibility lint (`eslint-plugin-jsx-a11y`). Given the code is already disciplined (hooks used correctly everywhere I read, no `console.log`s found, no obvious prop-drilling), adding `eslint` + `eslint-plugin-react-hooks` would mostly be insurance against regressions, not a sign anything's currently wrong.
- **No test runner, no tests.** Reasonable for a portfolio's current size — not something I'd prioritize over the fixes above — but worth a mention if an interviewer opens the repo expecting to see *any* test, even one smoke test for the contact form.
- **File sizes**: every file read is well under the 800-line ceiling; most are under 150. `Header.jsx` (255 lines) is the largest, and it's legitimately doing two jobs (scrolled vs. unscrolled nav markup, duplicated almost verbatim at `Header.jsx:93-156` and `158-212`) — a real candidate for extracting a shared `<NavContent scrolled={bool} />` to cut the duplication rather than just splitting the file.
- **Dependency hygiene**: `react-icons` (flagged unused in the stale audit) has since been removed — good. `@heroicons/react` remains a dependency for exactly 2 icons (`Header.jsx:1`) while ~30 others are hand-rolled in `TechIcons.jsx` — could fold those 2 into `TechIcons.jsx` and drop the dependency, but this is genuinely minor (one small package).
- **Naming**: consistent `PascalCase` components, descriptive filenames, no cryptic abbreviations found. `project.git` (→ GitHub URL suffix, `ProjectCard.jsx:89`) is the one naming choice that reads as a flag ("is this a boolean?") rather than what it actually is.

---

## 13. Ideas, New Features & Design Directions

### New sections/features

| Idea | Effort | Why |
|---|---|---|
| **Project case studies** (problem → decisions → result, one level deeper than the current card) | L | Directly fixes the generic-project-description issue in §6; this is the single highest-leverage change for "Product Engineer" positioning — it's where you show *judgment*, not just a tech-stack list. |
| **"How I work" section** (your actual workflow: branches, review, deploys — you already describe this inline in the About statement) | M | You already wrote the raw material (`About.jsx:21`); this promotes it from one sentence buried in a paragraph to its own scannable section. |
| Light/dark **theme toggle** | M | Mentioned for completeness, but given you explicitly want to *keep* the current dark identity with cream/green accents, I'd deprioritize this — a toggle risks diluting the one visual identity the site has, for a feature most recruiters never touch. |
| **Resume download** | — *(already shipped)* | `About.jsx:120-124` already does this (`Download my CV` → `Haytham_Saba_CV.pdf`). No action needed. |
| Scroll-position progress bar (whole-page, not just the About word-reveal) | S | Cheap, reinforces the "this person builds scroll-driven interfaces" signal the About section already sends, consistent with existing Framer Motion usage. |
| Testimonials/recommendations strip | S–M | You have a real workplace (Siciliamia) mentioned in the About copy — a short quote from a colleague/manager would out-weigh a generic description by a wide margin, if available. |

### Design directions (building on what exists, not a rebuild)

1. **Lean into the HUD/terminal cues already present.** `GridLines`, the `01/05` tabular-nums counters in `PhotoCascade`, and the rotating dashed ring in `ProfileRing` already read as "technical/precise." Pushing that further — monospace numerals site-wide for stats/counters, subtle corner-bracket framing on cards — would sharpen an identity that's currently implicit rather than stated. **Effort: M**, mostly CSS/typography, no new structure.
2. **Let the Cormorant italic do more editorial work.** It currently only appears in 4–5 spots. Used as pull-quotes in new case-study sections, or as the "voice" for section intros, it would make the type pairing feel load-bearing rather than decorative. **Effort: M.**
3. **Give the cream palette one more deliberate appearance** (directly addressing your "make it fit in better" ask): right now cream+dark-text appears only in Certificates and the Footer — two unrelated-feeling spots. Using it once more, deliberately, as a single "light interlude" panel (e.g., the About statement panel, or a pull-quote band between Projects and Skills) would make the current two appearances read as "a chosen rhythm" instead of "two leftover spots." **Effort: S–M**, pure styling, no new components needed — SectionLayout/SectionHeader already support a `className` override.

### Content upgrades (before → after)

**Hero description** (`Hero.jsx:183-184`)
- Before: *"Building beautiful, responsive web experiences with React and modern frontend technologies."*
- After: *"I build fast, accessible React interfaces — and the product thinking behind them. Based in Ljubljana, shipping to production at Siciliamia."*

**Vermera project description** (`StaticData.js:149-150`)
- Before: *"A Luxury e-commerce platform built with React, JavaScript, TailwindCSS, Framer Motion, for seamless shopping experiences."*
- After: *"Rebuilt a luxury e-commerce storefront around motion-driven product reveals instead of static grids — the brief was 'make it feel expensive,' not just 'make it work.'"*

### Quick wins (under 30 minutes each) — ✅ all done (Round 1)

1. ✅ Fix `index.html:20` theme-color to `#0c0c0c` (matches actual background).
2. ✅ Add `robots.txt` + a one-URL sitemap.
3. ✅ Raise `TextScrollWordReveal.jsx:9`'s `START_OPACITY` from `0.18` to `0.5`.
4. ✅ Add `autoComplete="name"` / `"email"` to the two contact form inputs.
5. ✅ Add `whitespace-nowrap` to the nav items to stop the 1280px wrap.
6. ✅ Add `loading="lazy"` + `width`/`height` to `CertificateCard.jsx`'s `<img>`.
7. ✅ Fix the `rgb(130,224,171)` → `rgb(130,224,170)` typo in `GridLines.jsx`.
8. ✅ Re-export `og-image.png` as a compressed WebP/PNG under 150 KB.

*(The dead `featured` field in `StaticData.js` is now wired up — see the Status section above.)*

---

## 14. Prioritized Action Plan

**Phase 1 — Quick wins** — ✅ **done**
theme-color fix, robots.txt/sitemap, contrast fix, autocomplete, nav wrap, certificate image attrs, color typo, og-image compression, dead-field cleanup (deliberately skipped, not deleted).

**Phase 2 — Important fixes** — ✅ **all done, including both design decisions**
✅ Fixed the 768px PhotoCascade card-overlap bug (real root cause: slow caption fade-out, not a CSS-dimension issue — fixed at the source, verified across all 5 breakpoints). ✅ Resolved the About-photos lazy-loading gap with a real `IntersectionObserver`. ✅ Added structured data (JSON-LD). ✅ Tracked down and fixed the Framer Motion console warning. ✅ Consolidated `GreenButton`/`OutlineButton` into one `Button` component, all usages updated and visually verified. ✅ Added the mobile-menu focus trap. ✅ Added `llms.txt` (not originally scoped for Phase 2, added in Round 2 alongside it). ✅ Shortened the mobile About-section scroll length and re-paced the text reveal (§8 Important #10). ✅ Wired up the `featured` field, with HireMeCard restructured into a full-width `lg+` band to avoid a grid orphan.

**Phase 3 — Bigger features** *(§13, not started)*
Project case studies (the highest-leverage single change for your stated "Product Engineer" positioning), "How I work" section, and whichever design direction from §13 you want to pursue to give the site a more clearly stated identity beyond "dark portfolio with green accents."
