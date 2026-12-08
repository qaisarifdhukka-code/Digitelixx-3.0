import type { TechIconId } from './technologies';

export interface TechSubNavLink {
  label: string;
  href: string;
}

export interface TechStackCard {
  id: TechIconId;
  name: string;
  role: string;
  copy: string;
  bg: string;
}

export interface TechSupportItem {
  id: TechIconId;
  name: string;
  note: string;
  bg: string;
}

export const TECH_SIBLING_LINKS: TechSubNavLink[] = [
  { label: 'AI & Automation', href: '/technologies/ai-automation/' },
  { label: 'Frontend', href: '/technologies/frontend-technologies/' },
  { label: 'Backend', href: '/technologies/backend-technologies/' },
  { label: 'Mobile', href: '/technologies/mobile-technologies/' },
  { label: 'Databases', href: '/technologies/databases/' },
  { label: 'Cloud & Infra', href: '/technologies/cloud-infrastructure/' },
  { label: 'Integrations', href: '/technologies/integrations/' },
];

export const FRONTEND_DATA = {
  coreStack: [
    {
      id: 'astro' as TechIconId,
      name: 'Astro',
      role: 'CORE · STATIC-FIRST ARCHITECTURE',
      copy: 'Zero-JS-by-default HTML delivery for ultra-fast marketing sites, hubs, and content platforms.',
      bg: '#FFE2B5',
    },
    {
      id: 'react' as TechIconId,
      name: 'React',
      role: 'CORE · INTERACTIVE ISLANDS & PORTALS',
      copy: 'Component-driven UI for dashboards, calculators, configurators, and complex client applications.',
      bg: '#D4EEFD',
    },
    {
      id: 'typescript' as TechIconId,
      name: 'TypeScript',
      role: 'CORE · STRICT TYPE SAFETY',
      copy: 'Compile-time safety across component props, state models, and API contracts.',
      bg: '#D8F5E9',
    },
  ],
  supportingStack: [
    { id: 'tailwind' as TechIconId, name: 'Tailwind CSS', note: 'Utility tokens & responsive systems', bg: '#E6E1FF' },
    { id: 'nextjs' as TechIconId, name: 'Next.js', note: 'SSR web applications when scoped', bg: '#F8DFFC' },
    { id: 'vite' as TechIconId, name: 'Vite', note: 'Fast local dev & production bundling', bg: '#FFEBCB' },
  ],
  standards: [
    { num: '01', accent: 'var(--c-yellow)', title: 'Sub-Second Initial Paint', copy: 'Keep client JavaScript minimal so mobile visitors see content immediately.' },
    { num: '02', accent: 'var(--c-sky)', title: '375px–1440px Responsiveness', copy: 'Fluid clamp typography and hairline grids tested across mobile and desktop.' },
    { num: '03', accent: 'var(--c-mint)', title: 'Semantic & Accessible Markup', copy: 'Proper heading hierarchy, keyboard navigation, and reduced-motion support.' },
  ],
  comparisonRows: [
    {
      factor: 'Primary Use Case',
      astro: 'Company sites, SEO hubs, landing pages, and content-rich web platforms.',
      reactApp: 'Multi-role SaaS dashboards, internal ERPs, and stateful web portals.',
    },
    {
      factor: 'Client JS Payload',
      astro: 'Near-zero JS — hydrates only isolated interactive islands when needed.',
      reactApp: 'Full client state routing where every screen behaves like desktop software.',
    },
    {
      factor: 'SEO & Speed',
      astro: 'Pre-rendered static HTML served straight from edge CDN nodes.',
      reactApp: 'Paired with SSR or static shells depending on authenticated data needs.',
    },
  ],
};

export const BACKEND_DATA = {
  runtimes: [
    {
      id: 'nodejs' as TechIconId,
      name: 'Node.js',
      role: 'PRIMARY RUNTIME',
      copy: 'Unified TypeScript/JavaScript backend execution powering REST APIs, webhooks, and edge functions.',
      bg: '#D8F5E9',
    },
    {
      id: 'python' as TechIconId,
      name: 'Python',
      role: 'DATA & AUTOMATION',
      copy: 'Clean backend services for data-heavy processing, internal scripts, and structured APIs.',
      bg: '#E6E1FF',
    },
    {
      id: 'express' as TechIconId,
      name: 'Express / Fastify',
      role: 'API FRAMEWORKS',
      copy: 'Lightweight HTTP routing, middleware pipelines, and predictable JSON service layers.',
      bg: '#D4EEFD',
    },
  ],
  capabilities: [
    {
      id: 'rest' as TechIconId,
      name: 'REST APIs',
      role: 'CAPABILITY · RESOURCE ENDPOINTS',
      copy: 'Consistent, well-documented JSON endpoints connecting web portals, mobile apps, and external tools.',
      bg: '#FFE2B5',
    },
    {
      id: 'graphql' as TechIconId,
      name: 'GraphQL',
      role: 'CAPABILITY · TYPED QUERIES',
      copy: 'Flexible schema queries when complex nested client views require single-request fetching.',
      bg: '#F8DFFC',
    },
    {
      id: 'webhooks' as TechIconId,
      name: 'Authentication & Webhooks',
      role: 'CAPABILITY · SECURITY & EVENTS',
      copy: 'Role-based access control, token verification, and signature-checked event listeners.',
      bg: '#FFEBCB',
    },
  ],
  securityPoints: [
    { num: '01', accent: 'var(--c-yellow)', title: 'Strict Input Validation', copy: 'Every payload is sanitized and schema-checked at API boundaries before touching data layers.' },
    { num: '02', accent: 'var(--c-sky)', title: 'Role-Based Permissions', copy: 'Granular access scopes separate admins, branch staff, vendors, and customers cleanly.' },
    { num: '03', accent: 'var(--c-mint)', title: 'Clean Error & Retry Handling', copy: 'Predictable HTTP status codes and idempotent webhook processing prevent silent data loss.' },
  ],
  architectureSplit: [
    {
      kicker: 'MODULAR MONOLITH (DEFAULT)',
      title: 'Fast to ship, simple to maintain.',
      copy: 'Most business platforms perform best as a cleanly structured single API codebase with clear domain modules — avoiding unnecessary network hops.',
    },
    {
      kicker: 'SEPARATE WORKER / EDGE FUNCTIONS',
      title: 'Isolated for heavy or async jobs.',
      copy: 'When webhooks, scheduled syncs, or PDF/email pipelines need independent scaling, we isolate them into lightweight worker endpoints.',
    },
  ],
};

export const MOBILE_DATA = {
  coreStack: [
    {
      id: 'react-native' as TechIconId,
      name: 'React Native',
      role: 'CORE · CROSS-PLATFORM',
      copy: 'Shared TypeScript/React codebase shipping responsive iOS and Android apps from one engineering team.',
      bg: '#D4EEFD',
    },
    {
      id: 'expo' as TechIconId,
      name: 'Expo',
      role: 'CORE · BUILD & OTA PIPELINE',
      copy: 'Streamlined device APIs, over-the-air updates, and predictable App Store / Play Store builds.',
      bg: '#F8DFFC',
    },
    {
      id: 'pwa' as TechIconId,
      name: 'Progressive Web Apps',
      role: 'CORE · INSTALLABLE WEB',
      copy: 'Offline-capable browser applications when store distribution isn’t required.',
      bg: '#FFEBCB',
    },
  ],
  projectSpecific: [
    { id: 'flutter' as TechIconId, name: 'Flutter', note: 'When Dart / custom canvas UI is scoped', bg: '#E6E1FF' },
    { id: 'swift' as TechIconId, name: 'Swift (iOS)', note: 'Native iOS modules & device bridges', bg: '#FFE2B5' },
    { id: 'kotlin' as TechIconId, name: 'Kotlin (Android)', note: 'Native Android modules & hardware APIs', bg: '#D8F5E9' },
  ],
  comparisonRows: [
    {
      factor: 'Best Use Case',
      crossPlatform: 'Customer apps, booking companions, and field-team portals targeting both iOS & Android.',
      native: 'Hardware-intensive apps requiring specialized OS-level APIs or custom native SDKs.',
    },
    {
      factor: 'Release Velocity',
      crossPlatform: 'Single shared codebase keeps iOS and Android features shipping together.',
      native: 'Separate platform codebases require coordinated dual releases.',
    },
    {
      factor: 'Maintenance Scope',
      crossPlatform: 'One unified team maintains UI, state, and API integration logic.',
      native: 'Requires dedicated platform-specific maintenance per operating system.',
    },
  ],
  releasePoints: [
    { num: '01', accent: 'var(--c-yellow)', title: 'Offline-Safe Field Sync', copy: 'Local state caching and retry queues for field teams operating on unstable mobile networks.' },
    { num: '02', accent: 'var(--c-sky)', title: 'Unified Backend APIs', copy: 'Mobile apps share the same authenticated REST APIs powering your web admin portal.' },
    { num: '03', accent: 'var(--c-peri)', title: 'Store Submission Hygiene', copy: 'Clean build signing, privacy declarations, and store-ready asset preparation.' },
  ],
};

export const DATABASES_DATA = {
  coreStack: [
    {
      id: 'postgresql' as TechIconId,
      name: 'PostgreSQL',
      role: 'CORE · RELATIONAL DATABASE',
      copy: 'Primary transactional store for structured business entities, financial records, and complex queries.',
      bg: '#D4EEFD',
    },
    {
      id: 'prisma' as TechIconId,
      name: 'Prisma ORM',
      role: 'CORE · TYPED SCHEMA & MIGRATIONS',
      copy: 'Type-safe database queries and version-controlled schema migrations paired with TypeScript.',
      bg: '#FFEBCB',
    },
    {
      id: 'r2' as TechIconId,
      name: 'Cloudflare R2',
      role: 'CORE · OBJECT STORAGE',
      copy: 'Zero-egress object storage for invoices, product media, and user uploads.',
      bg: '#E6E1FF',
    },
  ],
  additionalStack: [
    { id: 'mysql' as TechIconId, name: 'MySQL', note: 'Existing PHP/WordPress & legacy compatibility', bg: '#FFE2B5' },
    { id: 'mongodb' as TechIconId, name: 'MongoDB', note: 'Document stores for flexible catalog schemas', bg: '#D8F5E9' },
    { id: 'redis' as TechIconId, name: 'Redis', note: 'Session caching, rate limits & job queues', bg: '#F8DFFC' },
  ],
  selectionGuide: [
    {
      num: '01',
      accent: 'var(--c-sky)',
      title: 'Relational (PostgreSQL / MySQL)',
      copy: 'Best for ERPs, CRMs, orders, invoices, and multi-role permissions where data integrity is non-negotiable.',
    },
    {
      num: '02',
      accent: 'var(--c-mint)',
      title: 'Document & Object (MongoDB / R2)',
      copy: 'Ideal for semi-structured payloads alongside dedicated R2 buckets for documents, PDFs, and media.',
    },
    {
      num: '03',
      accent: 'var(--c-pink)',
      title: 'In-Memory Cache (Redis)',
      copy: 'Added when high-traffic endpoints, session tokens, or background queues need sub-millisecond reads.',
    },
  ],
  hygienePoints: [
    { num: '01', accent: 'var(--c-yellow)', title: 'Versioned Migrations', copy: 'Every schema change is tracked in Git so staging and production stay synchronized.' },
    { num: '02', accent: 'var(--c-sky)', title: 'Indexed Query Discipline', copy: 'Proper foreign keys and indexes prevent slowdowns as tables grow.' },
    { num: '03', accent: 'var(--c-mint)', title: 'Automated Backups', copy: 'Scheduled point-in-time snapshots stored cleanly under your infrastructure account.' },
  ],
};

export const CLOUD_DATA = {
  coreStack: [
    {
      id: 'cloudflare' as TechIconId,
      name: 'Cloudflare Pages & Workers',
      role: 'CORE · EDGE HOSTING & FUNCTIONS',
      copy: 'Global edge CDN, static Astro hosting, and serverless API endpoints with low latency.',
      bg: '#FFE2B5',
    },
    {
      id: 'github-actions' as TechIconId,
      name: 'GitHub Actions',
      role: 'CORE · AUTOMATED CI/CD',
      copy: 'Automated typechecks, production builds, and staging deployments on every push.',
      bg: '#D8F5E9',
    },
    {
      id: 'docker' as TechIconId,
      name: 'Docker',
      role: 'CORE · PORTABLE CONTAINERS',
      copy: 'Consistent container packaging when custom backend services deploy to client-owned VPS or cloud servers.',
      bg: '#D4EEFD',
    },
  ],
  additionalHosting: [
    { id: 'r2' as TechIconId, name: 'Edge Object & DNS', note: 'Cloudflare DNS, SSL & R2 storage', bg: '#E6E1FF' },
    { id: 'git' as TechIconId, name: 'Client-Owned Cloud', note: 'Clean handover to your cloud accounts', bg: '#FFEBCB' },
  ],
  pipelineSteps: [
    { num: '01', bg: '#FFC266', title: 'Commit & Typecheck', copy: 'Strict TypeScript and lint checks run automatically before code merges.' },
    { num: '02', bg: '#86D2FB', title: 'Staging Preview', copy: 'Every pull request builds a live preview URL for stakeholder verification.' },
    { num: '03', bg: '#A9A7F5', title: 'Production Cutover', copy: 'Atomic edge or container deployment with zero-downtime DNS & SSL.' },
    { num: '04', bg: '#9EE3C7', title: 'Monitoring & Rollback', copy: 'Instant version rollback and uptime checks keep releases safe.' },
  ],
  ownershipPoints: [
    { num: '01', accent: 'var(--c-yellow)', title: 'Zero Hosting Lock-In', copy: 'Deployments run under your Cloudflare or cloud billing accounts — never held hostage.' },
    { num: '02', accent: 'var(--c-sky)', title: 'Edge Caching & Speed', copy: 'Static assets and pages cache globally for fast delivery across India and abroad.' },
    { num: '03', accent: 'var(--c-mint)', title: 'Environment Isolation', copy: 'Staging and production secrets stay separated cleanly.' },
  ],
};

export const INTEGRATIONS_DATA = {
  coreIntegrations: [
    {
      id: 'razorpay' as TechIconId,
      name: 'Razorpay',
      role: 'PAYMENTS · INDIA',
      copy: 'UPI, cards, subscriptions, and signature-verified payment webhooks for Indian businesses.',
      bg: '#FFE2B5',
    },
    {
      id: 'stripe' as TechIconId,
      name: 'Stripe',
      role: 'PAYMENTS · GLOBAL',
      copy: 'International multi-currency checkout, recurring SaaS billing, and customer portals.',
      bg: '#D4EEFD',
    },
    {
      id: 'erp' as TechIconId,
      name: 'Zoho / Tally / ERP APIs',
      role: 'OPERATIONS · SYNC',
      copy: 'Automated invoice, lead, and inventory synchronization with existing accounting and CRM tools.',
      bg: '#FFEBCB',
    },
  ],
  platformIntegrations: [
    { id: 'shopify' as TechIconId, name: 'Shopify', note: 'Custom storefronts, webhooks & app sync', bg: '#D8F5E9' },
    { id: 'woocommerce' as TechIconId, name: 'WooCommerce', note: 'WordPress commerce & checkout APIs', bg: '#E6E1FF' },
    { id: 'whatsapp' as TechIconId, name: 'WhatsApp & Email APIs', note: 'Order alerts, OTPs & Resend/Web3Forms', bg: '#F8DFFC' },
  ],
  workflows: [
    { num: '01', accent: 'var(--c-yellow)', title: 'Checkout & Payment Sync', copy: 'Real-time payment confirmation webhooks updating order status and invoices automatically.' },
    { num: '02', accent: 'var(--c-sky)', title: 'CRM & ERP Data Pipelines', copy: 'Eliminate manual CSV exports by syncing leads, stock counts, and billing records directly.' },
    { num: '03', accent: 'var(--c-mint)', title: 'Transactional Alerts', copy: 'Automated WhatsApp and email notifications triggered on bookings, approvals, or shipments.' },
    { num: '04', accent: 'var(--c-peri)', title: 'Shipping & Logistics APIs', copy: 'Waybill generation and live tracking updates wired straight into customer portals.' },
  ],
  reliabilityPoints: [
    { num: '01', accent: 'var(--c-yellow)', title: 'Webhook Signature Verification', copy: 'Every incoming payment or partner event is cryptographically verified before processing.' },
    { num: '02', accent: 'var(--c-sky)', title: 'Idempotent Retries', copy: 'Duplicate webhook deliveries never create double invoices or duplicate orders.' },
    { num: '03', accent: 'var(--c-mint)', title: 'Graceful Fallbacks', copy: 'Clear error logging and fallback paths ensure temporary third-party outages never break UI flows.' },
  ],
};

export const AI_AUTOMATION_DATA = {
  modelApis: [
    {
      id: 'openai' as TechIconId,
      name: 'OpenAI APIs',
      role: 'AI MODEL APIS',
      copy: 'Configured through business and API-level services whose terms exclude customer data from model training.',
      bg: '#E6E1FF',
    },
    {
      id: 'claude' as TechIconId,
      name: 'Claude APIs',
      role: 'AI MODEL APIS',
      copy: 'Applied to structured reasoning, document processing, and workflow assistance with clear business outcomes.',
      bg: '#FFE2B5',
    },
    {
      id: 'gemini' as TechIconId,
      name: 'Google Gemini APIs',
      role: 'AI MODEL APIS',
      copy: 'Integrated where multimodal understanding, speed, and flexible provider architecture fit your workflow.',
      bg: '#D4EEFD',
    },
  ],
  frameworksAndAutomation: [
    { id: 'cuda' as TechIconId, name: 'NVIDIA CUDA', note: 'AI Frameworks and Compute', bg: '#D8F5E9' },
    { id: 'nemo' as TechIconId, name: 'NVIDIA NeMo', note: 'AI Frameworks and Compute', bg: '#F8DFFC' },
    { id: 'n8n' as TechIconId, name: 'n8n Workflow Automation', note: 'Workflow Automation', bg: '#FFEBCB' },
  ],
  principles: [
    {
      num: '01',
      accent: 'var(--c-yellow)',
      title: 'PRACTICAL · AI Where It Adds Value',
      copy: 'We apply AI to specific workflows with clear outcomes, not as a gimmick.',
    },
    {
      num: '02',
      accent: 'var(--c-sky)',
      title: 'FLEXIBLE · Built with Provider Flexibility',
      copy: "Where practical, we design solutions so AI providers can be changed as needs and technology evolve, subject to each provider's terms.",
    },
    {
      num: '03',
      accent: 'var(--c-mint)',
      title: 'RESPONSIBLE · Privacy and Security First',
      copy: 'We do not use client data to train third-party AI models, and we configure integrations to use business or API-level services whose terms exclude customer data from training. Data handling is agreed with each client in project agreements.',
    },
  ],
  whatWeBuild: [
    'AI assistants and chatbots for customer support, sales, and internal help desks',
    'Document processing to extract, classify, and summarize information from business documents',
    'Workflow automation that connects your CRM, ERP, email, WhatsApp, and other tools',
    'Predictive analytics and dashboards that turn your data into decisions',
    'Recommendation and personalization features for e-commerce and consumer platforms',
  ],
  verificationSteps: [
    {
      step: '01 · Start with the Problem',
      detail: 'We define the business outcome first, then choose the simplest AI approach that achieves it.',
    },
    {
      step: '02 · Right-Sized Models',
      detail: 'We match the model and platform to your accuracy, speed, cost, and privacy needs rather than defaulting to the biggest option.',
    },
    {
      step: '03 · Human Oversight Where It Matters',
      detail: 'For high-stakes decisions, we design review steps so people stay in control.',
    },
    {
      step: '04 · Tested Before Launch',
      detail: 'We test AI features against real scenarios and review results with you before release.',
    },
  ],
};
