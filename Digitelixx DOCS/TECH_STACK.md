# Digitelixx Tech Stack & Two-Stage Architecture

This document defines the mandatory two-stage build workflow for the Digitelixx website:
- **Stage 1 (Prototype Build):** Pure **HTML5 + CSS3 + Vanilla JavaScript** built from scratch against [`SECTION_BLUEPRINT.md`](./SECTION_BLUEPRINT.md) and [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md).
- **Stage 2 (Production Build):** Migration of the approved Stage 1 prototype into **Astro + TypeScript + Tailwind CSS + React Islands**.

---

## 1. Stage 1 Stack (HTML / CSS / JS Prototype)

| Layer | Technology | Rules & Usage |
| :--- | :--- | :--- |
| **Markup** | **Semantic HTML5** | Clean landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), single `<h1>`, full ARIA attributes on dropdowns, accordions, and mobile drawer. |
| **Styling** | **Modern CSS3** | Custom properties (`--bg`, `--ink`, `--orange`, `--ease`, pastel tokens), CSS Grid / Flexbox, `grid-template-rows: 0fr -> 1fr` accordions, `clamp()` fluid typography. |
| **Scripting** | **Vanilla ES6+ JS** | Zero frameworks/libraries. Handles sticky header, dropdown & mobile drawer focus/Escape, `.statement` word-by-word scroll reveal, Services & FAQ accordions, IntersectionObserver `.reveal`, glass parallax, and form validation. |
| **Assets** | **Inline SVG + CSS Art** | Inline SVG symbol sprite (`#dx-mark`, `#arrow-long`) and pure CSS UI mockups for fast zero-dependency loading. |

---

## 2. Stage 2 Stack (Production Tech Stack)

| Layer | Technology | Rules & Usage |
| :--- | :--- | :--- |
| **Framework** | **Astro** (latest stable) | Default rendering layer. Static-first `.astro` components with zero unnecessary client JavaScript. |
| **Language** | **TypeScript** (`strict`) | All `.ts`, `.tsx`, and Astro component props must be strictly typed. |
| **Styling** | **Tailwind CSS** | Custom theme tokens mapped directly from [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) alongside scoped CSS for complex `clip-path` glass panes & CSS UI mockups. |
| **Interactivity** | **React Islands** (`@astrojs/react`) | Used **ONLY** for genuine client-side interactivity (`HeaderNav` dropdown + `MobileMenu`, `StatementReveal`, `ServicesAccordion`, `FaqAccordion`, `ContactForm`). |
| **UI Primitives** | Custom UI + selective **shadcn/ui** | Build 1:1 custom editorial components first; use headless/accessible primitives only where complex focus-trap/ARIA behavior warrants it, styled strictly to Digitelixx tokens. |
| **Icons** | Inline Brand SVG + **Lucide** (`lucide-react` / `@lucide/astro`) | Keep custom `#dx-mark` and `#arrow-long`; use Lucide for crisp UI/form/contact icons where needed. |
| **Animations** | **CSS Transitions** + **Motion** (selectively) | Prefer pure CSS transitions (`--ease: cubic-bezier(.22,.8,.2,1)`) matching the prototype. Only use Motion if a multi-page or interactive transition genuinely requires it. |
| **Images** | **Astro `<Image />` / `<Picture />`** | Any raster project screenshots or OG images stored in `src/assets/images/` for automatic WebP/AVIF optimization and zero CLS. |
| **Fonts** | **Self-hosted `@fontsource`** | `@fontsource/inter-tight` (`300, 400, 500, 600`), `@fontsource/inter` (`400, 500, 600`), and `@fontsource/poppins` (`700, 800`) bundled locally (replaces Google Fonts external requests). |

---

## 3. Astro vs React Island Architecture (Stage 2 Target)

```text
Astro (Static HTML + Zero JS by default)
├── BaseLayout.astro          -> <head>, SEO meta, OG/Twitter, Canonical, JSON-LD, Self-hosted fonts
├── Header.astro              -> Static bar + <NavMenus client:load /> / <MobileMenu client:media="(max-width: 1080px)" />
├── HeroSection.astro         -> Static pastel mesh + <GlassParallax /> + H1 + <StatementReveal client:visible />
├── ClientsSection.astro      -> Static hairline client grid (zero client JS)
├── ServicesSection.astro     -> Static header + <ServicesAccordion client:visible />
├── CaseStudiesSection.astro  -> Static 2-col hairline grid + CSS UI mockups (zero client JS)
├── TestimonialsSection.astro -> Static editorial quote grid (zero client JS, or interactive island if pager added)
├── FaqSection.astro          -> Static left intro + <FaqAccordion client:visible />
├── ContactSection.astro      -> Static mesh & copy + <ContactForm client:visible />
└── Footer.astro              -> Static dark #121316 footer + legal/anchor links
```

### Architecture Rule
- **Do NOT convert static sections into React components.**
- **Hydrate islands smartly:** `client:media="(max-width: 1080px)"` for mobile drawer so desktop loads zero mobile-menu JS; `client:visible` for below-the-fold accordions, scroll statement, and contact form.

---

## 4. Production SEO, Performance & Accessibility

### SEO Requirements
- **`src/components/seo/SeoHead.astro`:**
  - Unique `<title>` and `<meta name="description">` per route
  - `<link rel="canonical" href={canonicalUrl} />` on every indexable page
  - Full Open Graph (`og:type`, `og:title`, `og:description`, `og:url`, `og:image`) and Twitter Card tags
- **Sitemap & Robots:**
  - `@astrojs/sitemap` configured with production `site` URL
  - `public/robots.txt` pointing to `sitemap-index.xml`
- **Structured Data (JSON-LD / Schema.org):**
  - `Organization` / `LocalBusiness` (Mumbai, India, `hello@digitelixx.com`), `WebSite`, and `FAQPage` schemas sourced from `src/config/site.ts`.

### Performance & Accessibility Requirements
- Preserve progressive `.js` reveal pattern and `@media (prefers-reduced-motion: reduce)` fallbacks.
- Single `<h1>` per page (`Hero` title only; `<h2>` for section titles; `<h3>` for accordion/card headings).
- Proper `aria-expanded`, `aria-controls`, `role="region"`, and `Escape` + focus restoration on menus and mobile drawer.
- Throttle scroll-driven `getBoundingClientRect()` reads with `requestAnimationFrame` (or `IntersectionObserver` gating).

---

## 5. Hosting, Version Control & Project Structure

- **Target Hosting:** Cloudflare Pages (pure static Astro output; optional Cloudflare Worker / form provider endpoint later for contact form submission, replacing `mailto:` fallback).
- **Local Data & SEO Routing Architecture:** Typed static data files (`src/config/site.ts`, `src/data/home.ts`, `src/data/sitemap.ts`) paired with `src/pages/[...slug].astro` + `src/components/PageShell.astro` generating all multi-page SEO URLs cleanly at static build time (see [`SEO_SITE_ARCHITECTURE.md`](./SEO_SITE_ARCHITECTURE.md)).
- **Prototype Archive:** During Stage 2 Phase 0 setup, move the Stage 1 HTML/CSS/JS prototype into `_prototype/` for permanent 1:1 visual side-by-side reference without interfering with Astro's `src/` or `public/`.
- **Version Control:** Git + GitHub with clean `.gitignore` (`node_modules/`, `dist/`, `.astro/`, `.env*`).

---

## 6. Forbidden Technologies (Never Introduce Unless Explicitly Approved)

- Next.js
- Redux / Zustand
- Heavy backend servers or databases (Express / MongoDB / PostgreSQL / GraphQL) unless specifically scoped later
- External headless CMS (`Sanity`, Contentful, Strapi)
- Heavy UI component libraries (MUI, Chakra, Ant Design, Bootstrap)
- Heavy animation libraries (GSAP, Three.js, Lottie unless explicitly requested)
- Unnecessary client-side SPA routing
