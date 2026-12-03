export interface GlobalSubNavLink {
  label: string;
  href: string;
}

export const GLOBAL_SIBLING_LINKS: GlobalSubNavLink[] = [
  { label: 'Offshore Development', href: '/global-development/offshore-development/' },
  { label: 'Software Outsourcing', href: '/global-development/software-outsourcing/' },
  { label: 'Hire Developers in India', href: '/global-development/hire-developers-in-india/' },
  { label: 'Dedicated Development Team', href: '/global-development/dedicated-development-team/' },
  { label: 'International Project Delivery', href: '/global-development/international-project-delivery/' },
];

export const OFFSHORE_DATA = {
  whyPoints: [
    {
      num: '01',
      accent: 'var(--c-yellow)',
      title: 'Seamless Workflow Integration',
      copy: 'Engineers join your existing Git repositories, issue trackers, and CI pipelines rather than working in disconnected silos.',
    },
    {
      num: '02',
      accent: 'var(--c-sky)',
      title: 'Security & Confidentiality First',
      copy: 'Mutual NDAs, least-privilege repository access, and environment-isolated credentials protect sensitive business data.',
    },
    {
      num: '03',
      accent: 'var(--c-mint)',
      title: '100% IP & Code Ownership',
      copy: 'Every commit, architecture document, and cloud setup remains directly under your company accounts with zero lock-in.',
    },
  ],
  podSteps: [
    {
      num: '01',
      accent: 'var(--c-yellow)',
      title: 'Repository & Environment Alignment',
      copy: 'We align on branching rules, TypeScript/linting standards, staging URLs, and access permissions before code begins.',
    },
    {
      num: '02',
      accent: 'var(--c-sky)',
      title: 'Scheduled Sync & Async Updates',
      copy: 'Agreed standup windows paired with clear pull-request notes keep your internal tech leads informed.',
    },
    {
      num: '03',
      accent: 'var(--c-mint)',
      title: 'Continuous Staging Verification',
      copy: 'Features ship to preview environments weekly for functional QA and stakeholder sign-off.',
    },
    {
      num: '04',
      accent: 'var(--c-peri)',
      title: 'Clean Documentation & Handover',
      copy: 'Architecture decisions, API contracts, and deployment runbooks stay documented inside your repository.',
    },
  ],
  securityCols: [
    {
      kicker: 'IP & LEGAL SAFEGUARDS',
      title: 'Contractual clarity from kickoff.',
      points: [
        'Mutual NDA executed prior to sharing proprietary workflows or schemas',
        'All source code, UI assets, and intellectual property belong 100% to the client',
        'Zero third-party proprietary wrappers or hidden licensing dependencies',
      ],
    },
    {
      kicker: 'ENGINEERING HYGIENE',
      title: 'Controlled access & clean deployments.',
      points: [
        'Role-scoped access to Git repositories, staging servers, and cloud dashboards',
        'Environment secrets managed strictly outside version-controlled codebases',
        'Pull-request reviews and automated build checks before production merges',
      ],
    },
  ],
};

export const OUTSOURCING_DATA = {
  deliverables: [
    {
      num: '01',
      title: 'Architecture & Technical Scoping',
      copy: 'Translate business goals into clear database schemas, user flows, and realistic delivery milestones.',
    },
    {
      num: '02',
      title: 'UI/UX & Frontend Engineering',
      copy: 'Clean, responsive interfaces built in Astro, React, and TypeScript with sub-second load discipline.',
    },
    {
      num: '03',
      title: 'Custom Backend & APIs',
      copy: 'Role-based business software, payment gateways, and third-party ERP/CRM integrations.',
    },
    {
      num: '04',
      title: 'QA, Launch & Handover',
      copy: 'Cross-device verification, production deployment, and full repository handover.',
    },
  ],
  comparisonRows: [
    {
      factor: 'Best Fit Scenario',
      inHouse: 'Long-term core product R&D requiring daily in-office domain immersion.',
      outsourced: 'Defined websites, custom software modules, or MVP launches with clear milestones.',
    },
    {
      factor: 'Ramp-Up & Overhead',
      inHouse: 'Requires recruiting, onboarding, payroll, and ongoing management bandwidth.',
      outsourced: 'Ready engineering unit led by a single technical point of contact.',
    },
    {
      factor: 'Cost Predictability',
      inHouse: 'Fixed recurring salaries regardless of seasonal or post-launch workload shifts.',
      outsourced: 'Milestone-based scoping aligned directly to agreed deliverables.',
    },
    {
      factor: 'Knowledge & Ownership',
      inHouse: 'Stays naturally inside internal teams over multi-year cycles.',
      outsourced: 'Protected via clean Git history, inline docs, and 100% repository handover.',
    },
  ],
  governancePoints: [
    { num: '01', accent: 'var(--c-yellow)', title: 'Signed Scope & Milestones', copy: 'Every sprint ties back to agreed features and acceptance criteria.' },
    { num: '02', accent: 'var(--c-sky)', title: 'Weekly Clickable Staging', copy: 'Inspect working builds in your browser rather than waiting for final handover.' },
    { num: '03', accent: 'var(--c-mint)', title: 'Cross-Viewport QA', copy: 'Every release is verified across desktop and 375px mobile before cutover.' },
  ],
};

export const HIRE_INDIA_DATA = {
  roles: [
    {
      num: '01',
      accent: 'yellow',
      kicker: 'WEB & UI ENGINEERING',
      title: 'Frontend Engineers (Astro, React, TypeScript)',
      copy: 'Fast, accessible web platforms, design systems, and interactive portals with strict TypeScript.',
    },
    {
      num: '02',
      accent: 'sky',
      kicker: 'SYSTEMS & DATA',
      title: 'Backend & API Engineers (Node.js, Python, SQL)',
      copy: 'Custom business logic, relational databases, REST/GraphQL APIs, and third-party integrations.',
    },
    {
      num: '03',
      accent: 'peri',
      kicker: 'IOS & ANDROID',
      title: 'Mobile App Developers (React Native, Flutter)',
      copy: 'Cross-platform consumer and field-operations apps backed by resilient API sync.',
    },
    {
      num: '04',
      accent: 'mint',
      kicker: 'PRODUCT DESIGN',
      title: 'UI/UX & Product Designers',
      copy: 'Structured user journeys, wireframes, and 0-box component systems validated before code.',
    },
  ],
  onboardingSteps: [
    {
      num: '01',
      bg: '#FFC266',
      title: 'Requirement Alignment',
      copy: 'Define technical stack, role seniority, and collaboration expectations together.',
    },
    {
      num: '02',
      bg: '#86D2FB',
      title: 'Engineer Matching',
      copy: 'Review relevant engineering profiles and discuss architecture directly on a scoping call.',
    },
    {
      num: '03',
      bg: '#A9A7F5',
      title: 'Workflow Setup',
      copy: 'Provision Git, issue tracker, and staging access with a flexible onboarding schedule matched to scope.',
    },
    {
      num: '04',
      bg: '#9EE3C7',
      title: 'Sprint Kickoff',
      copy: 'Begin iterative builds with regular check-ins and transparent code commits.',
    },
  ],
  workflowCols: [
    { num: '01', accent: 'var(--c-yellow)', title: 'Direct Slack & Git Access', copy: 'Engineers communicate directly in your channels and commit straight to your repositories.' },
    { num: '02', accent: 'var(--c-sky)', title: 'Scheduled Sync Windows', copy: 'Coordinated overlap slots agreed per engagement for standups and code reviews.' },
    { num: '03', accent: 'var(--c-mint)', title: 'Predictable Code Quality', copy: 'Strict linting, type safety, and documented pull requests on every task.' },
  ],
};

export const DEDICATED_TEAM_DATA = {
  squadRoles: [
    {
      num: '01',
      accent: 'var(--c-yellow)',
      title: 'Technical Lead',
      copy: 'Owns system architecture, database boundaries, PR quality, and technical trade-offs.',
    },
    {
      num: '02',
      accent: 'var(--c-sky)',
      title: 'Full-Stack & Mobile Engineers',
      copy: 'Build frontend, backend APIs, and mobile features continuously against your prioritized backlog.',
    },
    {
      num: '03',
      accent: 'var(--c-peri)',
      title: 'UI/UX & QA Verification',
      copy: 'Keeps interfaces consistent across screens and validates edge cases before weekly releases.',
    },
  ],
  cadencePoints: [
    { num: '01', accent: 'var(--c-yellow)', title: 'Sprint Planning', copy: 'Prioritize features, bug fixes, and integrations together at the start of each cycle.' },
    { num: '02', accent: 'var(--c-sky)', title: 'Daily Progress & PRs', copy: 'Continuous commits in your repository with async updates in Slack or Teams.' },
    { num: '03', accent: 'var(--c-mint)', title: 'Weekly Staging Demos', copy: 'Test live features in staging every week and adjust priorities as user feedback arrives.' },
    { num: '04', accent: 'var(--c-peri)', title: 'Monthly Roadmap Review', copy: 'Evaluate velocity, technical debt, and upcoming capacity needs transparently.' },
  ],
  vsFixedRows: [
    {
      aspect: 'Scope Flexibility',
      dedicated: 'Evolving backlog — reprioritize features week to week as your product learns.',
      fixed: 'Locked specification agreed upfront before implementation begins.',
    },
    {
      aspect: 'Best Suited For',
      dedicated: 'SaaS platforms, multi-phase ERP/CRM systems, and ongoing product roadmaps.',
      fixed: 'Defined corporate websites, storefronts, MVPs, and bounded software builds.',
    },
    {
      aspect: 'Collaboration Style',
      dedicated: 'Embedded directly alongside your founders, PMs, or internal engineers.',
      fixed: 'Managed against milestone sign-off gates from kickoff to launch.',
    },
  ],
};

export const INTERNATIONAL_DELIVERY_DATA = {
  pillars: [
    {
      num: '01',
      accent: 'var(--c-yellow)',
      title: 'Structured Discovery First',
      copy: 'Align on business goals, edge cases, and technical constraints before committing engineering hours.',
    },
    {
      num: '02',
      accent: 'var(--c-sky)',
      title: 'Written Decisions & Specs',
      copy: 'Clear tickets, API contracts, and changelogs prevent misinterpretation across remote teams.',
    },
    {
      num: '03',
      accent: 'var(--c-mint)',
      title: 'Agreed Overlap & Async Flow',
      copy: 'Live sync windows scheduled per engagement, paired with async staging previews.',
    },
  ],
  fourGates: [
    {
      num: 'GATE 01',
      accent: 'var(--c-yellow)',
      title: 'Scope & Architecture Lock',
      copy: 'Signed feature scope, database schema, integration map, and milestone calendar.',
    },
    {
      num: 'GATE 02',
      accent: 'var(--c-sky)',
      title: 'Weekly Staging Checkpoints',
      copy: 'Continuous browser and mobile previews so stakeholders validate real progress weekly.',
    },
    {
      num: 'GATE 03',
      accent: 'var(--c-peri)',
      title: 'Cross-Device QA & Security',
      copy: 'End-to-end workflow testing across desktop and 375px mobile plus strict input validation.',
    },
    {
      num: 'GATE 04',
      accent: 'var(--c-mint)',
      title: 'Production Cutover & Handover',
      copy: 'DNS/edge deployment, live smoke verification, and clean repository + docs handover.',
    },
  ],
  collabCommitments: [
    {
      kicker: 'SYNC CADENCE',
      title: 'Planned overlap windows.',
      copy: 'We schedule recurring standup and demo slots that fit your team’s working hours cleanly rather than ad-hoc calls.',
    },
    {
      kicker: 'TRANSPARENT TRACKING',
      title: 'Single source of truth.',
      copy: 'Every milestone, staging URL, and pull request stays visible so remote stakeholders always know exact build status.',
    },
  ],
};
