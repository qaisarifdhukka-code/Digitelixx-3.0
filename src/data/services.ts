export type ServiceAccent = 'yellow' | 'sky' | 'peri' | 'mint' | 'pink';

export interface ServicePractice {
  num: string;
  id: string;
  title: string;
  href: string;
  accent: ServiceAccent;
  summary: string;
  deliverables: string[];
}

export interface EngagementModel {
  num: string;
  accent: Exclude<ServiceAccent, 'pink'>;
  title: string;
  fit: string;
  detail: string;
}

export interface DeliveryStep {
  num: string;
  accent: Exclude<ServiceAccent, 'pink'>;
  title: string;
  detail: string;
}

export const SERVICE_PRACTICES: ServicePractice[] = [
  {
    num: '01',
    id: 'website-development',
    title: 'Website Development',
    href: '/website-development/',
    accent: 'yellow',
    summary: 'Sub-second corporate websites, portals, and custom web platforms.',
    deliverables: ['Custom Astro & React builds', 'Structured technical SEO', 'CMS & migration workflows'],
  },
  {
    num: '02',
    id: 'software-development',
    title: 'Software Development',
    href: '/software-development/',
    accent: 'sky',
    summary: 'Tailored CRM, ERP, dealer portals, and internal business systems.',
    deliverables: ['Role-based web applications', 'PostgreSQL data modeling', 'Legacy spreadsheet replacement'],
  },
  {
    num: '03',
    id: 'application-development',
    title: 'Application Development',
    href: '/application-development/',
    accent: 'peri',
    summary: 'Cross-platform iOS and Android apps backed by unified APIs.',
    deliverables: ['React Native mobile builds', 'Offline-ready local sync', 'Store release & QA pipelines'],
  },
  {
    num: '04',
    id: 'ecommerce-development',
    title: 'Ecommerce Development',
    href: '/ecommerce-development/',
    accent: 'mint',
    summary: 'Custom D2C storefronts, Shopify builds, and multi-vendor marketplaces.',
    deliverables: ['Conversion-focused checkouts', 'Payment & shipping webhooks', 'ERP & inventory sync'],
  },
  {
    num: '05',
    id: 'saas-development',
    title: 'SaaS Development',
    href: '/saas-development/',
    accent: 'pink',
    summary: 'Multi-tenant SaaS products engineered from MVP to scale.',
    deliverables: ['Tenant isolation & RBAC', 'Subscription & billing sync', 'Modular API foundations'],
  },
  {
    num: '06',
    id: 'api-development',
    title: 'API Development',
    href: '/api-development/',
    accent: 'sky',
    summary: 'Versioned REST APIs, webhooks, and third-party system integrations.',
    deliverables: ['Clean OpenAPI contracts', 'Payment, CRM & ERP bridges', 'Auth & rate-limit security'],
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    num: '01',
    accent: 'yellow',
    title: 'Fixed-Scope Build',
    fit: 'CLEAR REQUIREMENTS · 3–10 WEEKS',
    detail: 'Locked deliverables, weekly staging URLs, and predictable milestone billing.',
  },
  {
    num: '02',
    accent: 'sky',
    title: 'Dedicated Engineering Pod',
    fit: 'EVOLVING PRODUCTS · MONTHLY',
    detail: 'Full-stack engineers embedded with your team for continuous sprints.',
  },
  {
    num: '03',
    accent: 'mint',
    title: 'Architecture & API Retainer',
    fit: 'POST-LAUNCH · ONGOING',
    detail: 'Scheduled upgrades, third-party integrations, and performance tuning.',
  },
];

export const SERVICE_DELIVERY_STEPS: DeliveryStep[] = [
  {
    num: '01',
    accent: 'yellow',
    title: 'Scope & Architecture',
    detail: 'Define user roles, data schemas, and clear sprint milestones.',
  },
  {
    num: '02',
    accent: 'sky',
    title: 'Prototype & Flows',
    detail: 'Validate key screens and mobile layouts before engineering.',
  },
  {
    num: '03',
    accent: 'peri',
    title: 'Weekly Staging',
    detail: 'Review live preview builds every week with direct engineer access.',
  },
  {
    num: '04',
    accent: 'mint',
    title: 'QA & Handover',
    detail: 'Verify every device and transfer clean Git repos to your accounts.',
  },
];
