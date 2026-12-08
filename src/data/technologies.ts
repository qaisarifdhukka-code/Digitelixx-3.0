export type TechCategoryId =
  | 'ai'
  | 'frontend'
  | 'backend'
  | 'mobile'
  | 'databases'
  | 'cloud'
  | 'commerce';

export type TechIconId =
  | 'astro'
  | 'react'
  | 'typescript'
  | 'nextjs'
  | 'tailwind'
  | 'vite'
  | 'nodejs'
  | 'python'
  | 'express'
  | 'graphql'
  | 'rest'
  | 'webhooks'
  | 'react-native'
  | 'flutter'
  | 'swift'
  | 'kotlin'
  | 'expo'
  | 'pwa'
  | 'postgresql'
  | 'mysql'
  | 'mongodb'
  | 'redis'
  | 'r2'
  | 'prisma'
  | 'cloudflare'
  | 'aws'
  | 'docker'
  | 'github-actions'
  | 'nginx'
  | 'vercel'
  | 'shopify'
  | 'woocommerce'
  | 'stripe'
  | 'razorpay'
  | 'erp'
  | 'whatsapp'
  | 'git'
  | 'playwright'
  | 'lighthouse'
  | 'openai'
  | 'claude'
  | 'gemini'
  | 'cuda'
  | 'nemo'
  | 'n8n';

export interface TechItem {
  id: TechIconId;
  name: string;
  bg: string;
}

export interface TechCategory {
  id: TechCategoryId;
  label: string;
  heading: string;
  href: string;
  accent: 'yellow' | 'sky' | 'peri' | 'mint' | 'pink';
  items: TechItem[];
}

export interface SelectionCriterion {
  num: string;
  title: string;
  copy: string;
  accent: string;
}

export interface QaToolItem {
  id: TechIconId;
  title: string;
  role: string;
  copy: string;
  bg: string;
}

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: 'ai',
    label: 'AI & Automation',
    heading: 'AI & Automation',
    href: '/technologies/ai-automation/',
    accent: 'peri',
    items: [
      { id: 'openai', name: 'OpenAI APIs', bg: '#E6E1FF' },
      { id: 'claude', name: 'Claude APIs', bg: '#FFE2B5' },
      { id: 'gemini', name: 'Google Gemini APIs', bg: '#D4EEFD' },
      { id: 'cuda', name: 'NVIDIA CUDA', bg: '#D8F5E9' },
      { id: 'nemo', name: 'NVIDIA NeMo', bg: '#F8DFFC' },
      { id: 'n8n', name: 'n8n Workflow Automation', bg: '#FFEBCB' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    heading: 'Frontend Engineering',
    href: '/technologies/frontend-technologies/',
    accent: 'yellow',
    items: [
      { id: 'astro', name: 'Astro', bg: '#FFE2B5' },
      { id: 'react', name: 'React', bg: '#D4EEFD' },
      { id: 'typescript', name: 'TypeScript', bg: '#D8F5E9' },
      { id: 'tailwind', name: 'Tailwind CSS', bg: '#E6E1FF' },
      { id: 'nextjs', name: 'Next.js', bg: '#F8DFFC' },
      { id: 'vite', name: 'Vite', bg: '#FFEBCB' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & APIs',
    heading: 'Backend & APIs',
    href: '/technologies/backend-technologies/',
    accent: 'sky',
    items: [
      { id: 'nodejs', name: 'Node.js', bg: '#D8F5E9' },
      { id: 'python', name: 'Python', bg: '#E6E1FF' },
      { id: 'express', name: 'Express / Fastify', bg: '#D4EEFD' },
      { id: 'graphql', name: 'GraphQL', bg: '#F8DFFC' },
      { id: 'rest', name: 'REST APIs', bg: '#FFE2B5' },
      { id: 'webhooks', name: 'Auth & Webhooks', bg: '#FFEBCB' },
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile',
    heading: 'Mobile & Cross-Platform',
    href: '/technologies/mobile-technologies/',
    accent: 'peri',
    items: [
      { id: 'react-native', name: 'React Native', bg: '#D4EEFD' },
      { id: 'flutter', name: 'Flutter', bg: '#E6E1FF' },
      { id: 'swift', name: 'Swift (iOS)', bg: '#FFE2B5' },
      { id: 'kotlin', name: 'Kotlin (Android)', bg: '#D8F5E9' },
      { id: 'expo', name: 'Expo', bg: '#F8DFFC' },
      { id: 'pwa', name: 'Progressive Web Apps', bg: '#FFEBCB' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    heading: 'Databases & Storage',
    href: '/technologies/databases/',
    accent: 'mint',
    items: [
      { id: 'postgresql', name: 'PostgreSQL', bg: '#D4EEFD' },
      { id: 'mysql', name: 'MySQL', bg: '#FFE2B5' },
      { id: 'mongodb', name: 'MongoDB', bg: '#D8F5E9' },
      { id: 'redis', name: 'Redis Cache', bg: '#F8DFFC' },
      { id: 'r2', name: 'Cloudflare R2 / S3', bg: '#E6E1FF' },
      { id: 'prisma', name: 'Prisma ORM', bg: '#FFEBCB' },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud & DevOps',
    heading: 'Cloud & Infrastructure',
    href: '/technologies/cloud-infrastructure/',
    accent: 'sky',
    items: [
      { id: 'cloudflare', name: 'Cloudflare Edge', bg: '#FFE2B5' },
      { id: 'aws', name: 'AWS Cloud', bg: '#E6E1FF' },
      { id: 'docker', name: 'Docker', bg: '#D4EEFD' },
      { id: 'github-actions', name: 'GitHub Actions', bg: '#D8F5E9' },
      { id: 'nginx', name: 'Linux & Nginx', bg: '#F8DFFC' },
      { id: 'vercel', name: 'Vercel', bg: '#FFEBCB' },
    ],
  },
  {
    id: 'commerce',
    label: 'Commerce & Integrations',
    heading: 'Ecommerce, CMS & Integrations',
    href: '/technologies/integrations/',
    accent: 'pink',
    items: [
      { id: 'shopify', name: 'Shopify', bg: '#D8F5E9' },
      { id: 'woocommerce', name: 'WooCommerce', bg: '#E6E1FF' },
      { id: 'stripe', name: 'Stripe', bg: '#D4EEFD' },
      { id: 'razorpay', name: 'Razorpay', bg: '#FFE2B5' },
      { id: 'erp', name: 'Zoho / Tally / ERP', bg: '#FFEBCB' },
      { id: 'whatsapp', name: 'WhatsApp & Email APIs', bg: '#F8DFFC' },
    ],
  },
];

export const SELECTION_CRITERIA: SelectionCriterion[] = [
  {
    num: '01',
    title: 'Speed & Core Web Vitals First',
    copy: 'We favor static-first rendering, minimal client JavaScript, and edge caching so storefronts and portals stay fast on mobile networks.',
    accent: 'var(--c-yellow)',
  },
  {
    num: '02',
    title: 'Long-Term Maintainability',
    copy: 'Every stack choice prioritizes strict typing, readable structure, and active ecosystems so your future team can step in cleanly.',
    accent: 'var(--c-sky)',
  },
  {
    num: '03',
    title: 'Calibrated to Real Scope',
    copy: 'A marketing platform shouldn’t carry enterprise microservice overhead — and a multi-branch ERP shouldn’t run on brittle plugins.',
    accent: 'var(--c-mint)',
  },
  {
    num: '04',
    title: 'Predictable Hosting & Ownership',
    copy: 'Zero proprietary lock-in. Databases, cloud pipelines, and repositories sit cleanly under your company accounts.',
    accent: 'var(--c-peri)',
  },
];

export const QA_TOOLING: QaToolItem[] = [
  {
    id: 'git',
    title: 'Git & Structured Pull Requests',
    role: 'VERSION CONTROL',
    copy: 'Clean branching, peer-reviewed merges, and traceable commit history handed over in full.',
    bg: '#FFC266',
  },
  {
    id: 'typescript',
    title: 'Strict TypeScript & Schema Checks',
    role: 'STATIC SAFETY',
    copy: 'Compile-time type checking across UI props, form payloads, and API contracts before build.',
    bg: '#86D2FB',
  },
  {
    id: 'playwright',
    title: 'Cross-Viewport Browser QA',
    role: '375PX – 1440PX',
    copy: 'End-to-end verification of navigation, forms, and interactive states across desktop and mobile.',
    bg: '#9EE3C7',
  },
  {
    id: 'lighthouse',
    title: 'CI/CD & Performance Audits',
    role: 'RELEASE GATE',
    copy: 'Automated build checks, image optimization, and Core Web Vitals checks on every staging release.',
    bg: '#A9A7F5',
  },
];
