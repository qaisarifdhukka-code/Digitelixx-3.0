export type PortfolioDiscipline = 'All' | 'Websites' | 'Custom Software' | 'Mobile Apps' | 'Ecommerce';

export interface PortfolioProject {
  num: string;
  id: string;
  title: string;
  client: string;
  discipline: Exclude<PortfolioDiscipline, 'All'>;
  industry: string;
  accent: 'yellow' | 'sky' | 'peri' | 'mint' | 'pink';
  summary: string;
  stack: string[];
  caseStudyHref?: string;
}

export interface TransformationRow {
  num: string;
  domain: string;
  before: string;
  after: string;
  accent: 'yellow' | 'sky' | 'peri';
}

export interface PortfolioScopeItem {
  num: string;
  title: string;
  detail: string;
}

export const PORTFOLIO_DISCIPLINES: PortfolioDiscipline[] = [
  'All',
  'Websites',
  'Custom Software',
  'Mobile Apps',
  'Ecommerce',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    num: '01',
    id: 'cashmitra',
    title: 'Phone Buy & Sell Exchange Platform',
    client: 'CashMitra',
    discipline: 'Ecommerce',
    industry: 'Digital Commerce',
    accent: 'yellow',
    summary: 'Instant phone valuation, verified device store, partner retailer portal, and pickup agent panel.',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL'],
    caseStudyHref: '/our-work/case-studies/#cashmitra',
  },
  {
    num: '02',
    id: 'anand-enterprise',
    title: 'Dealer Management Portal',
    client: 'Anand Enterprise',
    discipline: 'Custom Software',
    industry: 'Distribution & Ops',
    accent: 'sky',
    summary: 'Role-based DMS with live stock tracking, dealer orders, and dispatch sync.',
    stack: ['React', 'TypeScript', 'REST APIs', 'PostgreSQL'],
    caseStudyHref: '/our-work/case-studies/#anand-enterprise',
  },
  {
    num: '03',
    id: 'al-kabeer',
    title: 'Multi-City Travel Portal',
    client: 'Al-Kabeer Tours & Travels',
    discipline: 'Websites',
    industry: 'Travel & Hospitality',
    accent: 'yellow',
    summary: 'Fast Hajj & Umrah package browser with structured enquiry routing.',
    stack: ['Astro', 'TypeScript', 'Tailwind CSS'],
    caseStudyHref: '/our-work/case-studies/#al-kabeer',
  },
  {
    num: '04',
    id: 'magic-group',
    title: 'Corporate Web Platform',
    client: 'Magic Group',
    discipline: 'Websites',
    industry: 'Real Estate & Infra',
    accent: 'mint',
    summary: 'Multi-vertical corporate flagship engineered for speed and lead capture.',
    stack: ['Astro', 'React', 'Cloudflare Pages'],
    caseStudyHref: '/our-work/case-studies/#magic-group',
  },
  {
    num: '05',
    id: 'eto-platform',
    title: 'Booking Companion App',
    client: 'ETO Technology Platform',
    discipline: 'Mobile Apps',
    industry: 'Consumer Services',
    accent: 'peri',
    summary: 'iOS and Android app backed by a unified real-time booking API.',
    stack: ['React Native', 'TypeScript', 'Node.js'],
  },
  {
    num: '06',
    id: 'mithera-commerce',
    title: 'D2C Brand Storefront',
    client: 'Mithera',
    discipline: 'Ecommerce',
    industry: 'Retail & D2C',
    accent: 'pink',
    summary: 'Conversion-focused storefront with synced payments and shipping webhooks.',
    stack: ['Shopify', 'Liquid', 'TypeScript'],
  },
];

export const PORTFOLIO_TRANSFORMATIONS: TransformationRow[] = [
  {
    num: '01',
    domain: 'Distribution & Ops',
    before: 'Manual Excel sheets and WhatsApp order follow-ups.',
    after: 'Live role-based DMS with instant dispatch visibility.',
    accent: 'sky',
  },
  {
    num: '02',
    domain: 'Multi-City Travel',
    before: 'Static PDF brochures and unstructured phone enquiries.',
    after: 'Filterable packages routing qualified leads to advisors.',
    accent: 'yellow',
  },
  {
    num: '03',
    domain: 'Vendor Commerce',
    before: 'Disconnected seller sheets and manual payouts.',
    after: 'Unified vendor portal with automated order splitting.',
    accent: 'peri',
  },
];

export const PORTFOLIO_SCOPE_ITEMS: PortfolioScopeItem[] = [
  {
    num: '01',
    title: 'Websites & Portals',
    detail: 'Sub-second static and hybrid web builds.',
  },
  {
    num: '02',
    title: 'Custom Software',
    detail: 'Tailored CRM, ERP, and internal dashboards.',
  },
  {
    num: '03',
    title: 'Mobile Apps',
    detail: 'Cross-platform iOS and Android releases.',
  },
  {
    num: '04',
    title: 'Full Handover',
    detail: 'Clean Git repositories in your own accounts.',
  },
];

/* ---------- Case Studies Page Data ---------- */

export interface CaseStudyMetric {
  label: string;
  value: string;
}

export interface CaseStudyEntry {
  id: string;
  num: string;
  client: string;
  title: string;
  sector: string;
  accent: 'yellow' | 'sky' | 'peri' | 'mint';
  problem: string;
  architecture: string;
  outcome: string;
  stack: string[];
}

export interface ArchitectureMatrixRow {
  project: string;
  systemType: string;
  coreStack: string;
  integrations: string;
  handover: string;
}

export const CASE_STUDY_STRIP: CaseStudyMetric[] = [
  { label: 'SYSTEMS DOCUMENTED', value: '04 Deep Dives' },
  { label: 'ENGINEERING SCOPE', value: 'Web · DMS · Commerce' },
  { label: 'HANDOVER MODEL', value: '100% Client Owned' },
];

export const CASE_STUDIES: CaseStudyEntry[] = [
  {
    id: 'cashmitra',
    num: '01',
    client: 'CashMitra',
    title: 'Smartphone Buy & Sell Exchange Platform',
    sector: 'Re-Commerce',
    accent: 'yellow',
    problem: 'Device trade-ins needed instant pricing, retailer onboarding, and tracked doorstep pickups.',
    architecture: 'Customer buy/sell exchange paired with dedicated partner retailer and pickup agent panels.',
    outcome: 'Fast device quotes, verified smartphone resale, and end-to-end pickup tracking.',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL'],
  },
  {
    id: 'anand-enterprise',
    num: '02',
    client: 'Anand Enterprise',
    title: 'Dealer Management & Operations Dashboard',
    sector: 'Distribution & B2B',
    accent: 'sky',
    problem: 'Regional dealer orders and stock allocations lived in manual spreadsheets.',
    architecture: 'Role-based web portal scoping admins, managers, and dealers with live dispatch ledgers.',
    outcome: 'Real-time visibility across pending orders, stock levels, and GST dispatch summaries.',
    stack: ['React', 'TypeScript', 'REST APIs', 'PostgreSQL'],
  },
  {
    id: 'al-kabeer',
    num: '03',
    client: 'Al-Kabeer Tours & Travels',
    title: 'Multi-City Package & Enquiry Portal',
    sector: 'Travel & Hospitality',
    accent: 'peri',
    problem: 'Travelers struggled to compare seasonal packages across cities on slow brochure pages.',
    architecture: 'Mobile-first Astro portal with city/tier filtering and pre-filled enquiry routing.',
    outcome: 'Instant page loads, structured lead intake, and effortless staff itinerary updates.',
    stack: ['Astro', 'TypeScript', 'Tailwind CSS', 'Cloudflare'],
  },
  {
    id: 'magic-group',
    num: '04',
    client: 'Magic Group',
    title: 'Corporate Multi-Vertical Web Platform',
    sector: 'Real Estate & Enterprise',
    accent: 'mint',
    problem: 'Expanding verticals needed one cohesive flagship instead of scattered microsites.',
    architecture: 'Static-first web platform with shared design tokens and division-level enquiry routing.',
    outcome: 'Sub-second corporate navigation with clean extensibility for new business units.',
    stack: ['Astro', 'React', 'TypeScript', 'Cloudflare'],
  },
];

export const ARCHITECTURE_MATRIX: ArchitectureMatrixRow[] = [
  {
    project: 'CashMitra',
    systemType: 'Multi-Vendor Marketplace',
    coreStack: 'Next.js · Node.js · PostgreSQL',
    integrations: 'Payment Webhooks · Seller Ledger',
    handover: 'Git Repo + Cloud Config',
  },
  {
    project: 'Anand Enterprise',
    systemType: 'B2B Dealer Portal (DMS)',
    coreStack: 'React · TypeScript · REST APIs',
    integrations: 'RBAC · Inventory & Dispatch Sync',
    handover: 'Git Repo + DB Schema Docs',
  },
  {
    project: 'Al-Kabeer Tours',
    systemType: 'Multi-City Travel Portal',
    coreStack: 'Astro · TypeScript · CSS Grid',
    integrations: 'Structured Enquiry Routing',
    handover: 'Static Edge Deploy + Docs',
  },
  {
    project: 'Magic Group',
    systemType: 'Corporate Flagship',
    coreStack: 'Astro · React · Cloudflare',
    integrations: 'Division Routing · Schema.org',
    handover: 'Full Source Ownership',
  },
];

/* ---------- Project Stories Page Data ---------- */

export interface StudioFact {
  label: string;
  value: string;
}

export interface StoryTimelineStep {
  num: string;
  phase: string;
  title: string;
  detail: string;
  accent: 'yellow' | 'sky' | 'peri' | 'mint';
}

export interface ProjectStoryChronicle {
  num: string;
  client: string;
  title: string;
  accent: 'yellow' | 'sky' | 'peri';
  kickoff: string;
  iteration: string;
  launch: string;
  quote: string;
  attribution: string;
}

export const STORIES_STUDIO_FACTS: StudioFact[] = [
  { label: 'WEEKLY CADENCE', value: 'Live Staging Builds' },
  { label: 'DIRECT ACCESS', value: 'Engineers & Leads' },
  { label: 'FINAL MILESTONE', value: 'Clean Repo Handover' },
];

export const STORY_TIMELINE_STEPS: StoryTimelineStep[] = [
  {
    num: '01',
    phase: 'WEEK 01',
    title: 'Workflow Scoping',
    detail: 'Map user roles and edge cases before code begins.',
    accent: 'yellow',
  },
  {
    num: '02',
    phase: 'WEEK 02',
    title: 'Clickable Blueprints',
    detail: 'Validate page flows and mobile layouts early.',
    accent: 'sky',
  },
  {
    num: '03',
    phase: 'ITERATIVE',
    title: 'Weekly Staging',
    detail: 'Review live preview URLs with direct feedback.',
    accent: 'peri',
  },
  {
    num: '04',
    phase: 'LAUNCH',
    title: 'QA & Handover',
    detail: 'Verify every device and transfer full Git repos.',
    accent: 'mint',
  },
];

export const PROJECT_STORY_CHRONICLES: ProjectStoryChronicle[] = [
  {
    num: '01',
    client: 'Al-Kabeer Tours & Travels',
    title: 'From static PDFs to a structured booking flow.',
    accent: 'yellow',
    kickoff: 'Seasonal packages lived inside PDF flyers and WhatsApp broadcasts.',
    iteration: 'Prototyped mobile city-and-tier filters first before wiring intake.',
    launch: 'Launched before peak demand with structured advisor lead routing.',
    quote:
      '“Digitelixx rebuilt our multi-city package system from scratch. Enquiries became structured and pages load instantly.”',
    attribution: 'Faisal Ansari · Director, Al-Kabeer Tours & Travels',
  },
  {
    num: '02',
    client: 'Anand Enterprise',
    title: 'Replacing spreadsheets with a live dealer portal.',
    accent: 'sky',
    kickoff: 'Regional orders moved through phone calls and manual spreadsheets.',
    iteration: 'Shipped in stages: dealer login first, then approval and dispatch queues.',
    launch: 'Zero-downtime transition with unified stock and dispatch reporting.',
    quote:
      '“Having one engineering team handle our portal and backend meant zero handoff delays.”',
    attribution: 'Operations Lead · Anand Enterprise',
  },
  {
    num: '03',
    client: 'CashMitra',
    title: 'Uniting buyer UX and vendor operations.',
    accent: 'peri',
    kickoff: 'Needed fast storefront browsing alongside strict seller payout rules.',
    iteration: 'Weekly staging builds tested real vendor flows and checkout edge cases.',
    launch: 'Shipped with clean storefront/vendor APIs and full source ownership.',
    quote:
      '“They translated complex multi-vendor rules into a fast, intuitive interface without bloating the timeline.”',
    attribution: 'Product Team · CashMitra',
  },
];
