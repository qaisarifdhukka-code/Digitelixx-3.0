# Digitelixx Development Progress Tracker

> **Always read this file first at the start of every task.**
> Build strictly in order: **Stage 1 (HTML/CSS/JS Home Page from scratch)** → **Stage 2 (Astro + TypeScript + Tailwind CSS + React Islands)**.
> Only ONE section may be `In Progress` at any time during active build gates unless the user explicitly approves batching.

---

## Current Lock

- **Current Stage:** **Stage 2 — Production Astro Codebase (`Home + 404 Built & Verified`)**
- **Active Item:** Archived Stage 1 into `_prototype/` and ported the complete Home Page (`Header` → `Hero` → `Clients` → `Services` → `Case Study` → `Testimonials` → `FAQ` → `Form` → `Footer`) + `404.astro` into Astro + strict TypeScript + Tailwind CSS + React Islands + self-hosted `@fontsource` fonts.
- **Queued Next:** User preview/sign-off on Stage 2 Home Page (`npm run dev` / `npm run preview`) → Stage 2 Milestone 2 (Inner pages as scoped) & final content replacement.
- **Reference Assets:** [`../_prototype/index.html`](../_prototype/index.html) (Stage 1 archive), [`../_prototype/digitelixx-home.html`](../_prototype/digitelixx-home.html) (UI direction), [`TSH_HOME_REFERENCE.md`](./TSH_HOME_REFERENCE.md), and handwritten section flowchart.

---

## Locked Decisions

- **UI Direction Lock:** 100% visual fidelity to [`digitelixx-home.html`](../digitelixx-home.html) (`#EEF0F4` canvas, `#FFFFFF` sections, `#17181C` ink, `#FF6215` orange, `#1B2A4A` navy, pastel service palette, `Inter Tight` / `Inter` / `Poppins`, `1px` hairlines, `2px`/`0px` radii, frosted glass panes).
- **Anti-AI-Slop Policy:** New sections (`Clients`, `Testimonials`, `FAQ`) strictly avoid generic rounded cards, drop-shadow bloat, 5-star widgets, and stock avatar circles. They use hairline grids, `300`-weight `Inter Tight` typography, and CSS `0fr -> 1fr` transitions matching `digitelixx-home.html`.
- **Two-Stage Build Lock:**
  1. **Stage 1:** Build the new Home page **from scratch** in pure **HTML / CSS / JS** matching the client's 8-section diagram.
  2. **Stage 2:** Rebuild the approved Home page and expand inner pages in the production stack (**Astro + strict TypeScript + Tailwind CSS + React Islands + Lucide + self-hosted `@fontsource` fonts**, deployed to **Cloudflare Pages**).
- **Architecture Lock (Stage 2):** Static-first Astro output; React Islands only for interactive widgets; zero Next.js, zero Redux/Zustand, zero Express/DB, zero external CMS.

---

## Stage 1: HTML / CSS / JS Home Page Checklist

| # | Section | Reference / Spec | Status | Verified (Desktop + Mobile) |
| :-: | :--- | :--- | :--- | :---: |
| **0** | Project Docs & Requirements Lock | `Digitelixx DOCS/*.md` | `Approved / Created` | — |
| **1** | Header & Mobile Drawer | `SECTION_BLUEPRINT.md` (Global Chrome) | `Verified` | Chrome 1440px + 375px ✅ |
| **2** | Hero Section (Mesh + Glass + Statement + Popovers) | `SECTION_BLUEPRINT.md` (Sec 1) | `Verified` | Chrome 1440px + 375px ✅ |
| **3** | Clients Grid | `SECTION_BLUEPRINT.md` (Sec 2) | `Verified` | Chrome 1440px + 375px ✅ |
| **4** | Services Accordion | `SECTION_BLUEPRINT.md` (Sec 3) | `Verified` | Chrome 1440px + 375px ✅ |
| **5** | Case Study Grid & Mockups | `SECTION_BLUEPRINT.md` (Sec 4) | `Verified` | Chrome 1440px + 375px ✅ |
| **6** | Testimonials (Editorial Hairline Grid) | `SECTION_BLUEPRINT.md` (Sec 5) | `Verified` | Chrome 1440px + 375px ✅ |
| **7** | FAQ (Split + Hairline Accordion) | `SECTION_BLUEPRINT.md` (Sec 6) | `Verified` | Chrome 1440px + 375px ✅ |
| **8** | Contact Form (Frosted Glass + Validation) | `SECTION_BLUEPRINT.md` (Sec 7) | `Verified` | Chrome 1440px + 375px ✅ |
| **9** | Footer (`#121316`) | `SECTION_BLUEPRINT.md` (Sec 8) | `Verified` | Chrome 1440px + 375px ✅ |

---

## Stage 2: Production Astro Migration Checklist

| # | Milestone | Implementation | Status | Verified |
| :-: | :--- | :--- | :--- | :---: |
| **0** | Archive Stage 1 HTML/CSS/JS to `_prototype/`, scaffold Astro + TS + Tailwind + `@astrojs/react` + `@fontsource` + SEO Shell | `BaseLayout.astro`, `SeoHead.astro`, `src/config/site.ts`, `robots.txt` | `Verified` | `astro check` + `build` ✅ |
| **1** | Port Home Page (`Header` through `Footer`) into `.astro` + React Islands + `404.astro` | Static `.astro` sections + `client:load` / `client:idle` / `client:visible` / `client:media` islands | `Verified` | `astro check` (0/0/0) + `build` ✅ |
| **2** | Build Inner Pages (as scoped: Services, Case Studies, About/Process, Legal) | Shared page shell + typed data files (`src/data/*.ts`) | `Pending` | — |
| **3** | Production QA (`astro check`, `npm run build`, Lighthouse, `375px–1440px` audit, Cloudflare Pages) | Zero errors/warnings/broken links | `Pending` | — |

---

## Open Clarifications / `TBD` Items

- **Clients list:** All **11 real client names** (`Magic Group`, `Faceman`, `Dhukka Group`, `Enlivn`, `CashMitra`, `La Fantacia`, `Naaz Restaurant`, `Hotel Naaz`, `Planet Muscle`, `Khadija`, `Yash Raj`) displayed as clean typographic wordmarks in `src/data/home.ts` (`logo/AUROQI SS/` screenshots queued for Case Studies if desired).
- **Case Studies:** Confirm whether the 4 Case Study cards stay as-is (`Al-Kabeer Tours & Travels`, `App development`, `Software development`, `ETO`) or expand with additional real client names/projects.
- **Testimonials & FAQ copy:** Confirm whether to start with realistic placeholder client quotes & Mumbai agency FAQs in Stage 1, or if you have specific client quotes/questions ready.
- **Contact Form submission:** Stage 1 uses client-side validation + `mailto:hello@digitelixx.com` (confirm if Stage 2 should integrate a form endpoint such as Web3Forms, Formspree, or a Cloudflare Worker).
- **Process & About sections:** Note that `Process` and `About / Expertise` from `digitelixx-home.html` are omitted from the new Home page diagram (`Hero -> Clients -> Services -> Case Study -> Testimonials -> FAQ -> Form -> Footer`) — confirm whether to add them as dedicated pages in Stage 2.

---

## Session Log

- **2026-12-01:** Audited existing workspace (`digitelixx-home.html` + 4 Reliable Industries `.md` files). Confirmed Digitelixx UI direction, client handwritten section flowchart (`Hero -> Clients -> Services -> Case Study -> Testimonials -> FAQ -> Form -> Footer`), non-AI-slop rules for `Testimonials` & `FAQ`, and two-stage build plan (Stage 1: scratch HTML/CSS/JS -> Stage 2: Astro + TS + Tailwind + React Islands). Created `Digitelixx DOCS/` with `DESIGN_SYSTEM.md`, `TECH_STACK.md`, `SECTION_BLUEPRINT.md`, and `PROGRESS.md`.
- **2026-12-01:** Built Stage 1 scratch HTML/CSS/JS Home Page (`index.html`, `style.css`, `script.js`) strictly scoped to website, software, and application development (zero digital marketing) with no-box hairline editorial UI.
- **2026-12-01:** Inspected live `https://tsh.io/` homepage in Chrome (`375×812` + desktop) and documented all UI components, section layouts, mega-menus, and scroll animations (`typewriter-char` opacity scrub, pinned curtain overlap, sticky stacked outcome cards, direction-aware header, Swiper testimonials, FAQ arrow flip) in `Digitelixx DOCS/TSH_HOME_REFERENCE.md`.
- **2026-12-01:** Audited rendered `index.html` in Chrome (`1440×900` + `375×812`) and applied fixes + copyright-safe UX upgrades: fixed `#svcMenu` sticky-hover dismissal, `scroll-padding-top: 62px`, direction-aware frosted header, `0.24 → 1` smooth `#statement` word scrub with interactive viewport-clamped proof popovers (`websites`, `custom software`, `mobile apps`, `cloud APIs`), dashboard mockup activity rows, single-line `ETO · Technology Platform` tag, centered `.contact-grid`, and `375px` fixes (Service `05` `min-height`/padding, `.mk-a` clearance, `.phone .notch` `flex-shrink: 0`). Re-verified `100%` pass in Chrome across `1440×900` and `375×812`.
- **2026-12-01:** Added hover & scroll-hover auto-open (`pointerenter` + scroll `elementFromPoint` on fine pointers, preserving click/touch) to `#services` ("What we build") accordion in `script.js`.
- **2026-12-01:** Added sticky curtain overlap animation between `#statementStage` and `#services` (`height: 218vh` sticky container so `.statement-pin` stays pinned through the full `100vh` overlap with zero gap, smooth `--curtain` grey scrim dimming & scale-down as white `#services` slides up over it, and `prefers-reduced-motion` static fallback).
- **2026-12-01:** Redesigned `#faq` (`index.html`, `style.css`, `SECTION_BLUEPRINT.md`) to match full-width editorial rows: top `FAQ` heading, left `↓` arrow (`180deg` flip to orange `↑` on open), large `Inter Tight 300` questions with hover/open underline, and `border-bottom` hairlines.
- **2026-12-01:** Removed the outer frosted card box from `#contactForm` (`index.html`, `style.css`, `script.js`, `SECTION_BLUEPRINT.md`) so the form sits directly on the open pastel mesh canvas using Digitelixx's 2-column underline `.field-row` and `.is-invalid` underline feedback, and converted the `I need` selector from boxed chips into a box-free single-line hairline underline bar with active `#FF6215` indicator.
- **2026-12-01:** Redesigned `.footer` (`index.html`, `style.css`, `SECTION_BLUEPRINT.md`) into a 3-tier `#121316` architectural layout: Top directory (`Malad West, Mumbai` + `Explore` / `Services` / `Capabilities`), middle hairline-framed Digitelixx `#FF6215` + white display brand lockup & `→ Get in touch` CTA, and bottom copyright/back-to-top bar.
- **2026-12-01:** Replaced coded SVG/text logos and inline SVG favicon with official brand PNG assets (`DIGITELIXX LOGO.png` in header, `DIGITELIXX LOGO WHITE COLOR FOR FOTTER.png` in footer, and `DIGITELIXX LOGO FEVICON.png` as favicon/touch icon).
- **2026-12-01:** Upgraded `#contactForm` (`index.html`, `style.css`, `script.js`) to an executive 2×2 open-canvas intake grid (`Your name *`, `Work email *`, custom-chevron `Project type *` `<select>`, `Target timeline` `<select>`, auto-expanding `Project brief *` `textarea`, `.form-foot` trust note, softened `.contact .glass` backdrop, and left `.contact-meta` studio strip).
- **2026-12-01:** Moved to **Stage 2 (Original Production Codebase)**: archived Stage 1 files into `_prototype/`, scaffolded Astro + strict TypeScript + Tailwind CSS v4 + `@astrojs/react` + `@astrojs/sitemap` + `@fontsource/{inter-tight,inter,poppins}` + Lucide, built `SeoHead.astro`, `BaseLayout.astro`, `src/config/site.ts`, `src/data/home.ts`, static Astro sections, React Islands (`ServicesDropdown`, `MobileMenu`, `StatementReveal`, `ServicesAccordion`, `FaqAccordion`, `ContactForm`), `src/pages/index.astro`, and `src/pages/404.astro`. `npx astro check` (`21 files: 0 errors, 0 warnings, 0 hints`) and `npm run build` (`2 pages: /index.html, /404.html`, 2 WebP-optimized logos, `sitemap-index.xml`) passed.
- **2026-12-01:** Updated `HeroSection.astro`, `src/data/home.ts`, and `global.css` to render all 11 real client names as clean text-only typographic wordmarks (`6×2` desktop / `4×3` tablet / `2×6` mobile hairline grid + `Your project next →` 12th cell), removing raster logo boxes per user feedback.
- **2026-12-01:** Fixed mobile horizontal overflow (`html { overflow-x: clip }`, `.statement-stage { overflow-x: clip }` clipping inactive `.hl-tip` popovers without breaking `position: sticky`, and `minmax(0, 1fr)` / `min-width: 0` grid track hardening).
- **2026-12-01:** Fixed `.statement-wrap` horizontal padding (`padding-block` instead of `padding` shorthand overriding `.wrap`) and tightened `.statement-stage` height (`162vh` desktop / `156vh` mobile, top-aligned `.statement-pin`) to remove excess top/bottom whitespace while keeping the curtain overlap smooth.
- **2026-12-01:** Upgraded the desktop navigation header and `ServicesDropdown` into a balanced 3-zone bar with a full-width, copyright-safe Digitelixx Mega-Menu (4 orange-underlined engineering discipline tabs, `2×2` capability links wired to `#services` accordion rows, bottom scoping action strip wired to `#contact` project-type selection, vertical hairline divider, and original angled-glass right spotlight pane on a light frosted porcelain surface).
- **2026-12-01:** Updated scrolled header (`.site-header.is-stuck`) and open Mega-Menu (`.site-header.has-mega-open` / `.mega-panel`) to Digitelixx's footer color (`#121316`) with automatic white logo swap (`digitelixx-logo-white.png`), crisp white typography, `rgba(255,255,255,0.12)` hairlines, high-contrast light `Get in touch` CTA, and safe `is-mobile-open` light-drawer restoration.
- **2026-12-01:** Added architectural reveal and tab-switch animations to the Services Mega-Menu: smooth backdrop scrim fade, top-down `clip-path` curtain unfurl on `.mega-panel`, staggered upward entrance across capability items & highlight strip, diagonal glass pane glide inside `.mega-art`, re-triggered content entrance via `key={activeTab.id}` on tab switches, and `prefers-reduced-motion` reset.
- **2026-12-01:** Fixed statement bottom-line clipping (`without compromising on quality.`) by restoring desktop `.statement-stage` runway to `210vh` so `#services` (`margin-top: -100vh`) starts `10vh` below the viewport edge until words reveal cleanly, while converting `<=820px` mobile to clean natural flow (`height: auto`, `position: static`, `#services { margin-top: 0 }`, zero dimming via `StatementReveal.tsx` overlap check) so mobile has balanced spacing with zero excess top/bottom void.
- **2026-12-01:** Redesigned `MobileMenu.tsx` and mobile drawer styles into an original `#121316` Digitelixx 2-level navigation drawer (dark header bar + white logo lockup + `×` close button, numbered `01–05` primary rows + Mumbai studio contact bar, sliding `Services` drill-down view with expandable `01–04` discipline accordions wired to `#services` & `#contact` pre-selection, and pinned full-width `Get in touch →` CTA footer).
- **2026-12-01:** Replaced black-and-orange-only accents across desktop Mega-Menu and Mobile Menu with Digitelixx's multi-pastel engineering palette (`#FFC266` amber, `#86D2FB` sky, `#A9A7F5` periwinkle, `#9EE3C7` mint, `#E9B1F6` pink) driven dynamically via `data-accent` / `--tab-accent`, multi-hue pastel ambient radial backdrop glow, gradient header active indicator, and dual-pastel glass panes.
- **2026-12-01:** Switched the footer, scrolled header, desktop Mega-Menu, and mobile drawer surface from near-black `#121316` to Digitelixx's cool graphite grey `--surface-dark: #3B3E46` (`rgba(59, 62, 70, 0.96)` when scrolled).
- **2026-12-01:** Replaced frosted/glass translucent menu elements (`.site-header.is-stuck`, `.mega-highlight`, `.mega-art`, `.mobile-menu`, `.m-highlight`) with flat solid Digitelixx brand colors: solid `#3B3E46` header/panel/drawer surfaces, solid pastel fills (`var(--tab-accent)`) with `#17181C` ink on highlight strips & mobile callouts, and solid secondary pastel geometric shapes inside `.mega-art`.
- **2026-12-01:** Tuned `.statement` container width (`max-width: min(1080px, 100%)`, `margin-left: clamp(0px, 8.5vw, 128px)`) and font scale (`clamp(25px, 3.15vw, 45px)`) in `src/styles/global.css` so the statement wraps cleanly into 4 lines on desktop without truncating copy.
- **2026-12-02:** Implemented the full multi-page SEO site architecture (`Digitelixx DOCS/SEO_SITE_ARCHITECTURE.md`, `src/data/sitemap.ts`, `src/components/PageShell.astro`, `src/pages/[...slug].astro`, `trailingSlash: 'always'`) covering Home (`index.astro` homepage layout intentionally preserved per instruction), Services (`/services/` + 6 core hubs + child capability routes), Solutions (`/solutions/`), Industries (`/industries/`), Our Work (`/our-work/` including CashMitra, Anand Enterprise, Magic Group), Global Development (`/global-development/`), Technologies (`/technologies/`), Resources (`/resources/`), and Company (`/company/`). Updated header nav (`Home | Services | Solutions | Industries | Our Work | Company | Let's Talk`), 6-tab Services Mega-Menu, 2-level Mobile Menu, and footer links (`Resources`, `Global Development`, `Technologies`).
- **2026-12-02:** Re-enabled the sticky curtain scroll animation on mobile (`<=820px`) cleanly via `--stmt-pin: clamp(410px, 56svh, 500px)` (`#services` overlapping by `calc(var(--stmt-pin) * -1)` with `calc(var(--stmt-pin) * 2 + 12vh)` stage height) and proportional `pinH` curtain calculation in `StatementReveal.tsx` — bringing back the full curtain overlap effect on mobile with compact spacing and zero premature text clipping.
- **2026-12-02:** Converted `#testimonials` on mobile/tablet (`<=1080px` only, desktop 3-col hairline grid unchanged) into a touch swipe horizontal scroll-snap slider matching Digitelixx's no-box UI (`TestimonialsSection.astro`, `global.css`, `SECTION_BLUEPRINT.md`), complete with segmented progress bars, `01 / 03` counter, and `←` / `→` hairline navigation buttons.
- **2026-12-02:** Tightened `#statement` mobile typography (`<=820px`: `font-size: clamp(19.5px, 5.25vw, 31px)`, flush left-align `.statement-wrap { width: 100% }`, `margin-left: 0`, `max-width: none`, and compact `--stmt-pin: clamp(340px, 48svh, 430px)`) so the mobile block aligns cleanly on the left and fits in 5 lines without changing desktop's 4-line layout.
- **2026-12-02:** Standardized every project card in `#work` (`CaseStudiesSection.astro`, `global.css`) to render **1st Project Showcase Stage (`.case-stage`) → 2nd Title + Description + Tag (`.case-cap`)** uniformly across all 4 case studies on desktop and mobile.
- **2026-12-02:** Built the Phase 1 `/company/contact-us/` Discovery Call & Enquiry page (`src/pages/company/contact-us.astro`, `DiscoveryCallPlanner.tsx`, `functions/api/book-call.ts`, `src/config/site.ts`, `.env.example`): 2-column engineering scoping layout with expectations checklist, 1-click email copy, project brief intake form, built-in Digitelixx interactive Date/Time/Timezone scheduler modal + Google Calendar link generator, and a Cloudflare Pages Function (`POST /api/book-call`) supporting Resend, Webhooks (`BOOKING_WEBHOOK_URL`), and Web3Forms.
- **2026-12-02:** Enforced the Global **0-Box Policy** in `Digitelixx DOCS/DESIGN_SYSTEM.md` and removed the card box wrapper from `.call-card` on `/company/contact-us/` (sits directly on the open `.contact-page` pastel-mesh + `.glass` canvas with underline inputs), fixed `input[type="tel"]` underline styling, and neutralized `-webkit-autofill` background fills across all forms.
- **2026-12-02:** Replaced the contact-page bottom expectations list with Digitelixx's 4 pastel icon contact rows (`Email`, `Phone`, `Studio`, `Hours` using `@lucide/astro` over `--c-yellow`, `--c-sky`, `--c-peri`, `--c-mint`) and hardened full mobile responsiveness (`<=1080px`, `<=720px`, `<=480px`) across `.contact-page` and `.slot-modal`.
- **2026-12-02:** Portaled `.slot-overlay` / `.slot-modal` to `document.body` (`createPortal`) with `z-index: 120` in `DiscoveryCallPlanner.tsx` so `.site-header` never overlaps the scheduler modal on mobile.
- **2026-12-02:** Completed the unified Desktop & Mobile Header/Navigation (`HeaderNavMenus.tsx`, `MobileMenu.tsx`, `Header.astro`, `src/config/site.ts`, `src/styles/global.css`) with bespoke zero-box `#3B3E46` layouts tailored to each menu (`Services` 6-tab switcher, `Solutions` 2×2 editorial hairline matrix, `Industries` 3-column numbered showcase, `Our Work` 3-row showcase covering only `Portfolio`, `Case Studies`, and `Project Stories`, and `Company` stacked grouped directory) plus full Level-2 mobile drill-downs and active-route states.
