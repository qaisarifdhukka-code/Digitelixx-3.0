# Digitelixx Section-by-Section Blueprint

> **Mandatory Section Sequence (from client flowchart):**
> **Header** → **1. Hero Section** → **2. Clients** → **3. Services** → **4. Case Study** → **5. Testimonials** → **6. FAQ** → **7. Form** → **8. Footer**
>
> **Build Sequence:**
> 1. **Stage 1:** Build the complete Home page from scratch in pure **HTML / CSS / JS** following this blueprint 1:1.
> 2. **Stage 2:** Rebuild the approved Home page and expand inner pages using **Astro + TypeScript + Tailwind CSS + React Islands** ([`TECH_STACK.md`](./TECH_STACK.md)).

---

## Global Chrome: Header & Mobile Navigation

- **UI Direction Ref:** `digitelixx-home.html:56–89, 360–396, 673–697`
- **Desktop (`> 1080px`):**
  - Fixed header (`inset: 0 0 auto 0`, `z-index: 60`, `20px 0` padding); transitions to frosted `.is-stuck` (`11px 0`, `rgba(238,240,244,0.82)`, `backdrop-filter: blur(14px)`, `1px` bottom border).
  - Left: Official Digitelixx header logo PNG (`DIGITELIXX LOGO.png`, `250×50`, rendered at `30–36px` height); favicon uses `DIGITELIXX LOGO FEVICON.png` (`200×200`).
  - Primary nav: `Case studies` (`#work`), `Services` dropdown (`#services` — items scroll to `#services` and open the matching accordion panel!), `Testimonials` (`#testimonials`), `FAQ` (`#faq`).
  - Right: `.btn.btn-dark.btn-sm` (`Get in touch` -> `#contact`).
- **Mobile (`<= 1080px`):**
  - `.burger` (`44×44px`) opens fullscreen `#mobileMenu` (`var(--bg)`), displaying oversized `Inter Tight` `300`-weight links (`Case studies`, `Services`, `Testimonials`, `FAQ`) + `Get in touch ->`.
  - **Fix over reference prototype:** Sync hover/click `aria-expanded` on `#svcMenu`, move focus into `#mobileMenu` on open, and restore focus to `#burger` on `Escape` / close.

---

## Section 1: Hero Section

- **Source Requirement:** `Hero Section` (from client diagram)
- **UI Direction Ref:** `digitelixx-home.html:90–143, 400–443, 709–767`
- **Visual Spec:**
  - `.hero` with 5-layer pastel radial mesh gradient + 7 angled frosted `.pane` shapes (`clip-path: polygon(...)`, `backdrop-filter: blur(8px)`, subtle pointer parallax on fine pointers).
  - `.hero-inner` (`padding-top: clamp(170px, 31vh, 320px)`):
    - Single `<h1>` (`clamp(40px, 5.2vw, 80px)`, `Inter Tight 300`, `line-height: 1.03`, `letter-spacing: -0.04em`).
    - `.hero-sub` (`border-bottom: 1px solid var(--line)`, `padding-bottom: 34px`): engineering positioning summary (**websites, custom software, web & mobile applications — zero digital marketing**) + `→` lead arrow + single-team delivery note + right-aligned `.hero-meta` (`Mumbai, India` with orange location pin SVG + `Website, software & app engineering`).
  - `.statement-stage` / `.statement-pin` (`#statement`): Pinned sticky stage (`height: 100vh`) with word-by-word scroll-reveal paragraph (`clamp(26px, 3.5vw, 52px)`, `Inter Tight 300`), `.hl` interactive proof spans (`websites`, `custom software`, `mobile apps`, `cloud APIs`), and a `.statement-scrim` curtain that smoothly dims as `#services` (`margin-top: -100vh; z-index: 3`) slides upward over it.

---

## Section 2: Clients

- **Source Requirement:** `Clients` (from client diagram, directly below Hero)
- **UI Direction Ref:** `6×2` hairline grid (`4×3` tablet `<= 1080px`, `2×6` mobile `<= 720px`) displaying all **11 client wordmarks in clean text** (`Magic Group`, `Faceman`, `Dhukka Group`, `Enlivn`, `CashMitra`, `La Fantacia`, `Naaz Restaurant`, `Hotel Naaz`, `Planet Muscle`, `Khadija`, `Yash Raj`) plus `Your project next →` (`#contact`) in cell 12.
- **Visual & Anti-AI-Slop Spec:**
  - Uppercase tracked `.eyebrow` (`10.5px`, `0.14em`, `var(--muted)`, `CLIENTS WHO BUILD WITH US`).
  - Uses `box-shadow` inner hairlines (`var(--line)`) with **zero outer box border** and **zero rounded pill cards**.
  - Pure typographic marks (`.lg`, `.lg-serif`, `.lg-mono`, `.lg-wide`, `.lg-pop`) at `opacity: 0.78` → `1` on hover (no raster PNG logo boxes).

---

## Section 3: Services

- **Source Requirement:** `Services ✓` (from client diagram)
- **UI Direction Ref:** `digitelixx-home.html:146–171, 446–481, 699–708`
- **Visual Spec:**
  - White `#FFFFFF` `.sec` canvas (`#services`).
  - `.sec-head`: `<h2>See tangible outcomes</h2>` left + `<span class="label">What we do</span>` right.
  - `.acc` 5-row interactive single-open accordion (100% development & product engineering — no digital marketing):
    1. `01 → Website development` (`--c-yellow: #FFC266`) — fast web platforms, corporate sites, booking portals, e-commerce
    2. `02 → Software development` (`--c-sky: #86D2FB`) — custom web software, internal dashboards, ERP/CRM & workflow automation
    3. `03 → Mobile app development` (`--c-peri: #A9A7F5`) — Android & iOS applications built for reliability and speed
    4. `04 → UI/UX & product design` (`--c-mint: #9EE3C7`) — user flows, interface systems, and interactive prototypes before code
    5. `05 → APIs, cloud & maintenance` (`--c-pink: #E9B1F6`) — third-party integrations, scalable hosting, and ongoing engineering support
  - Opening an item (via hover, scroll-hover under pointer, click, or nav selection) slides `.num` (`01 →`) into view, expands `.acc-panel` smoothly (`grid-template-rows: 0fr -> 1fr`, `0.55s var(--ease)`), and reveals the right-side `.acc-go` arrow column (`border-left: 1px solid rgba(23,24,28,.16)`).
  - **Mobile Fix:** Use `min-height: clamp(150px, 15vw, 230px)` (instead of fixed `height`) on `.acc-copy` so expanded copy never clips on `375px` screens or zoomed fonts.

---

## Section 4: Case Study

- **Source Requirement:** `Case Study` (from client diagram)
- **UI Direction Ref:** `digitelixx-home.html:173–231, 484–552`
- **Visual Spec:**
  - White `#FFFFFF` `.sec` canvas (`#work`, `padding-top: 0` seamlessly continuing below Services).
  - `.sec-head`: `<h2>Effective digital product development</h2>` left + `.head-aside` right (`p` + `.btn.btn-dark.btn-sm` `Start a project`).
  - `.cases` 2-column hairline-bordered grid (`border-inline: 1px solid var(--line)`, `.col + .col` `border-left`, `.case + .case` `border-top`):
    - **Card A (`.case--s`):** Travel platform browser mockup + slanted `.sh-a` polygon (`Al-Kabeer Tours & Travels`).
    - **Card C (`.case--bottom.case--l`):** Custom software dashboard mockup + dark sidebar + KPI & bar chart + slanted `.sh-c` polygon.
    - **Card B (`.case--l`):** Tilted smartphone app mockup (`rotate(7deg)`) + slanted yellow `.sh-b` polygon (`#F3EDB6`).
    - **Card D (`.case--s`):** Corporate site browser mockup + slanted sky `.sh-d` polygon (`#8CC9F3`, `ETO · Enterprise Technology Organization`).
  - Hovering lifts `.mock` (`translateY(-10px)`) and `.shape` (`translateY(-6px)`) with `0.7s var(--ease)`.
  - **Responsive (`<= 820px`):** Collapses to `1fr`, replaces vertical column divider with horizontal `border-top: 1px solid var(--line)`.

---

## Section 5: Testimonials *(New Section — Digitelixx No-Box Editorial Direction)*

- **Source Requirement:** `Testimonials` (from client diagram, directly below Case Study)
- **UI Direction Ref:** Built strictly in `digitelixx-home.html`'s open no-box hairline column style (identical architectural DNA to the `.steps` row and `.cases` hairlines — zero boxed cards!).
- **Visual & Anti-AI-Slop Spec:**
  - **Canvas:** `#EEF0F4` (`var(--bg)`) so it separates cleanly from the `#FFFFFF` Case Studies section above and `#FFFFFF` FAQ below.
  - **Header (`.sec-head`):** `<h2>` (`clamp(34px, 4.6vw, 68px)`, `Inter Tight 300`) left + `.label` (`Client feedback`) right.
  - **Open Hairline Column Row (`.t-grid`):**
    - `3-column` horizontal row (`repeat(3, 1fr)`, `border-top: 1px solid var(--line)`), separated strictly by `1px solid var(--line)` vertical column dividers (`padding: 34px 32px 12px 0`, `.t-item + .t-item { padding-left: 32px; border-left: 1px solid var(--line); }`) — **zero box backgrounds, zero borders around cards, zero shadows**.
    - **Same-Line Horizontal Alignment:** Every column aligns across the row at identical vertical positions:
      1. Small slanted pastel shape accent (`26×26px` `clip-path` parallelogram in `--c-yellow`, `--c-sky`, `--c-peri` — matching `.step-shape` DNA) + aligned `10.5px` uppercase project-type label (`01 / WEB PLATFORM`, `02 / CUSTOM SOFTWARE`, `03 / MOBILE APP`).
      2. Editorial quote (`<blockquote>` in `Inter Tight 300`, `clamp(19px, 1.6vw, 24px)`, `line-height: 1.38`, `letter-spacing: -0.02em`) with `→` lead arrow.
      3. Bottom attribution line (`margin-top: auto; padding-top: 24px; border-top: 1px solid var(--line)`) aligned cleanly along the bottom baseline across all columns.
    - **Strictly Forbidden:** Boxed cards, star ratings, circular stock avatars, floating quote icon circles, or `border-radius > 2px`.
  - **Mobile Slider (`<= 1080px`):** Converts `.t-grid` on mobile/tablet only into a touch scroll-snap horizontal slider (`scroll-snap-type: x mandatory`, `100%` slide width inside `.wrap` hairlines, no boxed cards) paired with `.t-nav` segmented progress bars (`01 / 03`) and crisp `←` / `→` hairline arrow buttons. Desktop remains a static `3`-column hairline grid.

---

## Section 6: FAQ *(New Section — Digitelixx Full-Width Editorial Rows)*

- **Source Requirement:** `FAQ` (from client diagram, directly below Testimonials and above Form)
- **UI Direction Ref:** Full-width hairline accordion rows paired with `digitelixx-home.html` typography (`Inter Tight 300`) and `--ease` `0fr -> 1fr` expansion — **zero boxes**.
- **Visual & Anti-AI-Slop Spec:**
  - **Canvas:** White `#FFFFFF` `.sec` canvas (`#faq`) so it contrasts cleanly between `#EEF0F4` Testimonials above and `#EEF0F4` pastel-mesh Form below.
  - **Header (`.sec-head`):** `<h2>FAQ</h2>` left (`clamp(34px, 4.6vw, 68px)`, `Inter Tight 300`) + `<span class="label">Before we build</span>` right.
  - **Full-Width Hairline List (`.faq-list`):**
    - 6 concise, agency-relevant engineering questions (`What types of projects does Digitelixx build?` through `How do we start a project with your team?`), all starting collapsed.
    - Each `.faq-item` (`border-bottom: 1px solid var(--line)`):
      - `<button class="faq-btn" aria-expanded="false" aria-controls="...">`: displays a crisp left `↓` arrow (`.faq-arr`, rotating `180deg` -> `↑` in `var(--orange)` when open) + large `Inter Tight 300` question (`clamp(22px, 2.7vw, 40px)/1.22`, `letter-spacing: -0.03em`) with a clean underline on hover/open.
      - Expandable answer panel using `display: grid; grid-template-rows: 0fr -> 1fr; transition: grid-template-rows 0.45s var(--ease);` aligned cleanly under the question text (`padding-left: calc(20px + var(--faq-gap))`, `0` on `<= 480px`).

---

## Section 7: Form (Contact Section)

- **Source Requirement:** `Form` (from client diagram, above Footer)
- **UI Direction Ref:** Open no-box form directly on Digitelixx's `.contact` pastel radial mesh + `.glass` panes (`digitelixx-home.html` palette & underline inputs).
- **Visual Spec:**
  - `.contact` full-bleed pastel radial mesh gradient + 4 angled frosted `.pane` elements.
  - `.contact-grid` (`1fr 1.05fr`, `align-items: start`):
    - Left (`.contact-copy`): `<h2>Have an idea? Let's build the product.</h2>` + `.sub` + hairline `.contact-meta` strip (`Direct email: hello@digitelixx.com`, `Studio: Malad West, Mumbai`).
    - Right: **Box-free `.form` directly on the open canvas** (`background: transparent; border: 0; padding: 0;`):
      - Row 1 (`.field-row`): `Your name *` + `Work email *` underline inputs (stacking `1fr` on `<= 720px`)
      - Row 2 (`.field-row`): `Project type *` (custom chevron underline `<select>`) + `Target timeline` (`<select>`)
      - Row 3: `Project brief *` (auto-expanding `resize: none` underline `textarea`)
      - Row 4 (`.form-foot`): `.btn.btn-dark` (`Send enquiry →`) + `Replies within 1 business day · NDA on request` + `#formNote` & `.is-invalid` underline highlights.
  - *(Stage 1 uses client-side validation + `mailto:` fallback or mock success note; Stage 2 supports optional static form endpoint / Cloudflare Worker without changing the form UI.)*

---

## Section 8: Footer

- **Source Requirement:** `Footer.` (from client diagram)
- **UI Direction Ref:** 3-tier architectural dark `#121316` footer styled strictly in Digitelixx's orange `#FF6215` + white `Poppins`/`Inter Tight` identity (`digitelixx-home.html` palette).
- **Visual Spec:**
  - `#121316` dark background, `clamp(64px, 8vw, 110px) 0 30px` padding.
  - **Tier 1 (`.f-top`):** `1.15fr 2fr` split — Left `.f-studio` (Digitelixx studio address in Malad West, Mumbai + `hello@digitelixx.com`); Right `.f-cols` (3 columns: `Explore`, `Services`, `Capabilities` sub-grouped into `Web & Product` and `Software & Apps`).
  - **Tier 2 (`.f-mid`):** Framed between two `1px solid rgba(255,255,255,0.12)` horizontal hairlines — Left oversized official white Digitelixx logo (`DIGITELIXX LOGO WHITE COLOR FOR FOTTER.png`, `781×156`, rendered at `46–74px` height); Right editorial `→ Get in touch` CTA + `Selected case studies` / `Engineering FAQ` links.
  - **Tier 3 (`.f-bottom`):** Dynamic `© YYYY Digitelixx. All rights reserved.` left + `Back to top ↑` (`#top`) right.
