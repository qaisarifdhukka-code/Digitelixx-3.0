# Digitelixx SEO & Multi-Page Website Architecture

> **Implementation Scope Note:** Per client direction (2026-12-02), the **current homepage layout (`src/pages/index.astro`) is preserved** (`ignore the home page structure` for layout redesign right now). The recommended 13-section SEO homepage blueprint below is documented here for future homepage expansion, while the full multi-page SEO URL structure, navigation, footer routing, and structural placeholder pages are live in `src/data/sitemap.ts` + `src/pages/[...slug].astro`.

---

## 1. Strategic Positioning
- **Brand Positioning:** Full-service **technology development company** based in Mumbai targeting both **Indian businesses and international clients**.
- **Core Rule:** Strictly technology, website, custom software, mobile application, e-commerce, SaaS, and API engineering — zero digital marketing/ad agency services.

---

## 2. Main Navigation & Placement Rules
- **Top Navigation Bar:** `Home` | `Services` | `Solutions` | `Industries` | `Our Work` | `Company` | `Let's Talk`
- **Keep Header Clean:** Place **Resources** (`/resources/`) and **Global Development** (`/global-development/`) inside the global footer and relevant service/company dropdown links rather than crowding the primary top bar.

---

## 3. Complete Website Sitemap (URL Structure)

### 1. Home
- `/` — Main entry point (current Digitelixx homepage preserved).

### 2. Services (`/services/`)
- `/services/` — Services overview hub
- **Website Development** — `/website-development/`
  - `/website-development/custom-website-development/`
  - `/website-development/business-website-development/`
  - `/website-development/corporate-website-development/`
  - `/website-development/web-application-development/`
  - `/website-development/website-redesign/`
  - `/website-development/website-development-cost/`
- **Software Development** — `/software-development/`
  - `/software-development/custom-software-development/`
  - `/software-development/enterprise-software-development/`
  - `/software-development/business-software-development/`
  - `/software-development/crm-development/`
  - `/software-development/erp-development/`
  - `/software-development/software-integration/`
  - `/software-development/software-development-cost/`
- **Application Development** — `/application-development/`
  - `/application-development/mobile-app-development/`
  - `/application-development/android-app-development/`
  - `/application-development/ios-app-development/`
  - `/application-development/cross-platform-app-development/`
  - `/application-development/custom-application-development/`
  - `/application-development/app-development-cost/`
- **Ecommerce Development** — `/ecommerce-development/`
  - `/ecommerce-development/custom-ecommerce-development/`
  - `/ecommerce-development/shopify-development/`
  - `/ecommerce-development/woocommerce-development/`
  - `/ecommerce-development/marketplace-development/`
  - `/ecommerce-development/ecommerce-platform-development/`
- **SaaS Development** — `/saas-development/`
  - `/saas-development/saas-product-development/`
  - `/saas-development/saas-application-development/`
- **API Development** — `/api-development/`
  - `/api-development/rest-api-development/`
  - `/api-development/api-integration/`
  - `/api-development/third-party-api-integration/`

### 3. Solutions (`/solutions/`)
Business-problem focused pages explaining what Digitelixx builds:
- `/solutions/` — Solutions overview hub
- `/solutions/ecommerce-platforms/`
- `/solutions/multi-vendor-marketplace-solutions/`
- `/solutions/crm-solutions/`
- `/solutions/erp-solutions/`
- `/solutions/business-management-systems/`
- `/solutions/customer-portals/`
- `/solutions/enterprise-applications/`

### 4. Industries (`/industries/`)
Publish only with relevant solutions, examples, and domain evidence:
- `/industries/` — Industries overview hub
- `/industries/real-estate/`
- `/industries/retail-ecommerce/`
- `/industries/healthcare/`
- `/industries/education/`
- `/industries/manufacturing/`
- `/industries/logistics/`

### 5. Our Work (`/our-work/`)
- `/our-work/` — Work overview hub
- `/our-work/portfolio/`
- `/our-work/case-studies/`
- `/our-work/project-stories/`
- Featured client stories (accurate Digitelixx contribution):
  - `/our-work/cashmitra/` — CashMitra
  - `/our-work/anand-enterprise/` — Anand Enterprise
  - `/our-work/magic-group/` — Magic Group

### 6. Global Development (`/global-development/`)
- `/global-development/` — Global delivery hub
- `/global-development/offshore-development/`
- `/global-development/software-outsourcing/`
- `/global-development/hire-developers-in-india/`
- `/global-development/dedicated-development-team/`
- `/global-development/international-project-delivery/`

### 7. Technologies (`/technologies/`)
Publish individual technology pages only where Digitelixx has genuine expertise and useful search demand:
- `/technologies/` — Technologies overview hub
- `/technologies/frontend-technologies/`
- `/technologies/backend-technologies/`
- `/technologies/mobile-technologies/`
- `/technologies/databases/`
- `/technologies/cloud-infrastructure/`
- `/technologies/integrations/`

### 8. Resources (`/resources/`)
- `/resources/` — Resources hub
- `/resources/development-guides/`
- `/resources/website-development-cost-guides/`
- `/resources/software-development-insights/`
- `/resources/app-development-guides/`
- `/resources/technology-comparisons/`
- `/resources/faqs/`

### 9. Company (`/company/`)
- `/company/` — Company hub
- `/company/about-us/`
- `/company/our-approach/`
- `/company/our-process/`
- `/company/contact-us/`
- `/company/careers/`

---

## 4. Recommended SEO Homepage Section Order (For Reference / Future Alignment)
*(Current live homepage keeps the approved editorial layout per user instruction; this order is recorded for upcoming content planning.)*

| No. | Section | Purpose |
| :--- | :--- | :--- |
| 1 | Hero | Position DIGITELIXX as a technology development partner |
| 2 | Company Introduction | Establish trust and explain capabilities |
| 3 | Development Capabilities | Website, software and application development |
| 4 | What We Build | Marketplaces, CRM, ERP, SaaS and portals |
| 5 | Selected Projects | Show real work and case studies |
| 6 | Industries We Serve | Demonstrate business understanding |
| 7 | Technology Ecosystem | Show technical capabilities |
| 8 | Our Engineering Approach | Explain how projects are delivered |
| 9 | Global Delivery | India and international project support |
| 10 | Why DIGITELIXX | Differentiation and credibility |
| 11 | Resources | Helpful guides and insights |
| 12 | FAQs | Address common buyer questions |
| 13 | Contact CTA | Generate enquiries |

---

## 5. Critical SEO Guardrails
- **One Strong Page per Intent Cluster:** Do not spin up separate pages for every keyword variation.
- **No Fake City Pages:** Never create location pages where Digitelixx has no genuine presence or delivery evidence.
- **Substantive Industry Pages Only:** Every industry page requires concrete solutions, examples, and domain context rather than thin doorway text.
- **Clean Intent Separation:** Service pages target *how/what service you buy*; Solution pages target *the business system/problem solved*; Industry pages target *sector requirements*.
- **Market Validation (`digitellix_keyword_database.json`):** Verified demand supports **India** and **UAE** opportunities; **US, UK, and Australia** keyword datasets were temporarily blocked during initial research and must be validated before launching country-specific SEO landing pages.
- **Internal Linking Mesh:** Connect Services ↔ Solutions ↔ Industries ↔ Our Work case studies cleanly.

---

## 6. Content & Full-Design Development Rollout

| Phase | Scope |
| :--- | :--- |
| **Phase 1** | Homepage refinement, About (`/company/about-us/`), 6 core service hubs (`/website-development/`, `/software-development/`, `/application-development/`, `/ecommerce-development/`, `/saas-development/`, `/api-development/`), `/our-work/`, `/company/contact-us/` |
| **Phase 2** | Supporting service child pages + `/solutions/` pages |
| **Phase 3** | `/industries/` and `/technologies/` |
| **Phase 4** | `/global-development/` pages |
| **Phase 5** | `/resources/`, cost guides, and detailed project case studies |

> **Next Content Planning Step:** Map `digitellix_keyword_database.json` target keywords 1-to-1 against each URL above before writing final page copy.
