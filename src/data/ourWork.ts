export interface WorkDirectoryItem {
  num: string;
  accent: 'yellow' | 'sky' | 'peri';
  kicker: string;
  title: string;
  copy: string;
  href: string;
}

export interface CapabilityFocus {
  num: string;
  id: string;
  kicker: string;
  title: string;
  summary: string;
  deliverables: string[];
  href: string;
  linkLabel: string;
}

export interface EngineeringStandard {
  num: string;
  title: string;
  detail: string;
}

export const OUR_WORK_DIRECTORY: WorkDirectoryItem[] = [
  {
    num: '01',
    accent: 'yellow',
    kicker: 'SHIPPED SYSTEMS',
    title: 'Portfolio',
    copy: 'A structured overview of websites, business portals, e-commerce platforms, and mobile applications engineered by DIGITELIXX.',
    href: '/our-work/portfolio/',
  },
  {
    num: '02',
    accent: 'sky',
    kicker: 'TECHNICAL BREAKDOWNS',
    title: 'Case Studies',
    copy: 'Architecture-level walkthroughs examining problem statements, technical decisions, system integrations, and delivery outcomes.',
    href: '/our-work/case-studies/',
  },
  {
    num: '03',
    accent: 'peri',
    kicker: 'DELIVERY NARRATIVES',
    title: 'Project Stories',
    copy: 'Behind-the-scenes accounts of client collaboration, iterative scoping, milestone reviews, and production launches.',
    href: '/our-work/project-stories/',
  },
];

export const DEVELOPMENT_CAPABILITIES: CapabilityFocus[] = [
  {
    num: '01',
    id: 'websites',
    kicker: 'WEB PLATFORMS',
    title: 'Websites',
    summary:
      'Fast, accessible corporate websites, custom marketing hubs, and web applications engineered for Core Web Vitals and clean editorial control.',
    deliverables: [
      'Custom Astro & React frontends',
      'Headless CMS & structured SEO architecture',
      'Responsive design systems & technical migrations',
    ],
    href: '/website-development/',
    linkLabel: 'Explore Website Development',
  },
  {
    num: '02',
    id: 'software',
    kicker: 'INTERNAL & B2B SYSTEMS',
    title: 'Custom Software',
    summary:
      'Tailored CRM, ERP, operations portals, and workflow automation systems built around your exact business rules and database schemas.',
    deliverables: [
      'Role-based dashboards & internal portals',
      'PostgreSQL data modeling & REST APIs',
      'Accounting, logistics & third-party integrations',
    ],
    href: '/software-development/',
    linkLabel: 'Explore Software Development',
  },
  {
    num: '03',
    id: 'mobile',
    kicker: 'IOS & ANDROID',
    title: 'Mobile & Applications',
    summary:
      'Cross-platform mobile apps and custom client applications built with shared TypeScript logic, offline resilience, and store release discipline.',
    deliverables: [
      'React Native apps for iOS & Android',
      'Versioned backend APIs & push routing',
      'App Store & Google Play release readiness',
    ],
    href: '/application-development/',
    linkLabel: 'Explore Application Development',
  },
  {
    num: '04',
    id: 'ecommerce',
    kicker: 'DIGITAL COMMERCE',
    title: 'Ecommerce',
    summary:
      'Custom storefronts, Shopify and WooCommerce builds, and multi-vendor commerce architectures engineered for checkout speed and inventory sync.',
    deliverables: [
      'Custom storefront UX & checkout flows',
      'Payment gateway, shipping & ERP sync',
      'Catalog search, filtering & order management',
    ],
    href: '/ecommerce-development/',
    linkLabel: 'Explore Ecommerce Development',
  },
];

export const ENGINEERING_STANDARDS: EngineeringStandard[] = [
  {
    num: '01',
    title: 'Performance & Core Web Vitals',
    detail:
      'Minimal JavaScript payloads, optimized media pipelines, and clean semantic markup measured against real mobile load times.',
  },
  {
    num: '02',
    title: 'Maintainable Architecture',
    detail:
      'Typed TypeScript contracts, modular components, and documented relational schemas so future engineers can extend systems cleanly.',
  },
  {
    num: '03',
    title: 'Quality Assurance',
    detail:
      'Weekly staging builds, cross-device responsive checks, accessibility verification, and pre-release regression testing.',
  },
  {
    num: '04',
    title: 'Source Code Ownership & Handover',
    detail:
      'Clean Git repositories, environment documentation, and deployment configurations delivered directly into your organization accounts.',
  },
];
