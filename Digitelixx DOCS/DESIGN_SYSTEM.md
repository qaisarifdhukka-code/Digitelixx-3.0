# Digitelixx Design System & UI Direction Specification

> **Visual Source of Truth:** [`digitelixx-home.html`](../digitelixx-home.html) defines the exact UI direction for the entire Digitelixx website. Every color, font family, type scale, hairline border, radius, glass effect, and motion curve below is extracted directly from it. New sections (`Clients`, `Testimonials`, `FAQ`) must follow this exact Swiss/editorial design language without introducing generic AI/SaaS card clutter.

---

## 1. Color Palette

| Token / Variable | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--bg` | `#EEF0F4` | Page body canvas, Hero & Contact gradient base, mobile drawer bg, dropdown hover bg |
| `--paper` | `#FFFFFF` | Editorial sections (`.sec`), dropdown panels (`.menu-in`), UI mockups |
| `--ink` | `#17181C` | Primary headings (`h1`, `h2`, `h3`), revealed statement text, active links, hover borders |
| `--ink-2` | `#3B3E46` | Nav links, tech/client logo marks, contact subtitle, expertise copy |
| `--muted` | `#6C707A` | Section `.label` / `.eyebrow`, descriptions, case tags, step numbers, form labels |
| `--ghost` | `#BDC0CA` | Unrevealed words in `#statement` before scroll activation |
| `--line` | `rgba(23, 24, 28, 0.12)` | `1px` architectural hairlines (`.hero-sub`, `.logos` grid, `.cases` grid, `.stack-row`, `.m-link`) |
| `--orange` | `#FF6215` | Brand mark (`#dx-mark`), `.btn-dark` hover bg, location pins, KPI/chart highlights, `:focus-visible` outline, `::selection` bg |
| `--navy` | `#1B2A4A` | `DIGITELIXX` header wordmark `b` |
| `--dark` | `#2B2C30` | Default `.btn-dark` background, checked radio chip background |
| `footer-bg` | `#121316` | Global footer background (`#FFFFFF` text + `rgba(255,255,255,0.12)` divider) |

### Pastel Service & Accent Palette

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--c-yellow` | `#FFC266` | Service 01 (`Website development`), Case Study B shape (`#F3EDB6` tint) |
| `--c-sky` | `#86D2FB` | Service 02 (`Software development`), Case Study D shape (`#8CC9F3` tint) |
| `--c-peri` | `#A9A7F5` | Service 03 (`App development`) |
| `--c-mint` | `#9EE3C7` | Service 04 (`UI/UX & product design`) |
| `--c-pink` | `#E9B1F6` | Service 05 (`APIs, cloud & maintenance`) |

### Statement Highlight & Chip Pairs

| Class | Text Accent (`--accent`) | Chip Fill (`--chip`) |
| :--- | :--- | :--- |
| `.hl-purple` | `#8F7CF2` | `#E6E1FF` |
| `.hl-orange` | `#F4A12B` | `#FFEBCB` |
| `.hl-blue` | `#46B3F0` | `#D4EEFD` |
| `.hl-pink` | `#DB5EEB` | `#F8DCFB` |

### Mesh Gradients & Frosted Glass
- **Hero & Contact Canvas:** Layered radial gradients (`#FFD3A8`, `#AEBBFF`, `#F6D5F2`, `#FFE0C2`, `#C9D6FF`) over `linear-gradient(#EBEEF5, #EEF0F4)`.
- **Angled Glass Panes (`.pane i`):** `clip-path: polygon(0 var(--a, 14%), 100% 0, 100% calc(100% - var(--a, 14%)), 0 100%)`, white translucent linear gradient (`rgba(255,255,255,.8)` -> `.2` -> tint), `backdrop-filter: blur(8px)`, slow vertical `drift` (`10s ease-in-out infinite`) + subtle pointer parallax on `(pointer: fine)`.
- **Frosted Header (`.site-header.is-stuck`):** `rgba(238, 240, 244, 0.84)` with `backdrop-filter: blur(14px) saturate(1.4)` and `box-shadow: 0 1px 0 var(--line)`.
- **Open-Canvas Contact Form (`.form`):** Transparent background directly over the softened pastel mesh & glass panes (`.contact .glass { opacity: 0.45 }`, zero outer box), using 2-column underline inputs (`input`, custom-chevron `select`, auto-expanding `textarea`).
- **No Background Grids Rule (Locked 2026-12-04):** Never use repeating coordinate grids, square/line grids, dot-matrix grids, or ruled-line grids in hero or section backgrounds anywhere on the site. Keep backgrounds clean with solid `#EEF0F4` / `#FFFFFF` / `#3B3E46` surfaces, soft pastel radial washes, or clean geometric planes.

---

## 2. Typography

- **Heading Font (`--font-head`):** `'Inter Tight', 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif` (weights `300`, `400`, `500`, `600`).
- **Body Font (`--font-body`):** `'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif` (weights `400`, `500`, `600`).
- **Wordmark Font:** `'Poppins'` (weights `700`, `800`).
- **Phase 1 vs Phase 2 Loading:** Google Fonts `<link>` in Phase 1 standalone HTML; self-hosted `@fontsource/inter-tight`, `@fontsource/inter`, and `@fontsource/poppins` in Phase 2 Astro production build.

### Exact Type Scale

| Element | Size | Weight | Line Height | Letter Spacing | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Wordmark (`DIGITELIXX`)** | `18px` | `800` | `1` | `0.01em` | `Poppins`, `#1B2A4A` (white in footer); tagline `9.5px`, `500` |
| **Hero `h1`** | `clamp(40px, 5.2vw, 80px)` | `300` | `1.03` | `-0.04em` | `max-width: 12.6em` |
| **Scroll Statement (`.statement`)** | `clamp(26px, 3.5vw, 52px)` | `300` | `1.24` | `-0.03em` | `max-width: min(960px, 100%)`, `margin-left: clamp(0px, 14vw, 210px)` |
| **Section `h2` (`.sec h2`)** | `clamp(34px, 4.6vw, 68px)` | `300` | `1.04` | `-0.035em` | `max-width: 11em` |
| **Contact `h2` (`.contact h2`)** | `clamp(40px, 5.6vw, 88px)` | `300` | `1.02` | `-0.04em` | Editorial display scale |
| **Footer Big Copy (`.f-top p.big`)** | `clamp(28px, 3.2vw, 48px)` | `300` | `1.1` | `-0.035em` | `max-width: 14em` |
| **Eyebrow / Section `.label`** | `10.5px` | `500` | `1` | `0.14em` | Uppercase, `var(--muted)` |
| **Nav Links** | `13px` | `500` | normal | normal | `var(--ink-2)` |
| **Buttons (`.btn`)** | `13px` | `500` | `1` | normal | `13px 20px` (`.btn-sm`: `11px 16px`) |
| **Body Copy** | `16px` (`15px` prose, `13px` meta) | `400` | `1.55` | normal | `-webkit-font-smoothing: antialiased` |

---

## 3. Layout, Spacing, Radii & Motion

### Container & Vertical Rhythm
- **Container (`.wrap`):** `max-width: 1360px`, `width: 100%`, `margin: 0 auto`, `padding: 0 clamp(20px, 3.2vw, 44px)`.
- **Section Padding:** `.sec` uses `clamp(80px, 10vw, 150px) 0`; `.contact` uses `clamp(90px, 11vw, 170px) 0`; `.footer` uses `clamp(60px, 7vw, 100px) 0 28px`.
- **Background Rhythm Across Home Page Sections:**
  - `Hero` (`#EEF0F4` pastel mesh) → `Clients` (integrated `.strip` on `#EEF0F4` or dedicated light band) → `Services` (`#FFFFFF`) → `Case Study` (`#FFFFFF`, `padding-top: 0` or hairline-separated) → `Testimonials` (`#EEF0F4` or `#FFFFFF` alternating cleanly) → `FAQ` (`#FFFFFF` or `#EEF0F4` alternating cleanly) → `Form / Contact` (`#EEF0F4` pastel mesh) → `Footer` (`#121316`).

### Exact Border Radii (Strict — Zero Generic Pill/Card Slop)
- **Buttons (`.btn`), Dropdown items, Radio `.chips span`, Nav items:** `border-radius: 2px`
- **Structural Grids (`.logos`/Clients, `.cases`, `.acc`, `.form`, FAQ rows, Testimonial grid):** `0px` (sharp architectural corners divided by `1px solid var(--line)`)
- **UI Mockups inside Case Studies (`.mock`):** `8px` (`32px` phone frame / `26px` inner screen)
- **Statement Inline Icon Chips (`.chip`):** `0.16em`
- **Form Inputs:** `0px` bottom-border underline only (`border-bottom: 1px solid rgba(23, 24, 28, 0.28)`)

### Easing & Shadows
- **Motion Curve (`--ease`):** `cubic-bezier(0.22, 0.8, 0.2, 1)`
- **Shadows:** Used sparingly only on floating surfaces (`.menu-in`: `0 28px 60px -24px rgba(23,24,28,.3)`; `.mock`: `0 34px 64px -30px rgba(23,24,28,.4), 0 0 0 1px rgba(23,24,28,.06)`). Sections themselves stay flat and structured via `1px solid var(--line)` hairlines.

---

## 4. Anti-AI-Slop & Strict Zero-Box Policy (Entire Website)

**GLOBAL ZERO-BOX MANDATE:** Digitelixx uses **0 card boxes** across the entire website — both the Homepage and every inner/service/contact page. Never wrap forms, quotes, checklists, FAQs, pricing, or grid sections in white or grey container boxes, borders, or drop-shadow cards.

Every section, page, and form added to Digitelixx **must look authored by the same studio** that built `digitelixx-home.html`:

1. **Zero Box Components (Strict — Forms, Cards, Panels & Badges Included):** Never wrap content items, contact/booking forms, or lists in white/grey rectangular boxes (`background: #fff; border: 1px solid ...`), rounded containers (`rounded-xl`), or drop-shadow panels (`box-shadow`). All forms sit **directly on the open pastel-mesh or flat canvas** using bottom-border underline inputs only (including `input[type="tel"]` and transparent `-webkit-autofill` overrides), and multi-item content uses **only open `1px solid rgba(23, 24, 28, 0.12)` horizontal/vertical hairlines**. Only interactive UI overlays that float over page text (e.g., dropdowns, modal dialogs, and Case Study device mockups) may carry a surface/shadow.
2. **Same-Line Baseline Alignment:** In multi-column rows (`Clients`, `Testimonials`), align index numbers/tags, headings/quotes, and footers across a single horizontal row using CSS Grid (`grid-template-rows` / flex column alignment) so every column stays visually crisp and balanced.
3. **No Star Ratings or Avatar Circles:** Testimonials must NOT contain 5-star yellow SVGs, stock circular headshots, or floating quotation-mark badges. Rely on `300`-weight `Inter Tight` typography, `→` lead arrows, sharp minimal pastel accents (`clip-path` parallelogram or `2px` color bar), and clean attribution baselines.
4. **Consistent `sec-head` Anatomy:** Every major section opens with a `300`-weight `Inter Tight` `<h2>` on the left and either a `10.5px` uppercase tracked `.label` or `.head-aside` on the right.
5. **Unified Interactive Mechanics:** `FAQ` uses the same CSS `grid-template-rows: 0fr -> 1fr` transition and `--ease` timing as the `Services` accordion (styled in open `1px` horizontal hairline rows with zero card boxes).
6. **Respect `prefers-reduced-motion`:** All scroll reveals, hover shifts, and glass animations cleanly degrade when `prefers-reduced-motion: reduce` is active.

---

## 5. Responsive Breakpoints

| Breakpoint | Target | Key Layout Behavior |
| :--- | :--- | :--- |
| `> 1080px` | **Desktop** | Full primary nav + dropdown, `4`-col or `5`-col grids, `2`-col `.cases` & `.contact-grid` |
| `<= 1080px` | **Tablet / Small Laptop** | Hide desktop `.primary` & `.nav > .btn`; show `.burger` & fullscreen `.mobile-menu`; stack `.contact-grid`, `.f-top`, and 2-col splits (`1fr`) |
| `<= 820px` | **Small Tablet / Large Mobile** | Stack `.sec-head` vertically (`head-aside` left-aligned); `.cases` collapses to `1fr`; `.acc-copy` uses `min-height` (no text clipping) with `--go-w: 76px`; `.statement` resets `margin-left: 0` |
| `<= 720px` | **Mobile Portrait (`375px`+)** | `.logos` / Clients grid collapses to `2` columns (`repeat(2, 1fr)`) with clean inner hairlines; footer columns stack cleanly (`1fr 1fr` + full-width address); `.hero-inner` tightens top padding (`150px`) |

---

## 6. Motion, Scroll Reveal & Interactive Polish Standard (All Pages)

Every inner, company, service, solution, industry, and work page **must match the homepage's kinetic craft and scroll smoothness**. Never ship static/flat sections on secondary pages — reuse the existing global motion primitives and follow these five rules:

1. **Above-the-Fold Entrance Stagger (`.rise` + `--i`):**
   - Stagger hero breadcrumbs/eyebrow (`--i: 0`), `<h1>` (`--i: 1`), hero lead + CTA (`--i: 2`), and hero metrics/strips (`--i: 3`) via `global.css` `.rise` (`translateY(28px)` -> `none`, `1s var(--ease)`).
   - Edge structural accents (e.g. BG 11's orange vertical signal bar) animate cleanly into place (`scaleY(0 -> 1)`).
2. **Universal Scroll Reveals (`BaseLayout.astro` `.reveal` + `--dl` Stagger):**
   - [`BaseLayout.astro`](../src/layouts/BaseLayout.astro) observes every `.reveal` element via `IntersectionObserver` (`threshold: 0.12`, `rootMargin: '0px 0px -6% 0px'`) and applies `.in` (`0.9s var(--ease)` in [`global.css`](../src/styles/global.css)).
   - Apply `.reveal` to **every section heading (`.sec-head`)**, intro block, grid item, timeline step, sticky list row, ledger cell, and closing CTA band.
   - Multi-column cards/rows and sequential list items must stagger cleanly with `style="--dl: ..."` (`0.06s–0.10s` step increments, keeping max row delay modest so fast scrolling never feels blocked).
3. **Scroll-Linked Architectural Depth (GPU `translate3d`):**
   - Decorative backdrop facets, hatches, and hairline shards should respond gently to scroll progress (`requestAnimationFrame` + `translate3d(0, ..., 0)` with overscan top/bottom offsets so edges never clip).
   - **Sticky Safety Rule:** Any section with `position: sticky` (like left intro columns beside scrolling feature lists) **must use `overflow-x: clip`** — never `overflow: hidden` — and keep parallax transforms strictly on background layers, never on the sticky parent itself.
4. **Line Draw-Ins & Scroll-Focused Rows:**
   - Timeline/process divider rules draw left-to-right (`scaleX(0 -> 1)`) when their parent `.reveal` enters view.
   - Sticky split-column lists track active viewport position or hover (`.is-active` row hairline accent + subtle icon elevation) so scrolling through multi-item capability bands feels responsive and alive.
5. **Tactile Hover Micro-Physics & Accessibility:**
   - Skewed geometric swatches/icons lift and tilt on hover (`translateY(-5px) rotate(-3deg)`, `transition: transform .45s var(--ease)`), matching homepage `.t-shape`.
   - Step nodes scale gently (`1.06`), directory/ledger hairlines deepen to `var(--ink)` (or `#fff` on dark `#3B3E46`), and directional arrows slide `translateX(4px)`.
   - **Always honor `prefers-reduced-motion: reduce`**: both CSS rules and any `requestAnimationFrame` scroll listeners must immediately bypass/disable motion when reduced motion is preferred.
