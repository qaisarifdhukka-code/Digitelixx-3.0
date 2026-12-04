# Client Working Preferences & Guardrails (`DIGITELIXX`)

> **Read Before Building Any New Page or Editing Any Existing Page:** This document captures every design preference, copy rule, layout fix, and communication habit observed directly from client feedback across the project (including building `/company/about-us/`, `/company/our-approach/`, `/company/our-process/`, the `/ui-kit/`, navbar, and homepage). Follow these rules strictly so the same mistakes are never repeated.

---

## 0. Global Page Workflow & Visual Freshness Mandate (Locked 2026-12-03)

Every task falls into one of two scenarios, and **both scenarios share the same UI & visual freshness rules below**:

1. **Scenario 1 — Edit an Existing Page:**
   - Edit the existing page strictly according to the user's specific requirements, **while applying all Scenario 2 UI, section design, and freshness rules below**.
2. **Scenario 2 — Create a New Page (Per Menu Bar / Sitemap):**
   - Build a complete new page matching its menu-bar route, focused on bespoke **UI and section design**.

### Shared UI & Section Design Rules (Apply to Both Scenario 1 & Scenario 2)
- **UI Kit & Completed Pages Are References (Max 1–2 Exact Reuses Site-Wide):** Previously completed pages (`Home`, `About Us`, `Our Approach`, `Our Process`, `Contact Us`) and `/ui-kit/` (section designs & background colors/systems) are reference material. You may use the same section design/pattern **at most 1–2 times across the entire website** — never repeat the same layout endlessly across pages.
- **Completely New, Refreshed & Different Look:** Every new or edited page must look **completely new, refreshed, and visually different** from other completed pages — vary section architecture, compositions, visual rhythm, interactive mechanics, and background treatments while staying cohesive with Digitelixx's 0-box, hairline, and typographic brand direction.

---

## 1. Workflow & Communication Rules

1. **Confirm Requirements First Before Executing Large Changes:**
   - When the client pastes content or asks for a new page, **repeat back the page structure, UI kit components, backgrounds, and edits clearly first** and wait for confirmation (`"yes go for it"`) before writing full page files.
2. **Full Permission to Adapt/Trim Pasted Copy for UI Fit:**
   - If raw pasted text is too long, repetitive, or creates awkward line wraps in a layout slot, **trim and tighten it cleanly** so typography, grids, and visual rhythm stay balanced — never force bloated copy into tight UI slots just because it was pasted verbatim.
3. **Never Push to GitHub Automatically:**
   - Keep verified work local until the client explicitly asks to commit or push.
4. **Pure Engineering Scope (Zero Digital Marketing):**
   - Digitelixx is a Mumbai technology engineering company (websites, custom software, mobile apps, ecommerce, SaaS, APIs). Never introduce SEO agency, ad management, or social media marketing claims.

---

## 2. Visual, UI & Zero-Box Non-Negotiables

1. **Strict 0-Box Policy Across Every Page:**
   - Open canvas (`#EEF0F4`, `#FFFFFF`, `#3B3E46` dark graphite) divided **only by `1px` hairlines** — zero white/grey card rectangles, zero bordered boxes around forms/copy/stats/switchers, zero rounded pill tag clutter, zero 5-star ratings or circular avatars.
   - If a section looks like a boxed/framed card widget (e.g., an enclosed interactive panel with a left color border), remove or flatten it onto an open grid.
2. **No Background Grids Anywhere on the Website (Locked 2026-12-04):**
   - **Never** use repeating coordinate grids, square/line grids, dot-matrix grids, or horizontal/vertical ruled-line grids in any hero or section background (`background-image` + `background-size` grids).
   - Use clean flat surfaces (`#EEF0F4`, `#FFFFFF`, `#3B3E46`), soft pastel radial washes, or clean geometric planes/glass panes instead; `1px` hairlines are strictly for structural content dividers, never decorative background grids.
3. **Low-Copy, Anti-Clutter Rule (Locked 2026-12-04):**
   - Keep every section crisp, airy, and scannable — avoid long multi-sentence paragraphs, dense bullet walls, or excessive text inside grid cells.
   - Aim for **1 short sentence (8–16 words)** per card/cell summary, hero aside, and section intro; let whitespace, typography, and `1px` hairlines breathe.
4. **Signature Minimal Components (Locked 2026-12-04):**
   - Multi-column value/scope/principle strips should use Digitelixx's **skewed pastel swatch (`clip-path: polygon(0 18%, 100% 0, 100% 82%, 0 100%)`) + `01–04` index** above `Inter Tight` headings and `1px` vertical hairlines.
   - Step-by-step timelines/processes should use **numbered pastel circle nodes (`01–06`) paired with a horizontal `1px` hairline rule** above crisp titles and 1-sentence copy.
5. **Same UI Kit Language & Clean Transitions:**
   - Follow [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) and match the approved `/ui-kit/` backgrounds/concepts cleanly instead of inventing generic AI-template visuals.
   - Always check font sizing on inner `h1` and `h2` against Tailwind CSS v4 Preflight (`global.css` `.sec h2` does not automatically apply to custom classes like `.ab-sec h2` or `.ab-close h2` unless explicitly styled).

---

## 3. Specific Layout & Scroll Corrections Already Flagged by Client

Do **NOT** make these mistakes again on any future page:

1. **Inner Page Hero = Compact, Clean Light Kit Backdrop, 2-Line Headline, Minimal Copy + Stats Only:**
   - Inner heroes must **not** be tall full-screen heroes (`hero section needs small section`) and must **never** feel clustered with text — keep only necessary, concise copy (1-line intro + crisp single-line stats without extra paragraphs).
   - Do **not** put bulky dark/heavy backgrounds or extra right-hand checklists/bullets inside the hero if crisp light/minimal styling works better — use clean UI Kit editorial backgrounds (like `BG 11` 45° fine hatch + orange vertical bar) with **eyebrow + 2-line max desktop `h1` + short intro + single primary CTA + bottom hairline stats strip**.
   - **2-Line `h1` Check:** Tune `font-size` (`clamp(29px, 3.45vw, 50px)`) and `max-width` (`~29ch`) so the desktop hero headline wraps cleanly into **2 lines**, not 3–4 lines.
2. **Never Let Asymmetric Split Intro Columns Look "Broken":**
   - Left column (`eyebrow + h2 + lead`) and right column (`prose + divider`) must hold visual balance — avoid tight `max-width: 11ch` on a single left heading that squeezes it into a narrow 4-line stack while leaving empty whitespace below it. Give the left column a clear balanced lead (`WHO WE ARE` pattern) and align `gap` / column proportions cleanly.
3. **Sticky Split Columns Must Actually Stick While Scrolling:**
   - In asymmetric dark/light split sections (like `#what-we-build`), the **left column must stay sticky** while the right column scrolls smoothly past it.
   - **CSS Rule:** Never put `overflow: hidden` on any section containing `position: sticky` — use `overflow-x: clip` on the section outer container and put `overflow: hidden` only on an absolute inner background layer.
   - Set sticky `top` cleanly below the floating/fixed header (`clamp(110px, 16vh, 150px)`) and give right-hand rows generous padding so scrolling spans meaningfully beside the sticky intro.
4. **Pre-Footer Closing CTA Band Must Be Low-Height:**
   - Never ship a tall `320px–380px` pre-footer CTA band. Keep closing CTA sections compact (`padding: clamp(32px, 3.8vw, 50px) 0`), vertically centered (`align-items: center`), concise (`clamp(26px, 2.65vw, 38px)` headline), and clean directly above the dark footer.
5. **Drop Redundant or Filler Sections:**
   - If a section repeats the same message already covered in the Hero + Intro (or looks boxy/out of place), drop it rather than padding page length.

---

## 4. Mandatory Scroll Animation & Polish Checklist (Per `DESIGN_SYSTEM.md` §6)

Never hand over a static secondary page — every inner page must feel as responsive and polished on scroll as the homepage:

1. **Above-the-fold `.rise` stagger** (`--i: 0..3`) on hero elements + crisp draw-in on structural accent lines/bars.
2. **Global `.reveal` (`IntersectionObserver`) + `--dl` cascades** on every `.sec-head`, intro block, grid item, timeline step, sticky list item, and closing CTA.
3. **Scroll-linked GPU `translate3d` depth** on decorative background facets/hatches (`requestAnimationFrame`, throttled, with overscan edges and no sticky-parent transform breakage).
4. **Line draw-ins (`scaleX(0 -> 1)`)** on timeline/process rules + **active scroll focus (`.is-active`)** on dark sticky capability rows.
5. **Homepage hover micro-physics:** Skewed swatch tilt (`translateY(-5px) rotate(-3deg)`), node lift/scale, directional arrow nudges (`translateX(4px)`), hairline brightening, plus `.reveal:hover { transition-delay: 0s; }` and full CSS transition property pairing so `.js .reveal` never overrides hover transitions.
6. **Respect `prefers-reduced-motion: reduce`** in both CSS and JS listeners.

---

## 5. Pre-Delivery Verification Before Reporting Done

1. Confirm `npx astro check` reports `0 errors, 0 warnings, 0 hints` and `npm run build` compiles all static pages cleanly.
2. Check responsive behavior (`1440px` desktop + `<= 1080px` tablet + `375px` mobile), hero 2-line wrap, sticky scroll mechanics, compact CTA height, and 0-box purity.
