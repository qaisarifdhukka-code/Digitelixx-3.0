export interface WhyIndiaPoint {
  num: string;
  accent: string;
  title: string;
  copy: string;
}

export interface ClientSegment {
  num: string;
  title: string;
  copy: string;
}

export interface GlobalServiceItem {
  num: string;
  accent: string;
  kicker: string;
  title: string;
  copy: string;
  href: string;
}

export interface TimezoneWindow {
  id: 'uae' | 'uk' | 'us';
  region: string;
  offset: string;
  istWindow: string;
  localWindow: string;
  cadence: string;
  accent: string;
}

export interface CollabPillar {
  num: string;
  title: string;
  copy: string;
}

export interface EngagementModel {
  num: string;
  accent: 'yellow' | 'sky' | 'peri';
  kicker: string;
  title: string;
  bestFor: string;
  points: string[];
  href: string;
  ctaLabel: string;
}

export interface GlobalFaq {
  id: string;
  question: string;
  answer: string;
}

export const WHY_INDIA_POINTS: WhyIndiaPoint[] = [
  {
    num: '01',
    accent: 'var(--c-yellow)',
    title: 'Senior Engineering Value',
    copy: 'Full-stack product engineers at sustainable international budgets without quality trade-offs.',
  },
  {
    num: '02',
    accent: 'var(--c-sky)',
    title: 'Timezone Overlap',
    copy: 'Full-day sync with UAE/Gulf teams and daily overlap windows for UK, Europe, and US.',
  },
  {
    num: '03',
    accent: 'var(--c-mint)',
    title: 'Direct Communication',
    copy: 'Clear English technical collaboration directly with the engineers building your product.',
  },
  {
    num: '04',
    accent: 'var(--c-peri)',
    title: 'IP & Code Ownership',
    copy: 'Mutual NDA protection with 100% repository, design, and cloud ownership from day one.',
  },
];

export const CLIENT_SEGMENTS: ClientSegment[] = [
  {
    num: '01',
    title: 'Startups',
    copy: 'MVPs, SaaS products, and launch-ready web platforms.',
  },
  {
    num: '02',
    title: 'Small & Medium Businesses',
    copy: 'Storefronts, portals, and workflow automation.',
  },
  {
    num: '03',
    title: 'Enterprises',
    copy: 'Custom internal software, ERP sync, and modernization.',
  },
  {
    num: '04',
    title: 'International Agencies',
    copy: 'Reliable white-label web, app, and API engineering.',
  },
];

export const GLOBAL_SERVICES: GlobalServiceItem[] = [
  {
    num: '01',
    accent: 'var(--c-yellow)',
    kicker: 'LONG-TERM CAPACITY',
    title: 'Offshore Development',
    copy: 'Establish a reliable offshore engineering extension in Mumbai aligned with your product roadmap and coding standards.',
    href: '/global-development/offshore-development/',
  },
  {
    num: '02',
    accent: 'var(--c-sky)',
    kicker: 'END-TO-END DELIVERY',
    title: 'Software Outsourcing',
    copy: 'Hand over scoped websites, custom business software, or mobile builds from architecture through production launch.',
    href: '/global-development/software-outsourcing/',
  },
  {
    num: '03',
    accent: 'var(--c-mint)',
    kicker: 'EMBEDDED SQUADS',
    title: 'Dedicated Development Teams',
    copy: 'Scale faster with dedicated frontend, backend, mobile, and UI builders working inside your Slack and Git workflows.',
    href: '/global-development/dedicated-development-team/',
  },
  {
    num: '04',
    accent: 'var(--c-peri)',
    kicker: 'CROSS-BORDER EXECUTION',
    title: 'International Project Delivery',
    copy: 'Structured milestone governance, weekly staging demos, and transparent reporting across timezones.',
    href: '/global-development/international-project-delivery/',
  },
];

export const TIMEZONE_WINDOWS: TimezoneWindow[] = [
  {
    id: 'uae',
    region: 'UAE & Middle East',
    offset: 'GST · UTC+04:00',
    istWindow: '10:30 AM – 07:30 PM IST',
    localWindow: '09:00 AM – 06:00 PM GST',
    cadence: 'Full working-day synchronous overlap for live standups, scoping, and rapid QA.',
    accent: 'var(--c-yellow)',
  },
  {
    id: 'uk',
    region: 'UK & Europe',
    offset: 'GMT / CET · UTC+00/+01',
    istWindow: '02:30 PM – 07:30 PM IST',
    localWindow: '09:00 AM – 02:00 PM GMT',
    cadence: '5+ hours of daily overlap covering morning standups, PR reviews, and staging demos.',
    accent: 'var(--c-sky)',
  },
  {
    id: 'us',
    region: 'North America',
    offset: 'EST / PST · UTC-05/-08',
    istWindow: '06:30 PM – 09:30 PM IST',
    localWindow: '08:00 AM – 11:00 AM EST',
    cadence: 'Dedicated morning sync window plus overnight sprint progress ready before your workday starts.',
    accent: 'var(--c-peri)',
  },
];

export const COLLAB_PILLARS: CollabPillar[] = [
  {
    num: '01',
    title: 'Communication',
    copy: 'Direct Slack, Microsoft Teams, or WhatsApp channels with engineers — zero agency translation layers.',
  },
  {
    num: '02',
    title: 'Project Management',
    copy: 'Clear sprint boards, scoped tickets, and single-point engineering lead ownership from kickoff to launch.',
  },
  {
    num: '03',
    title: 'Time Zone Coordination',
    copy: 'Scheduled overlap windows for live reviews paired with async Loom/staging notes across borders.',
  },
  {
    num: '04',
    title: 'Delivery & Reporting',
    copy: 'Weekly clickable staging links, Git pull requests, and concise Friday progress summaries.',
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    num: '01',
    accent: 'yellow',
    kicker: 'DEFINED MILESTONES',
    title: 'Fixed Scope',
    bestFor: 'Best for clearly scoped websites, MVPs, portals, and defined software modules.',
    points: [
      'Locked deliverable roadmap & milestone schedule',
      'Predictable phased budget before build starts',
      'Weekly staging previews & full code handover',
    ],
    href: '/company/contact-us/',
    ctaLabel: 'Request Fixed Scope',
  },
  {
    num: '02',
    accent: 'sky',
    kicker: 'SCALING ROADMAPS',
    title: 'Dedicated Team',
    bestFor: 'Best for growing SaaS products, continuous ERP/CRM evolution, and agency partners.',
    points: [
      'Dedicated monthly engineering capacity in Mumbai',
      'Direct integration into your Slack & Git workflow',
      'Flexible sprint priorities as requirements evolve',
    ],
    href: '/global-development/dedicated-development-team/',
    ctaLabel: 'Explore Dedicated Teams',
  },
  {
    num: '03',
    accent: 'peri',
    kicker: 'FLEXIBLE ITERATION',
    title: 'Time & Material',
    bestFor: 'Best for ongoing optimizations, R&D integrations, and evolving technical backlogs.',
    points: [
      'Transparent weekly engineering hours & logs',
      'Scale capacity up or down per sprint cycle',
      'Ideal for audits, upgrades & API extensions',
    ],
    href: '/company/contact-us/',
    ctaLabel: 'Discuss Engagement',
  },
];

export const GLOBAL_FAQS: GlobalFaq[] = [
  {
    id: 'gd-nda',
    question: 'How do you protect intellectual property and confidentiality for international clients?',
    answer:
      'We sign mutual NDAs prior to technical discovery and commit all code directly to repositories owned by your company account.',
  },
  {
    id: 'gd-timezone',
    question: 'How do you manage meetings across UAE, UK, Europe, and US timezones?',
    answer:
      'Our Mumbai team maintains dedicated overlap windows from 9:00 AM GST through 11:00 AM EST for live standups, backed by async staging updates.',
  },
  {
    id: 'gd-onboarding',
    question: 'How quickly can an offshore project or dedicated team start?',
    answer:
      'Scoped projects typically begin discovery within one week of kickoff, and dedicated engineers onboard into your workflow in 5 to 7 business days.',
  },
  {
    id: 'gd-ownership',
    question: 'Do we retain 100% ownership of source code, designs, and cloud setups?',
    answer:
      'Yes. Every line of code, Figma file, database schema, and deployment pipeline belongs 100% to your business with zero lock-in.',
  },
];
