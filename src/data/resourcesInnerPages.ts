export interface HandbookChapter {
  num: string;
  stage: string;
  title: string;
  summary: string;
  takeaway: string;
  linkLabel: string;
  linkHref: string;
}

export interface ChecklistItem {
  num: string;
  title: string;
  detail: string;
}

export const DEV_GUIDES_DATA = {
  crumb: 'Development Guides',
  kicker: 'RESOURCES · DEVELOPMENT GUIDES',
  title: 'Engineering handbooks from first scope to production launch.',
  sub: 'Practical guides written by DIGITELIXX engineers to help founders and product teams plan architecture, avoid scope drift, and ship reliable software.',
  stats: [
    { label: 'Coverage', value: 'Scope · UI · QA · Launch' },
    { label: 'Format', value: 'Stage-by-Stage Playbooks' },
    { label: 'Audience', value: 'Founders & Tech Leads' },
  ],
  featured: {
    badge: 'FEATURED HANDBOOK',
    readTime: '7 MIN READ',
    title: 'How to scope a custom web or software build without cost overruns.',
    summary:
      'Most budget overruns happen before a single line of code is written. Learn how to separate Phase 1 core workflows from Phase 2 enhancements, define clear acceptance criteria, and lock repository ownership from day one.',
    pillars: [
      'Define user roles and critical data flows before UI wireframes',
      'Separate must-have launch workflows from nice-to-have automation',
      'Require weekly staging builds and documented API contracts',
    ],
    ctaLabel: 'Review Our Process',
    ctaHref: '/company/our-process/',
  },
  chapters: [
    {
      num: '01',
      stage: 'DISCOVERY & SPECS',
      title: 'Writing a technical brief engineers can actually estimate',
      summary:
        'Turn high-level business goals into concrete user flows, integration lists, and non-functional requirements.',
      takeaway: 'Eliminates vague estimates and aligns timelines early.',
      linkLabel: 'Our Approach',
      linkHref: '/company/our-approach/',
    },
    {
      num: '02',
      stage: 'UI/UX & ARCHITECTURE',
      title: 'Designing component systems that stay fast as pages grow',
      summary:
        'Structure typography, design tokens, and reusable layout primitives before building individual screens.',
      takeaway: 'Cuts frontend rework and keeps Core Web Vitals green.',
      linkLabel: 'Frontend Stack',
      linkHref: '/technologies/frontend-technologies/',
    },
    {
      num: '03',
      stage: 'ENGINEERING & QA',
      title: 'Milestone-based delivery with staging environments',
      summary:
        'Use structured TypeScript contracts, automated checks, and weekly staging reviews to catch regressions early.',
      takeaway: 'Predictable sprint velocity without launch-week surprises.',
      linkLabel: 'Software Services',
      linkHref: '/software-development/',
    },
    {
      num: '04',
      stage: 'LAUNCH & HANDOVER',
      title: 'Repository ownership, DNS cutover, and post-launch care',
      summary:
        'Verify environment variables, SSL, backups, and full Git repository transfer before production traffic switches over.',
      takeaway: '100% client ownership with zero vendor lock-in.',
      linkLabel: 'Website Services',
      linkHref: '/website-development/',
    },
  ] satisfies HandbookChapter[],
  checklist: [
    {
      num: '01',
      title: 'Core Web Vitals & Asset Budgets',
      detail: 'Verify LCP, CLS, image compression, and zero render-blocking scripts on production builds.',
    },
    {
      num: '02',
      title: 'Semantic HTML & Technical SEO',
      detail: 'Check canonical URLs, XML sitemaps, structured metadata, and single-H1 hierarchy per route.',
    },
    {
      num: '03',
      title: 'Accessibility & Keyboard Focus',
      detail: 'Test contrast ratios, ARIA labels on interactive controls, and full keyboard navigation.',
    },
    {
      num: '04',
      title: 'Security Headers & Auth Checks',
      detail: 'Confirm HTTPS/HSTS, rate limiting, input validation, and role-based permission boundaries.',
    },
    {
      num: '05',
      title: 'Automated Backups & Rollbacks',
      detail: 'Ensure database snapshots and instant deployment rollbacks are tested before DNS cutover.',
    },
    {
      num: '06',
      title: 'Clean Repository Handover',
      detail: 'Deliver documented source code, environment templates, and architecture notes in your Git org.',
    },
  ] satisfies ChecklistItem[],
};

export interface CostDriver {
  num: string;
  title: string;
  impact: string;
  detail: string;
}

export interface ScopeTierRow {
  dimension: string;
  corporate: string;
  customPlatform: string;
  webApp: string;
}

export const COST_GUIDES_DATA = {
  crumb: 'Website Development Cost Guides',
  kicker: 'RESOURCES · COST & SCOPING GUIDES',
  title: 'What actually drives website development cost and timelines.',
  sub: 'A transparent engineering breakdown of scope variables, CMS complexity, integrations, and how to budget realistically without inflated guesswork.',
  stats: [
    { label: 'Focus', value: 'Scope & Cost Drivers' },
    { label: 'Comparison', value: '3 Project Tiers' },
    { label: 'Approach', value: 'Milestone Transparency' },
  ],
  drivers: [
    {
      num: '01',
      title: 'Information Architecture & Page Templates',
      impact: 'HIGH IMPACT',
      detail:
        'A 10-page site built from 4 distinct layout templates costs far less than 10 bespoke, art-directed pages with custom interactive sections.',
    },
    {
      num: '02',
      title: 'Custom Design System vs. Adapted Layout',
      impact: 'MEDIUM–HIGH',
      detail:
        'Bespoke brand typography, custom SVG illustrations, and motion choreography require dedicated design and frontend engineering sprints.',
    },
    {
      num: '03',
      title: 'CMS & Content Modeling Complexity',
      impact: 'MEDIUM',
      detail:
        'Static editorial pages are fast to ship. Multi-language collections, role-based editorial workflows, and dynamic filtering add backend setup.',
    },
    {
      num: '04',
      title: 'Third-Party Integrations & APIs',
      impact: 'HIGH IMPACT',
      detail:
        'Connecting CRMs, payment gateways, booking engines, or ERP inventories requires webhook handling, error retries, and security testing.',
    },
    {
      num: '05',
      title: 'Performance, SEO & Migration Scope',
      impact: 'MEDIUM',
      detail:
        'Preserving legacy URL equity via 301 redirect maps, schema markup, and strict Core Web Vitals optimization protects organic traffic during redesigns.',
    },
  ] satisfies CostDriver[],
  tierRows: [
    {
      dimension: 'Typical Use Case',
      corporate: 'Company site, service showcase, lead capture',
      customPlatform: 'Content-rich brand hub, multi-service directory, CMS',
      webApp: 'Customer portal, SaaS dashboard, booking or B2B workflow',
    },
    {
      dimension: 'Typical Timeline',
      corporate: '3 – 5 Weeks',
      customPlatform: '6 – 10 Weeks',
      webApp: '10 – 16+ Weeks',
    },
    {
      dimension: 'Architecture',
      corporate: 'Static / Astro edge build + lightweight forms',
      customPlatform: 'Astro / React + headless CMS + search/filters',
      webApp: 'Full-stack TypeScript, PostgreSQL, Auth & REST APIs',
    },
    {
      dimension: 'QA & Testing',
      corporate: 'Responsive, cross-browser & Lighthouse audit',
      customPlatform: 'CMS preview workflows, redirects & schema validation',
      webApp: 'Role permissions, API integration tests & load checks',
    },
  ] satisfies ScopeTierRow[],
  multipliers: [
    'Unfinished copy or brand assets arriving mid-development',
    'Late-stage additions of user logins, dashboards, or custom billing',
    'Legacy database cleanup or undocumented third-party APIs',
    'Multiple rounds of structural layout changes after engineering starts',
  ],
  leanPractices: [
    'Lock the sitemap and core user flows before visual design begins',
    'Reuse clean, modular layout patterns across secondary pages',
    'Launch Phase 1 with essential integrations and phase secondary tools',
    'Prepare content and imagery alongside early architecture sprints',
  ],
};

export interface SoftwareNote {
  num: string;
  tag: string;
  title: string;
  body: string;
  href: string;
  linkLabel: string;
}

export const SOFTWARE_INSIGHTS_DATA = {
  crumb: 'Software Development Insights',
  kicker: 'RESOURCES · SOFTWARE INSIGHTS',
  title: 'Engineering notes on custom systems and workflow automation.',
  sub: 'How growing teams replace brittle spreadsheets, unify disconnected SaaS tools, and design maintainable internal software.',
  stats: [
    { label: 'Topics', value: 'ERP · CRM · Automation' },
    { label: 'Data Layer', value: 'PostgreSQL & Clean APIs' },
    { label: 'Guarantee', value: '100% IP Ownership' },
  ],
  notes: [
    {
      num: '01',
      tag: 'MODERNIZATION',
      title: 'Signs your team has outgrown spreadsheets',
      body: 'When version conflicts, manual copy-pasting, and broken formulas slow down daily operations, a focused web portal with validated inputs and role permissions pays back immediately.',
      href: '/software-development/business-software-development/',
      linkLabel: 'Business Software',
    },
    {
      num: '02',
      tag: 'SYSTEM DESIGN',
      title: 'Modular CRM & ERP architecture over monoliths',
      body: 'Build around your exact sales, inventory, and billing stages instead of forcing staff into rigid enterprise modules nobody uses.',
      href: '/software-development/crm-development/',
      linkLabel: 'CRM & ERP Systems',
    },
    {
      num: '03',
      tag: 'INTEGRATIONS',
      title: 'Connecting accounting, shipping, and webhooks reliably',
      body: 'Idempotent webhook handlers, retry queues, and clear sync logs ensure orders and invoices never silently drop between systems.',
      href: '/software-development/software-integration/',
      linkLabel: 'Software Integration',
    },
  ] satisfies SoftwareNote[],
  saasWins: [
    'Standardized workflows like email marketing, payroll, or basic helpdesk',
    'Immediate need with zero custom business logic or unique approval rules',
    'Small team size where per-seat licensing remains inexpensive',
  ],
  customWins: [
    'Proprietary pricing, multi-branch inventory, or specialized operational rules',
    'Heavy per-seat SaaS costs scaling faster than your actual headcount',
    'Need for unified reporting across sales, warehouse, and finance data',
  ],
  pillars: [
    {
      num: '01',
      title: 'Relational Data Integrity',
      detail: 'PostgreSQL schemas with foreign keys, migrations, and audit history.',
    },
    {
      num: '02',
      title: 'Role-Based Access Control',
      detail: 'Granular permissions per department, branch, or external partner.',
    },
    {
      num: '03',
      title: 'Observable Integrations',
      detail: 'Structured error logs and webhook retry policies for external APIs.',
    },
    {
      num: '04',
      title: 'Full Code Ownership',
      detail: 'Every repository, migration script, and deployment config belongs to you.',
    },
  ] satisfies ChecklistItem[],
};

export interface MobileStep {
  num: string;
  phase: string;
  title: string;
  copy: string;
}

export const APP_GUIDES_DATA = {
  crumb: 'App Development Guides',
  kicker: 'RESOURCES · APP DEVELOPMENT GUIDES',
  title: 'Planning guides for iOS, Android, and cross-platform mobile apps.',
  sub: 'Architecture checklists covering platform selection, offline-first data sync, backend API contracts, and App Store release readiness.',
  stats: [
    { label: 'Platforms', value: 'iOS · Android · Cross-Platform' },
    { label: 'Core Focus', value: 'UX, Sync & Store Release' },
    { label: 'Primary Stack', value: 'React Native & TypeScript' },
  ],
  steps: [
    {
      num: '01',
      phase: 'PLATFORM STRATEGY',
      title: 'Validate cross-platform fit before splitting codebases',
      copy: 'For most business, commerce, and companion apps, React Native delivers shared TypeScript logic and native UI performance without maintaining two separate teams.',
    },
    {
      num: '02',
      phase: 'OFFLINE & SYNC',
      title: 'Design for patchy mobile networks from day one',
      copy: 'Field-ops, logistics, and retail apps need local state caching, optimistic UI updates, and conflict-safe sync when connectivity returns.',
    },
    {
      num: '03',
      phase: 'API CONTRACT',
      title: 'Keep mobile payloads lean and versioned',
      copy: 'Versioned REST APIs prevent older installed app versions from breaking when new features ship to the backend.',
    },
    {
      num: '04',
      phase: 'STORE READINESS',
      title: 'Prepare privacy, test accounts, and review assets early',
      copy: 'Apple App Store and Google Play reviews require clear data-deletion flows, demo credentials, and compliant permission prompts.',
    },
  ] satisfies MobileStep[],
  tradeoffs: [
    {
      criterion: 'Codebase & Team',
      crossPlatform: 'Single TypeScript/React Native codebase for iOS & Android',
      native: 'Two separate codebases (Swift for iOS, Kotlin for Android)',
    },
    {
      criterion: 'Time to Launch',
      crossPlatform: 'Faster unified releases and simultaneous feature parity',
      native: 'Longer parallel build and QA cycles per platform',
    },
    {
      criterion: 'Hardware & OS APIs',
      crossPlatform: 'Covers camera, push, biometrics, GPS, and custom native modules',
      native: 'Best suited for heavy 3D/AR, low-level Bluetooth, or OS-first features',
    },
    {
      criterion: 'Ongoing Maintenance',
      crossPlatform: 'Lower long-term cost with shared bug fixes and upgrades',
      native: 'Double maintenance surface across OS updates',
    },
  ],
  releaseChecklist: [
    { num: '01', title: 'Crash & Performance Telemetry', detail: 'Monitor cold-start times, JS frame drops, and real-device crash reports.' },
    { num: '02', title: 'Push Notification Routing', detail: 'Verify deep links open the exact screen from terminated and background states.' },
    { num: '03', title: 'Account Deletion Compliance', detail: 'In-app account and data deletion flow required for App Store approval.' },
    { num: '04', title: 'Biometric & Token Security', detail: 'Store auth tokens in Keychain / Keystore, never in plain async storage.' },
    { num: '05', title: 'OTA & Store Update Strategy', detail: 'Combine staged store rollouts with safe minor hotfix pipelines.' },
    { num: '06', title: 'Device Matrix Testing', detail: 'Validate layout and gestures across small iOS screens and mid-tier Android devices.' },
  ] satisfies ChecklistItem[],
};

export interface ComparisonMatrix {
  id: string;
  kicker: string;
  title: string;
  leftLabel: string;
  rightLabel: string;
  rows: { topic: string; left: string; right: string }[];
  verdict: string;
}

export const TECH_COMPARISONS_DATA = {
  crumb: 'Technology Comparisons',
  kicker: 'RESOURCES · TECHNOLOGY COMPARISONS',
  title: 'Objective stack trade-offs for web, software, and data systems.',
  sub: 'No hype or one-size-fits-all bias — clear engineering comparisons to help you choose the right architecture for your product.',
  stats: [
    { label: 'Comparisons', value: '3 Core Decisions' },
    { label: 'Focus', value: 'Speed · Cost · Maintainability' },
    { label: 'Stack Hub', value: 'DIGITELIXX Verified' },
  ],
  matrices: [
    {
      id: 'astro-vs-nextjs',
      kicker: 'FRONTEND & WEB ARCHITECTURE',
      title: 'Astro vs. Next.js',
      leftLabel: 'Astro (with React Islands)',
      rightLabel: 'Next.js (Full React Runtime)',
      rows: [
        {
          topic: 'Best Fit',
          left: 'Marketing sites, editorial hubs, B2B platforms, content-driven stores',
          right: 'Highly stateful web apps, authenticated dashboards, heavy client routing',
        },
        {
          topic: 'JavaScript Payload',
          left: 'Zero JS by default; hydrates only interactive islands',
          right: 'Ships React runtime and hydration bundles across routes',
        },
        {
          topic: 'Core Web Vitals',
          left: 'Consistently ultra-fast LCP and minimal INP out of the box',
          right: 'Strong with careful server-component and bundle discipline',
        },
      ],
      verdict:
        'Choose Astro for high-speed websites and content platforms; choose Next.js or a dedicated React SPA when the entire experience is an interactive application.',
    },
    {
      id: 'custom-vs-saas',
      kicker: 'BUSINESS SYSTEMS',
      title: 'Custom Software vs. Off-the-Shelf SaaS',
      leftLabel: 'Custom Built Software',
      rightLabel: 'Off-the-Shelf SaaS',
      rows: [
        {
          topic: 'Workflow Fit',
          left: 'Built around your exact operational steps, approvals, and data model',
          right: 'Forces teams to adapt around generic, pre-built templates',
        },
        {
          topic: 'Cost Curve',
          left: 'Higher upfront build investment, predictable hosting long term',
          right: 'Low initial setup, escalating per-user monthly licensing',
        },
        {
          topic: 'IP & Control',
          left: '100% source code and roadmap ownership',
          right: 'Dependent on vendor pricing, limits, and feature roadmap',
        },
      ],
      verdict:
        'Use SaaS for commodity back-office needs; build custom software when workflows are your competitive advantage or per-seat fees become prohibitive.',
    },
    {
      id: 'postgres-vs-mongo',
      kicker: 'DATA LAYER',
      title: 'PostgreSQL vs. Document Databases',
      leftLabel: 'PostgreSQL (Relational)',
      rightLabel: 'Document / NoSQL Store',
      rows: [
        {
          topic: 'Data Integrity',
          left: 'Strict schemas, foreign keys, and ACID transactions',
          right: 'Flexible schema structure; integrity handled in application code',
        },
        {
          topic: 'Complex Reporting',
          left: 'Native SQL joins, aggregations, and financial/ERP reporting',
          right: 'Requires aggregation pipelines or external analytics sync',
        },
        {
          topic: 'Typical Fit',
          left: 'SaaS, CRM/ERP, e-commerce orders, billing, and user permissions',
          right: 'Unstructured logs, rapidly shifting catalog attributes, event feeds',
        },
      ],
      verdict:
        'PostgreSQL (paired with Prisma) is our default for business applications because relational integrity and reporting matter as systems mature.',
    },
  ] satisfies ComparisonMatrix[],
  selectionRules: [
    {
      num: '01',
      title: 'Team Maintainability',
      detail: 'We prefer typed TypeScript, Astro, React, and PostgreSQL so any senior engineer can onboard cleanly.',
    },
    {
      num: '02',
      title: 'Performance Budget',
      detail: 'Every framework choice is measured against real mobile load times and Core Web Vitals.',
    },
    {
      num: '03',
      title: 'Integration Surface',
      detail: 'Select tools that expose clean REST/webhook boundaries for your CRM, payment, and ERP stack.',
    },
    {
      num: '04',
      title: 'Total Cost of Ownership',
      detail: 'Balance initial engineering speed against 3-year hosting, licensing, and maintenance overhead.',
    },
  ] satisfies ChecklistItem[],
};
