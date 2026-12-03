export type FaqCategoryId = 'scope' | 'process' | 'pricing' | 'tech' | 'support';

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export interface FaqCategory {
  id: FaqCategoryId;
  num: string;
  shortLabel: string;
  title: string;
  accent: 'yellow' | 'sky' | 'peri' | 'mint' | 'pink';
  items: FaqEntry[];
}

export interface EngineeringGuarantee {
  num: string;
  accent: string;
  title: string;
  copy: string;
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: 'scope',
    num: '01',
    shortLabel: 'Scope & Start',
    title: 'Project Scope & Getting Started',
    accent: 'yellow',
    items: [
      {
        id: 'scope-types',
        question: 'What types of digital products does Digitelixx build?',
        answer:
          'We focus exclusively on design and software engineering: custom websites, web portals, internal business software (CRM/ERP), ecommerce storefronts, multi-tenant SaaS products, REST/GraphQL APIs, and Android/iOS mobile apps.',
      },
      {
        id: 'scope-prepare',
        question: 'What should we prepare before a discovery call?',
        answer:
          'A short summary of your business workflow, core goals, reference links, or current bottlenecks is enough. We help translate rough operational notes into a structured technical scope during the call.',
      },
      {
        id: 'scope-sprint',
        question: 'Can we start with a Discovery & Architecture Sprint for complex builds?',
        answer:
          'Yes. For large custom software or multi-role platforms, we offer a focused scoping sprint covering workflow mapping, database architecture, and clickable wireframes before full build commitment.',
      },
      {
        id: 'scope-redesign',
        question: 'Do you rebuild legacy websites or replace spreadsheet-driven workflows?',
        answer:
          'Yes. A large portion of our work involves modernizing slow template websites and replacing scattered spreadsheets or brittle tools with unified, fast internal systems.',
      },
    ],
  },
  {
    id: 'process',
    num: '02',
    shortLabel: 'Timelines & Process',
    title: 'Timelines, Process & Collaboration',
    accent: 'sky',
    items: [
      {
        id: 'process-timelines',
        question: 'How long does a typical website, software, or app project take?',
        answer:
          'Focused business websites typically launch in 3 to 5 weeks. Custom business software, marketplaces, and mobile applications usually run 6 to 12 weeks depending on integrations and role complexity.',
      },
      {
        id: 'process-weekly',
        question: 'How do we track progress during development?',
        answer:
          'Every project runs on structured weekly milestones with live staging links so your team reviews real working screens and workflows continuously rather than waiting until launch week.',
      },
      {
        id: 'process-direct',
        question: 'Who will we communicate with day to day?',
        answer:
          'You work directly with the senior engineers and product lead building your system — eliminating multi-layer account-manager handoffs and keeping technical decisions transparent.',
      },
      {
        id: 'process-global',
        question: 'Do you work with international clients outside Mumbai and India?',
        answer:
          'Yes. From our studio in Malad West, Mumbai, we collaborate directly with teams across India, UAE, the UK, Europe, and North America with overlapping daily standup windows.',
      },
    ],
  },
  {
    id: 'pricing',
    num: '03',
    shortLabel: 'Pricing & Ownership',
    title: 'Pricing, Engagement Models & Ownership',
    accent: 'peri',
    items: [
      {
        id: 'pricing-models',
        question: 'Do you work on fixed-milestone scope or dedicated teams?',
        answer:
          'Both. Defined websites, storefronts, and scoped portals use fixed milestone pricing, while evolving SaaS platforms and ongoing product roadmaps can engage a dedicated monthly engineering squad.',
      },
      {
        id: 'pricing-cost',
        question: 'What factors determine the cost of a website or software build?',
        answer:
          'Scope cost depends on custom UI complexity, user roles and permissions, third-party API or ERP integrations, data migration requirements, and target release timeline.',
      },
      {
        id: 'pricing-ownership',
        question: 'Do we receive 100% ownership of source code, designs, and cloud accounts?',
        answer:
          'Yes. Every Git repository, design file, database schema, and cloud configuration belongs 100% to your company with zero proprietary lock-in or per-seat licensing fees.',
      },
      {
        id: 'pricing-payments',
        question: 'How are project payments structured?',
        answer:
          'Payments are tied cleanly to agreed delivery gates — typically kickoff, design/architecture sign-off, core build staging approval, and final production launch.',
      },
    ],
  },
  {
    id: 'tech',
    num: '04',
    shortLabel: 'Tech Stack & APIs',
    title: 'Architecture, Tech Stack & Integrations',
    accent: 'mint',
    items: [
      {
        id: 'tech-selection',
        question: 'How do you choose the right technology stack for a project?',
        answer:
          'We match proven tools to the problem — such as Astro, React, and TypeScript for high-speed web platforms, Node.js/Python/PostgreSQL for custom software, and React Native or Flutter for mobile apps.',
      },
      {
        id: 'tech-integrations',
        question: 'Can you integrate with Razorpay, Stripe, Zoho, Tally, or existing ERPs?',
        answer:
          'Yes. We engineer reliable REST APIs and webhook pipelines connecting payment gateways, shipping carriers, accounting systems, CRMs, WhatsApp notifications, and internal databases.',
      },
      {
        id: 'tech-performance',
        question: 'How do you handle mobile responsiveness, speed, and security?',
        answer:
          'Every build is tested across 375px mobile to desktop viewports, optimized for Core Web Vitals, and engineered with strict input validation, role-based access control, and HTTPS security hygiene.',
      },
      {
        id: 'tech-existing',
        question: 'Can Digitelixx take over or modernize an existing codebase?',
        answer:
          'Yes. We begin with a focused code and schema audit to identify bottlenecks and either refactor critical modules incrementally or plan a zero-downtime migration.',
      },
    ],
  },
  {
    id: 'support',
    num: '05',
    shortLabel: 'Launch & Support',
    title: 'Launch, Hosting & Post-Launch Support',
    accent: 'pink',
    items: [
      {
        id: 'support-launch',
        question: 'Do you handle production deployment, DNS, and cloud setup?',
        answer:
          'Yes. We configure production hosting on Cloudflare Pages, AWS, or your preferred infrastructure, handle DNS and SSL cutover, and run final live smoke checks.',
      },
      {
        id: 'support-window',
        question: 'What happens immediately after launch?',
        answer:
          'Every launch includes a dedicated stabilization window for real-traffic monitoring, edge-case fixes, and smooth team onboarding along with technical handover documentation.',
      },
      {
        id: 'support-retainer',
        question: 'Do you offer ongoing maintenance and feature iteration retainers?',
        answer:
          'Yes. Optional monthly engineering retainers cover security updates, uptime monitoring, performance tuning, and continuous roadmap feature releases.',
      },
      {
        id: 'support-start',
        question: 'How quickly can our team kick off a new project?',
        answer:
          'We reply to every enquiry within one business day to schedule a 30-minute scoping call, and most new engagements begin discovery within the same week.',
      },
    ],
  },
];

export const ENGINEERING_GUARANTEES: EngineeringGuarantee[] = [
  {
    num: '01',
    accent: 'var(--c-yellow)',
    title: '100% Source Ownership',
    copy: 'Full Git repositories, Figma designs, and cloud infrastructure stay directly under your company accounts.',
  },
  {
    num: '02',
    accent: 'var(--c-sky)',
    title: 'NDA & Confidential Scoping',
    copy: 'Share operational workflows or proprietary ideas securely — mutual NDAs are available before discovery.',
  },
  {
    num: '03',
    accent: 'var(--c-mint)',
    title: 'Direct Engineer Access',
    copy: 'Talk straight with the engineers architecting and shipping your product from kickoff through post-launch.',
  },
];
