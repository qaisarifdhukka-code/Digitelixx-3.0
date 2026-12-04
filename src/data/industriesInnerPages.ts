export type InnerHeroVariant = 'paper-plane' | 'canvas-wash' | 'dark-sheen';
export type InnerAccent = 'yellow' | 'sky' | 'peri' | 'mint' | 'pink';

export interface SectorStat {
  label: string;
  value: string;
}

export interface SectorChallenge {
  num: string;
  accent: InnerAccent;
  challenge: string;
  solution: string;
}

export interface SectorSystem {
  num: string;
  accent: InnerAccent;
  title: string;
  detail: string;
}

export interface SectorWorkflowStep {
  num: string;
  accent: Exclude<InnerAccent, 'pink'>;
  title: string;
  detail: string;
}

export interface IndustryInnerPageData {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  heroVariant: InnerHeroVariant;
  accent: InnerAccent;
  stats: SectorStat[];
  challengesTitle: string;
  challengesIntro: string;
  challenges: SectorChallenge[];
  systemsTitle: string;
  systemsIntro: string;
  systems: SectorSystem[];
  workflowTitle: string;
  workflowIntro: string;
  workflow: SectorWorkflowStep[];
  proofLabel?: string;
  proofHref?: string;
  ctaTitle: string;
  ctaCopy: string;
}

export const INDUSTRY_INNER_PAGES: Record<string, IndustryInnerPageData> = {
  'real-estate': {
    slug: 'industries/real-estate',
    title: 'Real Estate',
    seoTitle: 'Real Estate Software, Portals & App Development | Digitelixx',
    description:
      'Custom property portals, project showcases, and broker lead management systems engineered by Digitelixx.',
    eyebrow: 'REAL ESTATE · SECTOR ENGINEERING',
    h1: 'Digital platforms built for property showcases and broker pipelines.',
    intro: 'Fast project portals, unit availability views, and structured site-visit intake.',
    heroVariant: 'paper-plane',
    accent: 'mint',
    stats: [
      { label: 'PRIMARY FOCUS', value: 'Portals & Lead Routing' },
      { label: 'SHIPPED PROOF', value: 'Magic Group Flagship' },
      { label: 'OWNERSHIP', value: '100% Client Codebase' },
    ],
    challengesTitle: 'Property bottlenecks solved cleanly.',
    challengesIntro: 'Replacing static PDFs and unrouted enquiries with structured buyer flows.',
    challenges: [
      {
        num: '01',
        accent: 'mint',
        challenge: 'Static brochures slow mobile buyers.',
        solution: 'Fast, filterable project showcases with instant floorplan views.',
      },
      {
        num: '02',
        accent: 'sky',
        challenge: 'Unstructured leads stall broker follow-ups.',
        solution: 'Project-tagged enquiry forms routing straight to sales teams.',
      },
      {
        num: '03',
        accent: 'peri',
        challenge: 'Manual unit status creates confusion.',
        solution: 'Live inventory tables synced across sales and channel partners.',
      },
    ],
    systemsTitle: 'What we engineer for real estate.',
    systemsIntro: 'Focused web platforms and internal tools tailored to developers and agencies.',
    systems: [
      {
        num: '01',
        accent: 'mint',
        title: 'Project Showcase Portals',
        detail: 'High-speed property sites with interactive unit and amenity filters.',
      },
      {
        num: '02',
        accent: 'yellow',
        title: 'Channel Partner Portals',
        detail: 'Authenticated broker dashboards for lead registration and status updates.',
      },
      {
        num: '03',
        accent: 'sky',
        title: 'Site-Visit Scheduling',
        detail: 'Structured booking flows capturing preferred dates and project interest.',
      },
      {
        num: '04',
        accent: 'peri',
        title: 'CRM & WhatsApp Webhooks',
        detail: 'Instant lead sync into your existing sales CRM without manual entry.',
      },
    ],
    workflowTitle: 'How a real estate build ships.',
    workflowIntro: 'Clear milestones from project taxonomy to launch.',
    workflow: [
      {
        num: '01',
        accent: 'mint',
        title: 'Inventory Mapping',
        detail: 'Structure project tiers, configurations, and broker roles.',
      },
      {
        num: '02',
        accent: 'sky',
        title: 'Editorial Prototype',
        detail: 'Validate mobile property browsing and enquiry flows early.',
      },
      {
        num: '03',
        accent: 'yellow',
        title: 'Portal & CRM Build',
        detail: 'Engineer frontend pages and wire CRM or webhook routing.',
      },
      {
        num: '04',
        accent: 'peri',
        title: 'QA & Launch',
        detail: 'Verify mobile speed and transfer full Git repositories.',
      },
    ],
    proofLabel: 'View Magic Group Case Study',
    proofHref: '/our-work/case-studies/#magic-group',
    ctaTitle: 'Launching a real estate platform?',
    ctaCopy: 'Share your project portfolio goals with our Mumbai engineering team.',
  },

  'retail-ecommerce': {
    slug: 'industries/retail-ecommerce',
    title: 'Retail & Ecommerce',
    seoTitle: 'Retail & Ecommerce Platform Development | Digitelixx',
    description:
      'Custom D2C storefronts, multi-vendor marketplaces, and ERP-synced checkout systems engineered by Digitelixx.',
    eyebrow: 'RETAIL & ECOMMERCE · SECTOR ENGINEERING',
    h1: 'Storefronts and marketplaces engineered for checkout speed.',
    intro: 'Custom D2C commerce, multi-vendor portals, and reliable inventory sync.',
    heroVariant: 'canvas-wash',
    accent: 'yellow',
    stats: [
      { label: 'PRIMARY FOCUS', value: 'D2C & Marketplaces' },
      { label: 'SHIPPED PROOF', value: 'CashMitra & Mithera' },
      { label: 'INTEGRATIONS', value: 'Payments & Shipping' },
    ],
    challengesTitle: 'Commerce friction removed at scale.',
    challengesIntro: 'Solving slow catalogs, split-order payouts, and disconnected stock.',
    challenges: [
      {
        num: '01',
        accent: 'yellow',
        challenge: 'Slow pages hurt mobile conversion.',
        solution: 'Lean storefronts engineered for sub-second product discovery.',
      },
      {
        num: '02',
        accent: 'sky',
        challenge: 'Manual seller payouts slow operations.',
        solution: 'Automated order splitting and vendor settlement ledgers.',
      },
      {
        num: '03',
        accent: 'pink',
        challenge: 'Overselling from stale stock counts.',
        solution: 'Real-time inventory webhooks synced with warehouse tools.',
      },
    ],
    systemsTitle: 'What we engineer for retail.',
    systemsIntro: 'From single-brand storefronts to multi-seller commerce ecosystems.',
    systems: [
      {
        num: '01',
        accent: 'yellow',
        title: 'Custom D2C Storefronts',
        detail: 'Fast catalog browsing, clean variant UX, and frictionless checkout.',
      },
      {
        num: '02',
        accent: 'peri',
        title: 'Multi-Vendor Marketplaces',
        detail: 'Vendor onboarding, SKU moderation, and automated payout tracking.',
      },
      {
        num: '03',
        accent: 'sky',
        title: 'Shopify & WooCommerce',
        detail: 'Bespoke themes, custom apps, and performance optimization.',
      },
      {
        num: '04',
        accent: 'mint',
        title: 'Payment & ERP Webhooks',
        detail: 'Reliable Razorpay, Stripe, shipping, and accounting integrations.',
      },
    ],
    workflowTitle: 'How a commerce build ships.',
    workflowIntro: 'Structured delivery from catalog modeling to payment testing.',
    workflow: [
      {
        num: '01',
        accent: 'yellow',
        title: 'Catalog & Checkout Scope',
        detail: 'Define SKU variants, tax rules, and shipping zones.',
      },
      {
        num: '02',
        accent: 'sky',
        title: 'Storefront UX',
        detail: 'Prototype mobile product discovery and cart flows.',
      },
      {
        num: '03',
        accent: 'peri',
        title: 'API & Gateway Sync',
        detail: 'Wire payment webhooks, vendor portals, and order states.',
      },
      {
        num: '04',
        accent: 'mint',
        title: 'Load QA & Cutover',
        detail: 'Test end-to-end transactions and launch cleanly.',
      },
    ],
    proofLabel: 'View CashMitra Case Study',
    proofHref: '/our-work/case-studies/#cashmitra',
    ctaTitle: 'Scaling a retail or D2C build?',
    ctaCopy: 'Discuss your storefront or marketplace architecture with our team.',
  },

  healthcare: {
    slug: 'industries/healthcare',
    title: 'Healthcare',
    seoTitle: 'Healthcare Software, Booking Portals & Apps | Digitelixx',
    description:
      'Patient booking portals, clinic operations dashboards, and role-scoped healthcare applications engineered by Digitelixx.',
    eyebrow: 'HEALTHCARE · SECTOR ENGINEERING',
    h1: 'Reliable booking portals and clinic software built for patient clarity.',
    intro: 'Structured appointment intake, doctor schedules, and role-scoped patient records.',
    heroVariant: 'dark-sheen',
    accent: 'sky',
    stats: [
      { label: 'PRIMARY FOCUS', value: 'Booking & Clinic Ops' },
      { label: 'ARCHITECTURE', value: 'Role-Scoped Access' },
      { label: 'DELIVERY', value: 'Web & Mobile Apps' },
    ],
    challengesTitle: 'Clinic friction removed cleanly.',
    challengesIntro: 'Replacing phone-only scheduling and scattered paper intake with structured portals.',
    challenges: [
      {
        num: '01',
        accent: 'sky',
        challenge: 'Phone booking overloads front desks.',
        solution: 'Self-serve slot booking synced with doctor availability.',
      },
      {
        num: '02',
        accent: 'mint',
        challenge: 'Paper intake slows patient check-in.',
        solution: 'Mobile-friendly pre-visit forms routed directly to clinic staff.',
      },
      {
        num: '03',
        accent: 'peri',
        challenge: 'Shared logins risk sensitive records.',
        solution: 'Strict role-based access separating patients, doctors, and admins.',
      },
    ],
    systemsTitle: 'What we engineer for healthcare.',
    systemsIntro: 'Dependable digital systems for clinics, diagnostic centers, and health platforms.',
    systems: [
      {
        num: '01',
        accent: 'sky',
        title: 'Patient Booking Portals',
        detail: 'Doctor directories, slot availability, and automated confirmation alerts.',
      },
      {
        num: '02',
        accent: 'mint',
        title: 'Clinic Operations Dashboards',
        detail: 'Daily queue views, check-in status, and staff shift coordination.',
      },
      {
        num: '03',
        accent: 'peri',
        title: 'Patient Companion Apps',
        detail: 'iOS and Android apps for appointments, reports, and reminders.',
      },
      {
        num: '04',
        accent: 'yellow',
        title: 'Payment & Lab Webhooks',
        detail: 'Clean APIs connecting consultation billing and diagnostic reports.',
      },
    ],
    workflowTitle: 'How a healthcare build ships.',
    workflowIntro: 'Careful scoping around privacy, permissions, and front-desk speed.',
    workflow: [
      {
        num: '01',
        accent: 'sky',
        title: 'Role & Flow Mapping',
        detail: 'Define patient, doctor, and front-desk permissions.',
      },
      {
        num: '02',
        accent: 'mint',
        title: 'Accessible UI Blueprint',
        detail: 'Design clear, high-contrast booking and intake screens.',
      },
      {
        num: '03',
        accent: 'peri',
        title: 'Portal & API Build',
        detail: 'Engineer scheduling logic, notifications, and audit logs.',
      },
      {
        num: '04',
        accent: 'yellow',
        title: 'QA & Handover',
        detail: 'Verify every edge case and transfer clean repositories.',
      },
    ],
    ctaTitle: 'Building a healthcare platform?',
    ctaCopy: 'Discuss your clinic portal or patient app requirements with our team.',
  },

  education: {
    slug: 'industries/education',
    title: 'Education',
    seoTitle: 'Education Portals, LMS & Student App Development | Digitelixx',
    description:
      'Admission portals, cohort learning hubs, and student companion apps engineered by Digitelixx.',
    eyebrow: 'EDUCATION · SECTOR ENGINEERING',
    h1: 'Learning portals and admission systems built for clarity.',
    intro: 'Structured student onboarding, cohort content hubs, and fee-tracking dashboards.',
    heroVariant: 'paper-plane',
    accent: 'peri',
    stats: [
      { label: 'PRIMARY FOCUS', value: 'Admissions & Portals' },
      { label: 'PLATFORMS', value: 'Web · iOS · Android' },
      { label: 'OWNERSHIP', value: 'Zero Platform Lock-In' },
    ],
    challengesTitle: 'Academic workflows simplified.',
    challengesIntro: 'Replacing scattered admission sheets and clunky legacy portals.',
    challenges: [
      {
        num: '01',
        accent: 'peri',
        challenge: 'Manual admission forms create backlogs.',
        solution: 'Multi-step digital intake with document upload and status tracking.',
      },
      {
        num: '02',
        accent: 'sky',
        challenge: 'Students struggle on legacy portals.',
        solution: 'Fast, mobile-first dashboards for schedules, cohorts, and resources.',
      },
      {
        num: '03',
        accent: 'yellow',
        challenge: 'Fee tracking lives in spreadsheets.',
        solution: 'Integrated payment gateways with automated receipt ledgers.',
      },
    ],
    systemsTitle: 'What we engineer for education.',
    systemsIntro: 'Custom portals and mobile apps for institutes, cohorts, and edtech teams.',
    systems: [
      {
        num: '01',
        accent: 'peri',
        title: 'Admission & Intake Portals',
        detail: 'Structured applications, document verification, and counselor queues.',
      },
      {
        num: '02',
        accent: 'sky',
        title: 'Cohort & Course Hubs',
        detail: 'Role-scoped modules, session schedules, and assignment submissions.',
      },
      {
        num: '03',
        accent: 'mint',
        title: 'Student Mobile Apps',
        detail: 'Cross-platform apps for attendance, announcements, and study access.',
      },
      {
        num: '04',
        accent: 'yellow',
        title: 'Fee & Gateway Sync',
        detail: 'Automated installment tracking, invoices, and payment webhooks.',
      },
    ],
    workflowTitle: 'How an education build ships.',
    workflowIntro: 'Iterative delivery aligned around academic terms and onboarding dates.',
    workflow: [
      {
        num: '01',
        accent: 'peri',
        title: 'Role & Term Scope',
        detail: 'Map student, faculty, and admin workflows cleanly.',
      },
      {
        num: '02',
        accent: 'sky',
        title: 'Student UX Prototype',
        detail: 'Validate mobile navigation and intake steps early.',
      },
      {
        num: '03',
        accent: 'mint',
        title: 'Portal & App Build',
        detail: 'Ship weekly staging builds with live payment integration.',
      },
      {
        num: '04',
        accent: 'yellow',
        title: 'Launch & Handover',
        detail: 'Test peak enrollment flows and transfer full source code.',
      },
    ],
    ctaTitle: 'Planning an education portal?',
    ctaCopy: 'Share your admission or learning platform goals with our Mumbai team.',
  },

  manufacturing: {
    slug: 'industries/manufacturing',
    title: 'Manufacturing',
    seoTitle: 'Manufacturing Software, Dealer Portals & ERP Tools | Digitelixx',
    description:
      'B2B dealer management portals, production tracking, and inventory dispatch software engineered by Digitelixx.',
    eyebrow: 'MANUFACTURING · SECTOR ENGINEERING',
    h1: 'Dealer portals and B2B systems built for plant-to-dispatch clarity.',
    intro: 'Role-based dealer ordering, live stock ledgers, and automated GST dispatch sync.',
    heroVariant: 'canvas-wash',
    accent: 'pink',
    stats: [
      { label: 'PRIMARY FOCUS', value: 'B2B DMS & Inventory' },
      { label: 'SHIPPED PROOF', value: 'Anand Enterprise DMS' },
      { label: 'INTEGRATIONS', value: 'Billing & ERP Sync' },
    ],
    challengesTitle: 'Distribution bottlenecks eliminated.',
    challengesIntro: 'Replacing manual spreadsheets and phone-based dealer orders with live portals.',
    challenges: [
      {
        num: '01',
        accent: 'pink',
        challenge: 'Spreadsheet orders delay dispatch.',
        solution: 'Self-serve dealer portals with instant order placement and approvals.',
      },
      {
        num: '02',
        accent: 'sky',
        challenge: 'Regional stock visibility lags behind.',
        solution: 'Live warehouse and batch inventory ledgers across territories.',
      },
      {
        num: '03',
        accent: 'yellow',
        challenge: 'Manual invoicing slows reconciliation.',
        solution: 'Automated GST-ready dispatch summaries synced with accounting.',
      },
    ],
    systemsTitle: 'What we engineer for manufacturing.',
    systemsIntro: 'Custom internal software and B2B portals tailored to your distribution rules.',
    systems: [
      {
        num: '01',
        accent: 'pink',
        title: 'Dealer Management Portals',
        detail: 'Territory-scoped logins for order entry, credit limits, and status.',
      },
      {
        num: '02',
        accent: 'sky',
        title: 'Inventory & Dispatch Ledgers',
        detail: 'Real-time stock allocation from factory floor to regional hubs.',
      },
      {
        num: '03',
        accent: 'mint',
        title: 'Production & QC Dashboards',
        detail: 'Internal web tools tracking batch milestones and quality checks.',
      },
      {
        num: '04',
        accent: 'yellow',
        title: 'ERP & Accounting Sync',
        detail: 'Clean REST APIs connecting Tally, Zoho, or custom billing tools.',
      },
    ],
    workflowTitle: 'How a manufacturing build ships.',
    workflowIntro: 'Phased rollouts that transition dealers without operational downtime.',
    workflow: [
      {
        num: '01',
        accent: 'yellow',
        title: 'Workflow Audit',
        detail: 'Map dealer tiers, approval queues, and stock rules.',
      },
      {
        num: '02',
        accent: 'sky',
        title: 'Portal Prototype',
        detail: 'Validate fast tabular order entry on desktop and mobile.',
      },
      {
        num: '03',
        accent: 'mint',
        title: 'Staged Rollout',
        detail: 'Launch dealer ordering first, then dispatch and billing sync.',
      },
      {
        num: '04',
        accent: 'peri',
        title: 'Handover & Docs',
        detail: 'Deliver full repositories and relational schema documentation.',
      },
    ],
    proofLabel: 'View Anand Enterprise Case Study',
    proofHref: '/our-work/case-studies/#anand-enterprise',
    ctaTitle: 'Modernizing dealer or plant ops?',
    ctaCopy: 'Share your distribution workflows with our Mumbai engineering team.',
  },

  logistics: {
    slug: 'industries/logistics',
    title: 'Logistics',
    seoTitle: 'Logistics Software, Fleet Dashboards & Tracking Apps | Digitelixx',
    description:
      'Fleet dispatch dashboards, shipment tracking portals, and driver companion apps engineered by Digitelixx.',
    eyebrow: 'LOGISTICS · SECTOR ENGINEERING',
    h1: 'Dispatch dashboards and tracking apps built for live visibility.',
    intro: 'Unified fleet coordination, milestone alerts, and mobile driver check-ins.',
    heroVariant: 'dark-sheen',
    accent: 'sky',
    stats: [
      { label: 'PRIMARY FOCUS', value: 'Dispatch & Tracking' },
      { label: 'PLATFORMS', value: 'Web Ops & Driver Apps' },
      { label: 'RELIABILITY', value: 'Offline-Ready Sync' },
    ],
    challengesTitle: 'Fleet blind spots resolved.',
    challengesIntro: 'Connecting dispatchers, drivers, and clients through one real-time pipeline.',
    challenges: [
      {
        num: '01',
        accent: 'sky',
        challenge: 'Phone check-ins delay status updates.',
        solution: 'Mobile driver apps logging pickup, transit, and delivery milestones.',
      },
      {
        num: '02',
        accent: 'mint',
        challenge: 'Manual manifests cause route errors.',
        solution: 'Centralized dispatch boards assigning loads and vehicles cleanly.',
      },
      {
        num: '03',
        accent: 'peri',
        challenge: 'Clients lack live shipment visibility.',
        solution: 'Self-serve tracking portals with automated webhook notifications.',
      },
    ],
    systemsTitle: 'What we engineer for logistics.',
    systemsIntro: 'Operational dashboards and field apps built for high-frequency movement.',
    systems: [
      {
        num: '01',
        accent: 'sky',
        title: 'Dispatch Control Dashboards',
        detail: 'Live trip boards, fleet allocation, and exception alerts.',
      },
      {
        num: '02',
        accent: 'mint',
        title: 'Driver Companion Apps',
        detail: 'Lightweight Android/iOS apps with proof-of-delivery capture.',
      },
      {
        num: '03',
        accent: 'peri',
        title: 'Client Tracking Portals',
        detail: 'Clean shipment timelines, invoices, and automated status emails.',
      },
      {
        num: '04',
        accent: 'yellow',
        title: 'Webhook & ERP Sync',
        detail: 'Reliable APIs connecting warehouse, billing, and carrier feeds.',
      },
    ],
    workflowTitle: 'How a logistics build ships.',
    workflowIntro: 'Engineered around field bandwidth constraints and dispatch speed.',
    workflow: [
      {
        num: '01',
        accent: 'sky',
        title: 'Route & Role Mapping',
        detail: 'Define dispatcher, driver, and client portal permissions.',
      },
      {
        num: '02',
        accent: 'mint',
        title: 'Field App Prototype',
        detail: 'Test low-tap driver check-in flows on mobile devices.',
      },
      {
        num: '03',
        accent: 'peri',
        title: 'Ops & API Build',
        detail: 'Connect live trip state, alerts, and proof-of-delivery sync.',
      },
      {
        num: '04',
        accent: 'yellow',
        title: 'QA & Cutover',
        detail: 'Verify offline resilience and transfer full source ownership.',
      },
    ],
    ctaTitle: 'Building logistics or fleet software?',
    ctaCopy: 'Discuss your dispatch or tracking architecture with our Mumbai team.',
  },
};
