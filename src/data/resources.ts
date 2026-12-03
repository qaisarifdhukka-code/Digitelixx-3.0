export interface ResourceCategory {
  num: string;
  accent: 'yellow' | 'sky' | 'peri' | 'mint' | 'pink';
  kicker: string;
  title: string;
  copy: string;
  href: string;
}

export interface FeaturedGuide {
  id: string;
  category: string;
  readTime: string;
  title: string;
  summary: string;
  href: string;
  tint: string;
  accent: string;
}

export type InsightTopic = 'All' | 'Websites' | 'Software' | 'Mobile Apps' | 'Technology';

export interface InsightArticle {
  id: string;
  topic: Exclude<InsightTopic, 'All'>;
  readTime: string;
  title: string;
  excerpt: string;
  href: string;
  tint: string;
}

export interface TopicExploreLink {
  label: string;
  href: string;
}

export interface ResourceFaq {
  id: string;
  question: string;
  answer: string;
}

export const RESOURCE_CATEGORIES: ResourceCategory[] = [
  {
    num: '01',
    accent: 'yellow',
    kicker: 'FOUNDATIONS',
    title: 'Development Guides',
    copy: 'Practical handbooks covering scoping, architecture, UI systems, and launch checklists.',
    href: '/resources/development-guides/',
  },
  {
    num: '02',
    accent: 'sky',
    kicker: 'BUDGETING',
    title: 'Website Development Cost Guides',
    copy: 'Transparent breakdowns of what drives website timelines, features, and investment.',
    href: '/resources/website-development-cost-guides/',
  },
  {
    num: '03',
    accent: 'peri',
    kicker: 'SYSTEMS',
    title: 'Software Development Insights',
    copy: 'Engineering notes on replacing spreadsheets, CRM/ERP design, and workflow automation.',
    href: '/resources/software-development-insights/',
  },
  {
    num: '04',
    accent: 'mint',
    kicker: 'IOS & ANDROID',
    title: 'App Development Guides',
    copy: 'Planning guides for mobile architecture, offline sync, and store release readiness.',
    href: '/resources/app-development-guides/',
  },
  {
    num: '05',
    accent: 'pink',
    kicker: 'DECISIONS',
    title: 'Technology Comparisons',
    copy: 'Objective trade-offs across Astro vs. Next.js, custom software vs. SaaS, and mobile stacks.',
    href: '/resources/technology-comparisons/',
  },
  {
    num: '06',
    accent: 'yellow',
    kicker: 'ANSWERS',
    title: 'Engineering FAQs',
    copy: 'Direct answers on timelines, source code ownership, NDAs, and post-launch retainers.',
    href: '/resources/faqs/',
  },
];

export const FEATURED_GUIDES: FeaturedGuide[] = [
  {
    id: 'fg-cost',
    category: 'COST & SCOPING GUIDE',
    readTime: '6 MIN READ',
    title: 'What actually determines website and custom software development cost in 2026',
    summary:
      'A practical breakdown of UI complexity, user roles, third-party API integrations, and milestone scoping so founders can budget accurately without agency guesswork.',
    href: '/resources/website-development-cost-guides/',
    tint: '#FFEBCB',
    accent: 'var(--c-yellow)',
  },
  {
    id: 'fg-erp',
    category: 'SOFTWARE INSIGHTS',
    readTime: '5 MIN READ',
    title: 'When custom internal software beats patched spreadsheets and SaaS subscriptions',
    summary: 'How growing teams eliminate manual reconciliation and per-seat licensing drag.',
    href: '/resources/software-development-insights/',
    tint: '#D4EEFD',
    accent: 'var(--c-sky)',
  },
  {
    id: 'fg-stack',
    category: 'TECH COMPARISON',
    readTime: '4 MIN READ',
    title: 'Static-first Astro vs. full React web apps: choosing the right frontend architecture',
    summary: 'Matching rendering strategy to real SEO, speed, and portal interactivity needs.',
    href: '/resources/technology-comparisons/',
    tint: '#E6E1FF',
    accent: 'var(--c-peri)',
  },
];

export const INSIGHT_TOPICS: InsightTopic[] = ['All', 'Websites', 'Software', 'Mobile Apps', 'Technology'];

export const LATEST_INSIGHTS: InsightArticle[] = [
  {
    id: 'ins-1',
    topic: 'Websites',
    readTime: '4 MIN READ',
    title: 'Why 0-box static-first frontends cut mobile load times under 1 second',
    excerpt: 'Reducing client JavaScript bloat and layout clutter improves mobile conversion cleanly.',
    href: '/resources/development-guides/',
    tint: '#FFEBCB',
  },
  {
    id: 'ins-2',
    topic: 'Software',
    readTime: '5 MIN READ',
    title: 'Designing role-based permissions for multi-branch operations portals',
    excerpt: 'Structuring branch managers, finance, and admin scopes cleanly before writing API routes.',
    href: '/resources/software-development-insights/',
    tint: '#D4EEFD',
  },
  {
    id: 'ins-3',
    topic: 'Mobile Apps',
    readTime: '5 MIN READ',
    title: 'Cross-platform React Native vs. native builds for customer & field apps',
    excerpt: 'When a shared codebase wins on release speed and when native modules are worth scoping.',
    href: '/resources/app-development-guides/',
    tint: '#E6E1FF',
  },
  {
    id: 'ins-4',
    topic: 'Technology',
    readTime: '4 MIN READ',
    title: 'Webhook reliability patterns for Razorpay, Stripe, and ERP sync pipelines',
    excerpt: 'Signature verification, idempotency keys, and safe retry queues for billing events.',
    href: '/resources/technology-comparisons/',
    tint: '#D8F5E9',
  },
  {
    id: 'ins-5',
    topic: 'Websites',
    readTime: '6 MIN READ',
    title: 'Website redesign checklist: migrating URLs without losing search equity',
    excerpt: 'Handling redirects, canonicals, schema markup, and Core Web Vitals during launch.',
    href: '/resources/website-development-cost-guides/',
    tint: '#F8DFFC',
  },
  {
    id: 'ins-6',
    topic: 'Software',
    readTime: '4 MIN READ',
    title: 'Why clean PostgreSQL schemas matter more than trendy backend frameworks',
    excerpt: 'Model core entities and foreign keys cleanly upfront to avoid painful migrations later.',
    href: '/resources/development-guides/',
    tint: '#FFEBCB',
  },
];

export const EXPLORE_BY_TOPIC: TopicExploreLink[] = [
  { label: 'Website Development', href: '/website-development/' },
  { label: 'Software Development', href: '/software-development/' },
  { label: 'Application Development', href: '/application-development/' },
  { label: 'Ecommerce Development', href: '/ecommerce-development/' },
  { label: 'Technology & Engineering', href: '/technologies/' },
];

export const RESOURCE_FAQS: ResourceFaq[] = [
  {
    id: 'rf-1',
    question: 'Who writes the engineering guides and insights at Digitelixx?',
    answer:
      'Every guide is authored directly from practical scoping, architecture, and delivery experience by our Mumbai engineering team — zero generic filler.',
  },
  {
    id: 'rf-2',
    question: 'Can we use your cost guides to estimate our own project budget?',
    answer:
      'Yes. Our cost breakdowns explain the exact technical scope drivers (UI depth, roles, integrations) so you can benchmark realistic ranges before a scoping call.',
  },
  {
    id: 'rf-3',
    question: 'Do you help teams choose between off-the-shelf tools and custom software?',
    answer:
      'Yes. During technical discovery we honestly recommend existing SaaS/Shopify tools when they fit, or custom software when your workflows require it.',
  },
  {
    id: 'rf-4',
    question: 'Where can we read answers about timelines, NDAs, and code ownership?',
    answer:
      'Visit our dedicated FAQs directory for 20 structured answers covering project scoping, sprint cadence, ownership, and post-launch support.',
  },
];
