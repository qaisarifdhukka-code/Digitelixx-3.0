# `https://tsh.io/` Homepage Observation Notes (UI Components & Scroll Animations)

> **Scope:** Live Chrome DevTools inspection of **`https://tsh.io/` homepage only** (plus `375×812` mobile viewport check). Every item below reflects direct visual, DOM, and computed-style observations from the live page.

---

## 1. Visual System, Typography & Palette

- **Detected Frontend Stack:** Next.js (Turbopack) + Tailwind CSS + Storyblok CMS (`a.storyblok.com` media) + Swiper (testimonial carousel) + Cookiebot (floating circular dark cookie button fixed bottom-left).
- **Typography:**
  - **Primary UI & Display Font:** `Everett` (`Everett_Light`, `Everett_Regular`, `Everett_Medium`, fallback `"everett Fallback"`), paired with `Inter` (`Inter_Regular`, `Inter_Medium`).
  - **Hero `h1.heading-large`:** `80px / 82px` desktop (`60px / 62px` tablet `>=768px`, `40px / 40px` mobile), `font-weight: 400`, `letter-spacing: -0.04em` (`-3.2px`), `text-wrap-style: balance`, color `rgb(59, 62, 63)` (`#3B3E3F`).
  - **Statement `.heading-small`:** `48px / 54px` desktop (`44px / 48px` tablet, `28px / 31px` mobile), `font-weight: 400`, `letter-spacing: -0.04em`.
  - **Editorial Styling:** Mixed-weight headlines inside case study cards (muted/regular lead-in paired with darker medium emphasis) and directional arrows (`→`, `↓`, `↑`) integrated directly into headings, links, buttons, and accordions.
- **Surfaces & Color System:**
  - **Base Surfaces:** Pure `#FFFFFF`, soft cool off-white (`#EFF2F5` / `#F1F3F6`), dark charcoal `rgb(68, 72, 73)` (`#444849`, Tailwind `bg-brand-greyscale-700`) for scrolled header, mega-menus, primary buttons, and footer; pastel prism washes (warm peach/amber → lavender → sky/cyan).
  - **4 Core Brand Accents:**
    1. **Warm Amber / Peach** — Platform Modernization / `unblock delivery`
    2. **Sky Blue / Cyan** — Software Delivery / `ship new ideas`
    3. **Periwinkle / Lavender** — Scaling Up Team / `scale fast` / active mega-menu tab underline / Agentic Collections
    4. **Orchid / Magenta-Pink** — Ship AI
- **Geometry & Signature Visual Motif:**
  - **Sharp `0px` corners** on primary CTA buttons, stacked outcome cards, and dropdown panels; `~6–8px` subtle rounding only on inner UI mockups.
  - **`1px` hairline dividers** structure the hero bottom edge, 5×2 client logo grid, case study columns, testimonial carousel columns, FAQ rows, metrics strip, and footer sections.
  - **Two-Step Sawtooth / Staircase Diagonal Cut:** Used consistently across translucent hero/pre-footer glass planes, image/illustration masks on every case study thumbnail and client portrait, and chamfered micro-badges (`scale fast`, `unblock delivery`, `ship new ideas`, `CORE CAPABILITIES`).

---

## 2. Header & Mega-Menu Components

- **Top-Level Bar:**
  1. `The Software House` logo (`logo-dark.svg` at `y=0`, swaps to `logo-white.svg` on dark scrolled/open state)
  2. `Solutions v` — full-width dark charcoal (`#444849`) mega-menu with **4 horizontal tabs** (active tab has a periwinkle bottom border):
     - *Platform Modernization* (default): chamfered icon + `CORE CAPABILITIES`, 2×2 link grid with muted quote sublabels (`→ Modernization`, `→ Post-M&A integration`, `→ Frontend modernization`, `→ Data migration`) + highlighted `ENTRY POINT` card (`→ Modernization Roadmap Sprint™`, `ENTRY POINT` outlined badge, `5 days · We don't know where to start`, square `→` icon box); right column separated by vertical hairline showing `→ AI agents, led by engineers.`, underlined `SEE HOW WE SHIP 40% FASTER` link, and sawtooth-masked graphic.
     - *AI*, *Software Delivery*, *Specialists on Demand* tabs.
  3. `Sprints™ v` — dark mega-menu split (`Not ready for a full engagement?` / `Get a result in days — then decide.` + 4 sprint links + `EXPLORE MORE`).
  4. `Case studies` — direct link.
  5. `Industries v` — dark mega-menu (`Industries we know by heart.` + numbered `01 → Fintech` with `CORE` badge, `02 → Travel`, `03 → Marketplace`).
  6. `Company v` — dark mega-menu split (`Built for long-term product partnerships.` + `COMPANY` links incl. `Career` with `WE'RE HIRING` badge + `INSIGHTS` links + subtle geometric prism watermark).
  7. **CTA:** Sharp rectangular button `Get in touch` (dark at `y=0`, inverts to white with dark text when header turns dark).

---

## 3. Homepage Sections & UI Components (Top to Bottom)

| # | Section | Background | Layout & UI Components Observed |
| :-: | :--- | :--- | :--- |
| **1** | **Hero** | Warm peach → blue/lavender gradient + sawtooth glass planes | `80px` H1 (`"The engineering partner CTOs call when the stakes are high"`), bottom 3-part strip (`text` → `arrow` → `text` + right Clutch `4.8 / 5 ★★★★★`), full-width `1px` bottom hairline. |
| **2** | **Client Logo Grid** | Cool off-white (`#EFF2F5` / `#F1F3F6`) | Centered uppercase kicker (`160+ PRODUCT TEAMS → FROM SCALE-UPS TO FORTUNE 500`) + **5×2 hairline grid** with 10 dark/monochrome client & partner logos (`Continental`, `HAGERTY`, `FT STRATEGIES`, `wren KITCHENS`, `Bakkt`, `MR & MRS SMITH`, `Pets4Homes`, `xpate`, `aws advanced partner`, `adyen`). |
| **3** | **Statement + Metric Popovers** | Soft pastel radial wash | Centered `48px` statement (`→ We help CTOs and product teams [scale fast] ... [unblock delivery], and [ship new ideas]...`). Highlighted phrases + chamfered icon badges are `button[aria-haspopup="dialog"]` triggers revealing sharp-cornered colored metric speech-bubble cards on hover (`ESKY.PL` `+22% speed to market`, `FINTECH` `+9,5x deployment frequency`, `PENSION LAB` `95% reduced processing time`). |
| **4** | **What We Do (Outcome Deck)** | Solid `#FFFFFF` | Split header (`"Hand over the problem..."` + `WHAT WE DO`) + **4 sharp-cornered full-width colored rows** (`2/3` copy left + `1/3` `→` arrow panel right separated by vertical hairline): `01 PLATFORM MODERNIZATION` (Amber), `02 SOFTWARE DELIVERY` (Sky Blue), `03 SCALING UP TEAM` (Lavender), `04 SHIP AI` (Orchid Pink). |
| **5** | **Case Studies Bento** | Solid `#FFFFFF` | Split header (`"Results you can check"` + subtitle + dark `Go to cases` button) + **staggered 2-col grid** divided by `1px` hairlines. Sawtooth-masked visuals (3D isometric illustration, phone chat mockup, UI cards, AI node diagram) + mixed-weight `→` title + uppercase client label (`WREN KITCHENS`, `BAKKT`, `ESKY`, `PENSION LAB`). |
| **6** | **Featured Quote Banner** | Warm amber-to-cream gradient | 2-col split: large sawtooth-masked portrait left + large `h3` quote right, horizontal hairline divider, and 2-col sub-row (`ABOUT TSH` label + attribution + dark sharp `Explain your project` CTA). |
| **7** | **Agentic Collections Showcase** | `#EEF0F5` → peach/blue wash | Lavender chamfered badge kicker + split headline (`"AI agents, led by engineers. 40% faster."`). Pure HTML/CSS architecture diagram (5 dashed input nodes → macOS-style window with 3 KPI progress cards & 3-step pipeline → overlapping `AI agents` + `HUMAN SIGN-OFF` card) + **3-col hairline metrics strip** (`40%`, `2-3x`, `70%`) + dual CTAs (`See how the framework works` + GitHub `Check open source`). |
| **8** | **Testimonials Carousel** | Cool light gray (`#EFF2F5`) | Split header (`"What long-term clients say"` + subtitle + `←`/`→` Swiper buttons) + horizontal **Swiper track** (~3.3 visible slides on desktop, 6 slides total) separated by vertical hairlines. Each slide: sawtooth-masked portrait, name/title, `→ “quote”`, underlined company link pinned to bottom. |
| **9** | **FAQ Accordion** | Solid `#FFFFFF` | `FAQ` heading + **3 full-width hairline-bordered rows** (`↓ How quickly can we get started?`, `↓ Why TSH over any other engineering partner?`, `↓ How do I know TSH is the right fit for us?`). Clicking flips `↓` → `↑` and expands answer region. |
| **10** | **Pre-Footer CTA Banner** | Pastel lavender/peach/cyan + sawtooth glass planes | Split row: uppercase `"KICKSTART YOUR PROJECT IN JUST → 2 WEEKS"` left + subtitle & dark `Get in touch` CTA right; bottom-left `PROVEN RESULTS` + 2-cell hairline Clutch badge (`4.8 / 5 ★★★★★`). |
| **11** | **Footer** | Solid dark charcoal (`#444849`) | Top 3-col links (`Addresses & hello@tsh.io`, `Specialists On Demand` + `Acceleration Sprints™`, `Software Delivery` categories); middle horizontal hairlines framing giant gradient `[Mark] TSH` wordmark + `→ GET IN TOUCH` & legal links; bottom social links + `©2026`. |

### Mobile Viewport (`375×812`) Adaptations
- Header collapses to compact `TSH` mark (`logo-mobile-dark.svg`) + `Menu` button opening a fullscreen dark charcoal drawer (nested expandable items, gradient-highlighted `Sprints™`, full-width white `Get in touch` pinned at bottom).
- Mobile Hero prefixes `→` to `h1`, stacks subtext vertically, and surfaces an explicit full-width dark `Get in touch` CTA inside the Hero.
- All grids stack cleanly to `1` column; Testimonials adds a `Go to cases` button; Footer column groups become `↓` expandable accordions.

---

## 4. Observed Scroll & Interactive Animations

1. **Scroll-Scrubbed Character Opacity Highlight (`.typewriter-text` / `.typewriter-char`):**
   - Every character in the Section 3 statement is wrapped in `<span class="typewriter-char">`.
   - As the user scrolls through the section, inline `opacity` scrubs smoothly from `0.3` (unrevealed) to `1` (active), creating a progressive left-to-right reading sweep.
2. **Pinned Statement + Backdrop Dimming & Curtain Overlap:**
   - The statement section stays pinned/sticky while its backdrop dims slightly and the solid white Section 4 (`What We Do`) slides upward over it like a curtain.
3. **Sticky Stacked Collapsing Cards (`What We Do` Deck):**
   - As the user scrolls down through the 4 full-width colored outcome cards (`01`–`04`), earlier cards pin and collapse into compact colored header strips stacked vertically while the active card below remains expanded with its description and `→` action cell.
4. **Direction-Aware Sticky Header (`duration-200` / `0.2s`):**
   - Transparent with dark logo/text at `y = 0`.
   - **Scroll down:** Header hides out of view.
   - **Scroll up (or open dropdown):** Header slides/fades back in (`transition-duration: 0.2s`) as a solid dark charcoal `96px` bar (`#444849`) with white logo and inverted white `Get in touch` button.
5. **Interactive Component Transitions:**
   - **Statement Metric Popovers:** Hovering `scale fast`, `unblock delivery`, or `ship new ideas` reveals floating colored metric cards above the trigger phrase.
   - **Mega-Menus:** Smooth tab switching inside `Solutions` and open/close transitions across top-level nav buttons.
   - **Testimonial Swiper:** Smooth horizontal slide advancement via `←` / `→` controls with disabled/enabled boundary states.
   - **FAQ Rows:** Smooth expand/collapse paired with `↓` ↔ `↑` directional arrow state flip.

---

## 5. Key Takeaways We Can Apply to Digitelixx (Next Step Notes)

> Preserving Digitelixx's **8-section diagram** (`Hero → Clients → Services → Case Study → Testimonials → FAQ → Form → Footer`) and **no-box editorial direction**:

- **Scroll Mechanics to Adopt:**
  - Character-level or fine-grained `0.3 → 1` opacity scrub on `#statement` (plus optional hover metric popovers on the highlighted chips).
  - Sticky curtain overlap from `#statement` into `#services`, and/or sticky stacked collapsing cards for the 5 pastel `#services` rows!
  - Direction-aware sticky header (transparent at `y=0`, hides on scroll-down, reveals on scroll-up).
- **UI Refinements to Consider:**
  - Sawtooth / two-step staircase diagonal masks on Hero/Contact glass panes and Case Study thumbnails.
  - `←` / `→` horizontal hairline-divided Testimonial slider (if >3 testimonials) or keeping the 3-col hairline row with crisp `→` attribution.
  - `↓` / `↑` directional flip on FAQ rows.
