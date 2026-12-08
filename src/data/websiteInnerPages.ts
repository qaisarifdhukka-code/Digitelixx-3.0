export type WebInnerHeroVariant = 'paper-wash' | 'canvas-plane' | 'dark-sheen';
export type WebInnerAccent = 'yellow' | 'sky' | 'peri' | 'mint' | 'pink';

export interface WebStat {
  label: string;
  value: string;
}

export interface WebChallenge {
  num: string;
  accent: WebInnerAccent;
  challenge: string;
  solution: string;
}

export interface WebDeliverable {
  num: string;
  accent: WebInnerAccent;
  title: string;
  detail: string;
}

export interface WebWorkflowStep {
  num: string;
  accent: Exclude<WebInnerAccent, 'pink'>;
  title: string;
  detail: string;
}

export interface WebsiteInnerPageData {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  heroVariant: WebInnerHeroVariant;
  accent: WebInnerAccent;
  stats: WebStat[];
  challengesTitle: string;
  challengesIntro: string;
  challenges: WebChallenge[];
  deliverablesTitle: string;
  deliverablesIntro: string;
  deliverables: WebDeliverable[];
  workflowTitle: string;
  workflowIntro: string;
  workflow: WebWorkflowStep[];
  proofLabel?: string;
  proofHref?: string;
  ctaTitle: string;
  ctaCopy: string;
}

export const WEBSITE_INNER_PAGES: Record<string, WebsiteInnerPageData> = {
  'custom-website-development': {
    slug: 'website-development/custom-website-development',
    title: 'Custom Website Development',
    seoTitle: 'Custom Website Development in Mumbai | Digitelixx',
    description:
      'Bespoke websites hand-authored in Astro, React, and TypeScript for sub-second speed, clean SEO, and 100% client ownership.',
    eyebrow: 'WEBSITE DEVELOPMENT · CUSTOM BUILDS',
    h1: 'Custom websites engineered from scratch with zero template bloat.',
    intro: 'Hand-authored components, clean semantic markup, and sub-second mobile loads.',
    heroVariant: 'paper-wash',
    accent: 'yellow',
    stats: [
      { label: 'ARCHITECTURE', value: 'Custom Codebase' },
      { label: 'PERFORMANCE', value: '95+ Speed Target' },
      { label: 'OWNERSHIP', value: '100% Client Owned' },
    ],
    challengesTitle: 'Template limits replaced cleanly.',
    challengesIntro: 'Why off-the-shelf themes slow teams down as requirements grow.',
    challenges: [
      {
        num: '01',
        accent: 'yellow',
        challenge: 'Heavy themes bloat mobile load times.',
        solution: 'Lean static-first HTML with zero unused CSS or plugin scripts.',
      },
      {
        num: '02',
        accent: 'sky',
        challenge: 'Rigid layouts break brand consistency.',
        solution: 'Bespoke design tokens and components built around your exact UI.',
      },
      {
        num: '03',
        accent: 'mint',
        challenge: 'Plugin updates cause brittle regressions.',
        solution: 'Strictly typed TypeScript components with clean Git history.',
      },
    ],
    deliverablesTitle: 'What ships with a custom website.',
    deliverablesIntro: 'Every component, route, and schema engineered for longevity.',
    deliverables: [
      {
        num: '01',
        accent: 'yellow',
        title: 'Bespoke UI & Design System',
        detail: 'Consistent typography, responsive grids, and accessible interactive islands.',
      },
      {
        num: '02',
        accent: 'sky',
        title: 'Technical SEO Foundation',
        detail: 'Canonical tags, clean heading structure, sitemap, and JSON-LD schema.',
      },
      {
        num: '03',
        accent: 'peri',
        title: 'Structured Content Control',
        detail: 'Typed data files or headless CMS collections for effortless updates.',
      },
      {
        num: '04',
        accent: 'mint',
        title: 'Edge Deployment & Handover',
        detail: 'Cloudflare Pages setup and full repository ownership in your accounts.',
      },
    ],
    workflowTitle: 'How a custom build ships.',
    workflowIntro: 'Clear weekly milestones from visual direction to edge deployment.',
    workflow: [
      {
        num: '01',
        accent: 'yellow',
        title: 'Content & IA Map',
        detail: 'Lock page hierarchy, user journeys, and conversion goals.',
      },
      {
        num: '02',
        accent: 'sky',
        title: 'Visual System',
        detail: 'Build responsive layouts and interactive states in code.',
      },
      {
        num: '03',
        accent: 'peri',
        title: 'Weekly Staging',
        detail: 'Review live preview URLs across desktop and mobile.',
      },
      {
        num: '04',
        accent: 'mint',
        title: 'QA & Launch',
        detail: 'Verify Core Web Vitals, accessibility, and transfer Git repos.',
      },
    ],
    proofLabel: 'View Al-Kabeer Case Study',
    proofHref: '/our-work/case-studies/#al-kabeer',
    ctaTitle: 'Ready for a custom website?',
    ctaCopy: 'Share your brand goals and page count with our Mumbai team.',
  },

  'business-website-development': {
    slug: 'website-development/business-website-development',
    title: 'Business Website Development',
    seoTitle: 'Business Website Development Company | Digitelixx',
    description:
      'Structured business websites engineered for clarity, fast mobile browsing, and qualified B2B enquiry capture.',
    eyebrow: 'WEBSITE DEVELOPMENT · BUSINESS SITES',
    h1: 'Business websites structured to turn visitors into qualified enquiries.',
    intro: 'Clear service positioning, proof-led layouts, and frictionless enquiry routing.',
    heroVariant: 'canvas-plane',
    accent: 'sky',
    stats: [
      { label: 'PRIMARY GOAL', value: 'Lead-Focused Flows' },
      { label: 'RESPONSIVENESS', value: 'Mobile-First UX' },
      { label: 'TYPICAL LAUNCH', value: '3–4 Weeks' },
    ],
    challengesTitle: 'Clarity over brochure clutter.',
    challengesIntro: 'Helping buyers understand what you do and reach your team in seconds.',
    challenges: [
      {
        num: '01',
        accent: 'sky',
        challenge: 'Vague messaging confuses prospective buyers.',
        solution: 'Crisp service hierarchy pairing clear outcomes with real proof.',
      },
      {
        num: '02',
        accent: 'yellow',
        challenge: 'Generic contact forms drop lead context.',
        solution: 'Scoped intake forms capturing project type, timeline, and brief.',
      },
      {
        num: '03',
        accent: 'peri',
        challenge: 'Slow mobile pages lose B2B decision-makers.',
        solution: 'Instant static page loads tuned for cellular connections.',
      },
    ],
    deliverablesTitle: 'What ships with a business site.',
    deliverablesIntro: 'Focused pages designed to establish credibility and capture leads.',
    deliverables: [
      {
        num: '01',
        accent: 'sky',
        title: 'Service & Solution Pages',
        detail: 'Intent-focused landing pages explaining offerings without filler.',
      },
      {
        num: '02',
        accent: 'yellow',
        title: 'Discovery Call & Lead Intake',
        detail: 'Custom enquiry forms with calendar scheduling or CRM webhooks.',
      },
      {
        num: '03',
        accent: 'mint',
        title: 'Proof & Case Showcases',
        detail: 'Structured client lists, project outcomes, and technical credibility.',
      },
      {
        num: '04',
        accent: 'peri',
        title: 'Fast Mobile Navigation',
        detail: 'Clean mega-menus and accessible mobile drawers for effortless browsing.',
      },
    ],
    workflowTitle: 'How a business site ships.',
    workflowIntro: 'Lean 3–4 week execution from copy structure to live enquiries.',
    workflow: [
      {
        num: '01',
        accent: 'sky',
        title: 'Service Positioning',
        detail: 'Structure core offerings, proof points, and primary CTAs.',
      },
      {
        num: '02',
        accent: 'yellow',
        title: 'Page Architecture',
        detail: 'Design scannable sections with zero visual clutter.',
      },
      {
        num: '03',
        accent: 'mint',
        title: 'Form & Webhook Wiring',
        detail: 'Connect enquiry routing to email, WhatsApp, or your CRM.',
      },
      {
        num: '04',
        accent: 'peri',
        title: 'Launch & Handover',
        detail: 'Verify every form and deploy to fast edge hosting.',
      },
    ],
    proofLabel: 'View Magic Group Case Study',
    proofHref: '/our-work/case-studies/#magic-group',
    ctaTitle: 'Upgrading your business website?',
    ctaCopy: 'Discuss your service pages and enquiry goals with our Mumbai team.',
  },

  'corporate-website-development': {
    slug: 'website-development/corporate-website-development',
    title: 'Corporate Website Development',
    seoTitle: 'Corporate Website Development Company | Digitelixx',
    description:
      'Multi-vertical corporate websites engineered with modular design systems, clean governance, and edge performance.',
    eyebrow: 'WEBSITE DEVELOPMENT · CORPORATE PLATFORMS',
    h1: 'Corporate flagships engineered for multi-vertical clarity and scale.',
    intro: 'Unified design systems, division-level showcases, and enterprise accessibility.',
    heroVariant: 'dark-sheen',
    accent: 'peri',
    stats: [
      { label: 'ARCHITECTURE', value: 'Modular System' },
      { label: 'GOVERNANCE', value: 'Editorial Control' },
      { label: 'HOSTING', value: 'Global Edge CDN' },
    ],
    challengesTitle: 'Unifying multi-team presence.',
    challengesIntro: 'Replacing fragmented microsites with one cohesive corporate platform.',
    challenges: [
      {
        num: '01',
        accent: 'peri',
        challenge: 'Separate microsites dilute brand consistency.',
        solution: 'Shared token library powering every division under one domain.',
      },
      {
        num: '02',
        accent: 'sky',
        challenge: 'Rigid CMS templates block new launches.',
        solution: 'Composable section blocks enabling fast page assembly.',
      },
      {
        num: '03',
        accent: 'mint',
        challenge: 'Corporate enquiries reach the wrong inbox.',
        solution: 'Division-tagged intake routing to regional or vertical leads.',
      },
    ],
    deliverablesTitle: 'What ships with a corporate site.',
    deliverablesIntro: 'Structured for growing teams, investor trust, and clean handovers.',
    deliverables: [
      {
        num: '01',
        accent: 'peri',
        title: 'Multi-Vertical Architecture',
        detail: 'Organized hubs for business units, leadership, and investor info.',
      },
      {
        num: '02',
        accent: 'sky',
        title: 'Design Token & UI System',
        detail: 'Documented components ensuring consistent styling across new pages.',
      },
      {
        num: '03',
        accent: 'mint',
        title: 'Accessibility & Compliance',
        detail: 'Keyboard-navigable menus, semantic landmarks, and clean contrast.',
      },
      {
        num: '04',
        accent: 'yellow',
        title: 'Division Lead Routing',
        detail: 'Smart enquiry forms directing prospects to the right department.',
      },
    ],
    workflowTitle: 'How a corporate build ships.',
    workflowIntro: 'Aligned with leadership reviews and multi-stakeholder sign-offs.',
    workflow: [
      {
        num: '01',
        accent: 'peri',
        title: 'Sitemap & Governance',
        detail: 'Map divisions, approval flows, and content ownership.',
      },
      {
        num: '02',
        accent: 'sky',
        title: 'Component Library',
        detail: 'Build reusable header, footer, and editorial section blocks.',
      },
      {
        num: '03',
        accent: 'mint',
        title: 'Staging Reviews',
        detail: 'Share private preview links for stakeholder feedback.',
      },
      {
        num: '04',
        accent: 'yellow',
        title: 'Cutover & Training',
        detail: 'Launch with zero downtime and deliver team documentation.',
      },
    ],
    proofLabel: 'View Magic Group Case Study',
    proofHref: '/our-work/case-studies/#magic-group',
    ctaTitle: 'Consolidating your corporate web presence?',
    ctaCopy: 'Discuss your divisions and content governance with our Mumbai team.',
  },

  'web-application-development': {
    slug: 'website-development/web-application-development',
    title: 'Web Application Development',
    seoTitle: 'Custom Web Application Development | Digitelixx',
    description:
      'Interactive browser portals, booking engines, and authenticated web applications built in React, TypeScript, and PostgreSQL.',
    eyebrow: 'WEBSITE DEVELOPMENT · WEB APPLICATIONS',
    h1: 'Interactive web applications built for daily operational speed.',
    intro: 'Authenticated client portals, real-time dashboards, and typed API backends.',
    heroVariant: 'paper-wash',
    accent: 'mint',
    stats: [
      { label: 'PRIMARY STACK', value: 'React · TypeScript' },
      { label: 'DATA LAYER', value: 'PostgreSQL · APIs' },
      { label: 'SECURITY', value: 'Role-Based Access' },
    ],
    challengesTitle: 'Browser apps without lag.',
    challengesIntro: 'Replacing clunky legacy portals with responsive, typed interfaces.',
    challenges: [
      {
        num: '01',
        accent: 'mint',
        challenge: 'Slow state updates frustrate daily users.',
        solution: 'Optimistic React interfaces backed by lean REST endpoints.',
      },
      {
        num: '02',
        accent: 'sky',
        challenge: 'Untyped data causes production bugs.',
        solution: 'End-to-end TypeScript contracts from database to UI.',
      },
      {
        num: '03',
        accent: 'yellow',
        challenge: 'Weak permission checks expose data.',
        solution: 'Server-enforced role scoping on every authenticated route.',
      },
    ],
    deliverablesTitle: 'What ships with a web app.',
    deliverablesIntro: 'Production-grade portals engineered for reliability and clarity.',
    deliverables: [
      {
        num: '01',
        accent: 'mint',
        title: 'Authenticated Portals',
        detail: 'Secure login, session handling, and role-scoped user views.',
      },
      {
        num: '02',
        accent: 'sky',
        title: 'Interactive Dashboards',
        detail: 'Fast filtering, inline editing, and tabular data exports.',
      },
      {
        num: '03',
        accent: 'peri',
        title: 'REST APIs & Webhooks',
        detail: 'Versioned endpoints connecting payments, email, and third-party tools.',
      },
      {
        num: '04',
        accent: 'yellow',
        title: 'Automated QA & Handover',
        detail: 'Clean Git workflows, staging environments, and schema docs.',
      },
    ],
    workflowTitle: 'How a web app ships.',
    workflowIntro: 'Iterative sprints delivering testable features every week.',
    workflow: [
      {
        num: '01',
        accent: 'mint',
        title: 'Schema & Auth Spec',
        detail: 'Lock relational tables, user roles, and API endpoints.',
      },
      {
        num: '02',
        accent: 'sky',
        title: 'Interactive Flows',
        detail: 'Prototype core tables, forms, and edge-case states.',
      },
      {
        num: '03',
        accent: 'peri',
        title: 'Sprint Builds',
        detail: 'Ship working modules weekly to a live staging URL.',
      },
      {
        num: '04',
        accent: 'yellow',
        title: 'Security & Handover',
        detail: 'Verify permissions, performance, and transfer repositories.',
      },
    ],
    proofLabel: 'View Anand Enterprise DMS',
    proofHref: '/our-work/case-studies/#anand-enterprise',
    ctaTitle: 'Building a browser portal or web app?',
    ctaCopy: 'Share your workflow requirements with our Mumbai engineers.',
  },

  'website-redesign': {
    slug: 'website-development/website-redesign',
    title: 'Website Redesign',
    seoTitle: 'Website Redesign & Performance Migration | Digitelixx',
    description:
      'Zero-downtime website redesigns replacing slow legacy templates with fast, accessible, SEO-safe Astro builds.',
    eyebrow: 'WEBSITE DEVELOPMENT · REDESIGN & MIGRATION',
    h1: 'Website redesigns built for speed without losing search equity.',
    intro: 'Clean UI modernization, URL redirect mapping, and sub-second mobile performance.',
    heroVariant: 'canvas-plane',
    accent: 'pink',
    stats: [
      { label: 'PRIMARY FOCUS', value: 'Speed & UI Clarity' },
      { label: 'SEO SAFETY', value: '301 Redirect Mapping' },
      { label: 'TYPICAL LAUNCH', value: '2–4 Weeks' },
    ],
    challengesTitle: 'Legacy friction left behind.',
    challengesIntro: 'Replacing bloated templates while keeping every indexed URL intact.',
    challenges: [
      {
        num: '01',
        accent: 'pink',
        challenge: 'Slow legacy sites hurt mobile bounce.',
        solution: 'Rebuild on static-first HTML cutting JS payload dramatically.',
      },
      {
        num: '02',
        accent: 'sky',
        challenge: 'Redesigns often break search rankings.',
        solution: 'Map every existing URL, canonical tag, and metadata field.',
      },
      {
        num: '03',
        accent: 'yellow',
        challenge: 'Outdated layouts obscure core offers.',
        solution: 'Restructure typography, hairlines, and conversion flows cleanly.',
      },
    ],
    deliverablesTitle: 'What ships with a website redesign.',
    deliverablesIntro: 'A complete visual and technical upgrade with zero traffic surprises.',
    deliverables: [
      {
        num: '01',
        accent: 'pink',
        title: 'UI & Information Audit',
        detail: 'Streamline navigation, trim clutter, and clarify page hierarchy.',
      },
      {
        num: '02',
        accent: 'sky',
        title: '301 Redirect & SEO Map',
        detail: 'Preserve existing search equity across every migrated route.',
      },
      {
        num: '03',
        accent: 'mint',
        title: 'Core Web Vitals Upgrade',
        detail: 'Optimize fonts, images, and CSS for sub-second mobile rendering.',
      },
      {
        num: '04',
        accent: 'yellow',
        title: 'Clean Staging Cutover',
        detail: 'Verify every link on staging before switching DNS cleanly.',
      },
    ],
    workflowTitle: 'How a redesign ships.',
    workflowIntro: 'Safe, staged migration from audit to DNS cutover.',
    workflow: [
      {
        num: '01',
        accent: 'yellow',
        title: 'URL & Speed Audit',
        detail: 'Inventory live pages, bottlenecks, and redirect rules.',
      },
      {
        num: '02',
        accent: 'sky',
        title: 'Fresh UI Direction',
        detail: 'Design clean, responsive templates aligned to your brand.',
      },
      {
        num: '03',
        accent: 'peri',
        title: 'Content Migration',
        detail: 'Port copy, metadata, and structured schema cleanly.',
      },
      {
        num: '04',
        accent: 'mint',
        title: 'Redirect QA & Go-Live',
        detail: 'Test every 301 redirect and launch with zero downtime.',
      },
    ],
    proofLabel: 'View Al-Kabeer Case Study',
    proofHref: '/our-work/case-studies/#al-kabeer',
    ctaTitle: 'Planning a website redesign?',
    ctaCopy: 'Share your current URL with our Mumbai team for a quick migration plan.',
  },

  'website-development-cost': {
    slug: 'website-development/website-development-cost',
    title: 'Website Development Cost',
    seoTitle: 'Website Development Cost & Scope Guide | Digitelixx',
    description:
      'Transparent website development cost drivers, scope tiers, and timeline benchmarks from Digitelixx Mumbai.',
    eyebrow: 'WEBSITE DEVELOPMENT · COST & SCOPING',
    h1: 'Transparent website scoping based on pages, integrations, and timeline.',
    intro: 'Understand what drives engineering cost so you can budget cleanly.',
    heroVariant: 'dark-sheen',
    accent: 'yellow',
    stats: [
      { label: 'SCOPING MODEL', value: 'Fixed-Scope Tiers' },
      { label: 'TYPICAL RANGE', value: '2–9 Weeks' },
      { label: 'OWNERSHIP', value: 'Zero License Fees' },
    ],
    challengesTitle: 'Clear pricing without guesswork.',
    challengesIntro: 'Why two websites with the same page count can require very different engineering.',
    challenges: [
      {
        num: '01',
        accent: 'yellow',
        challenge: 'Vague quotes hide integration effort.',
        solution: 'Itemize pages, CMS needs, and third-party APIs upfront.',
      },
      {
        num: '02',
        accent: 'sky',
        challenge: 'Recurring SaaS fees compound over time.',
        solution: 'Build on static-first stacks with zero per-seat platform tax.',
      },
      {
        num: '03',
        accent: 'mint',
        challenge: 'Scope creep delays launch dates.',
        solution: 'Lock milestone deliverables and weekly staging reviews early.',
      },
    ],
    deliverablesTitle: 'Key website cost drivers.',
    deliverablesIntro: 'Four practical factors that determine project timeline and budget.',
    deliverables: [
      {
        num: '01',
        accent: 'yellow',
        title: 'Page Count & Custom Layouts',
        detail: 'Number of unique page templates and interactive components needed.',
      },
      {
        num: '02',
        accent: 'sky',
        title: 'CMS & Content Workflows',
        detail: 'Static typed files vs. headless CMS editing for non-technical teams.',
      },
      {
        num: '03',
        accent: 'peri',
        title: 'Forms, Payments & APIs',
        detail: 'CRM webhooks, booking calendars, Razorpay/Stripe, or ERP sync.',
      },
      {
        num: '04',
        accent: 'mint',
        title: 'Performance & SEO Migration',
        detail: '301 redirect mapping, schema markup, and Core Web Vitals tuning.',
      },
    ],
    workflowTitle: 'How we scope your budget.',
    workflowIntro: 'Get a clear written estimate in 48 hours after a short discovery call.',
    workflow: [
      {
        num: '01',
        accent: 'yellow',
        title: 'Goal & Page List',
        detail: 'Share your target routes, references, and launch window.',
      },
      {
        num: '02',
        accent: 'sky',
        title: 'Integration Check',
        detail: 'List forms, payment gateways, or CMS requirements.',
      },
      {
        num: '03',
        accent: 'peri',
        title: 'Fixed Proposal',
        detail: 'Receive clear milestone pricing with zero hidden fees.',
      },
      {
        num: '04',
        accent: 'mint',
        title: 'Kickoff & Staging',
        detail: 'Start weekly sprints with transparent progress tracking.',
      },
    ],
    proofLabel: 'Read Full Cost Guides',
    proofHref: '/resources/website-development-cost-guides/',
    ctaTitle: 'Want an exact website estimate?',
    ctaCopy: 'Send your page list or brief for a fixed-scope proposal within 48 hours.',
  },
};
