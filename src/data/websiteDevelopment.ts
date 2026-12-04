export type WebAccent = 'yellow' | 'sky' | 'peri' | 'mint' | 'pink';

export interface WebCapability {
  num: string;
  title: string;
  href: string;
  accent: WebAccent;
  summary: string;
}

export interface WebSpecRow {
  attribute: string;
  detail: string;
}

export interface WebArchitectureTab {
  id: string;
  label: string;
  summary: string;
  rows: WebSpecRow[];
}

export interface WebStandard {
  num: string;
  accent: Exclude<WebAccent, 'pink'>;
  title: string;
  detail: string;
}

export const WEB_CAPABILITIES: WebCapability[] = [
  {
    num: '01',
    title: 'Custom Website Development',
    href: '/website-development/custom-website-development/',
    accent: 'yellow',
    summary: 'Bespoke brand websites built cleanly from scratch without bloated themes.',
  },
  {
    num: '02',
    title: 'Business Website Development',
    href: '/website-development/business-website-development/',
    accent: 'sky',
    summary: 'Structured company sites designed to convert qualified B2B enquiries.',
  },
  {
    num: '03',
    title: 'Corporate Website Development',
    href: '/website-development/corporate-website-development/',
    accent: 'peri',
    summary: 'Multi-vertical enterprise flagships with clean editorial governance.',
  },
  {
    num: '04',
    title: 'Web Application Development',
    href: '/website-development/web-application-development/',
    accent: 'mint',
    summary: 'Interactive browser portals, calculators, and authenticated workflows.',
  },
  {
    num: '05',
    title: 'Website Redesign',
    href: '/website-development/website-redesign/',
    accent: 'pink',
    summary: 'Modernizing slow legacy sites into sub-second, mobile-first platforms.',
  },
  {
    num: '06',
    title: 'Website Development Cost',
    href: '/website-development/website-development-cost/',
    accent: 'yellow',
    summary: 'Transparent scope tiers and timeline benchmarks for web projects.',
  },
];

export const WEB_ARCHITECTURE_TABS: WebArchitectureTab[] = [
  {
    id: 'corporate',
    label: 'Marketing & Corporate',
    summary: 'Static-first Astro architecture built for instant page loads and clean SEO.',
    rows: [
      { attribute: 'Best Fit', detail: 'Company flagships, product launches, and multi-page SEO hubs' },
      { attribute: 'Frontend Stack', detail: 'Astro + TypeScript + selective React islands' },
      { attribute: 'Content Control', detail: 'Typed Markdown/JSON or headless CMS integration' },
      { attribute: 'Typical Timeline', detail: '3–5 weeks from kickoff to production launch' },
    ],
  },
  {
    id: 'webapp',
    label: 'Web Application',
    summary: 'Interactive portals with role-based authentication and live database state.',
    rows: [
      { attribute: 'Best Fit', detail: 'Client portals, booking engines, and internal dashboards' },
      { attribute: 'Frontend Stack', detail: 'React / Next.js + strict TypeScript + REST APIs' },
      { attribute: 'Data Layer', detail: 'PostgreSQL schemas with role-scoped API endpoints' },
      { attribute: 'Typical Timeline', detail: '5–9 weeks with weekly staging builds' },
    ],
  },
  {
    id: 'redesign',
    label: 'Redesign & Migration',
    summary: 'Zero-downtime rebuilds preserving search equity while cutting payload bloat.',
    rows: [
      { attribute: 'Best Fit', detail: 'Slow WordPress, Wix, or legacy template websites' },
      { attribute: 'Migration Scope', detail: 'URL redirect mapping, schema markup, and asset cleanup' },
      { attribute: 'Performance Gain', detail: 'Sub-second mobile loads and 95+ Core Web Vitals targets' },
      { attribute: 'Typical Timeline', detail: '2–4 weeks depending on page count' },
    ],
  },
];

export const WEB_STANDARDS: WebStandard[] = [
  {
    num: '01',
    accent: 'yellow',
    title: 'Sub-Second Loads',
    detail: 'Minimal JavaScript payloads and edge-cached static HTML.',
  },
  {
    num: '02',
    accent: 'sky',
    title: 'Semantic Accessibility',
    detail: 'Clean landmarks, keyboard navigation, and verified contrast.',
  },
  {
    num: '03',
    accent: 'mint',
    title: 'Technical SEO Structure',
    detail: 'Canonical URLs, clean heading hierarchy, and JSON-LD schema.',
  },
  {
    num: '04',
    accent: 'peri',
    title: 'Zero Template Bloat',
    detail: 'Hand-authored components with full Git repository handover.',
  },
];
