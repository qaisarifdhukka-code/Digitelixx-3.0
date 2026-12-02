export interface NavLink {
  label: string;
  href: string;
}

export type MegaAccent = 'yellow' | 'sky' | 'peri' | 'mint' | 'pink';

export type NavSectionId = 'services' | 'solutions' | 'industries' | 'work' | 'company';
export type NavDropdownId = 'services' | 'solutions' | 'industries' | 'work' | 'company';

export interface MegaPanelSpotlight {
  headline: string;
  linkLabel: string;
  href: string;
  tag: string;
  metric: string;
  caption: string;
}

export interface MegaPanelHighlight {
  title: string;
  badge: string;
  subtitle: string;
  href: string;
}

export interface MegaMenuCapability {
  title: string;
  description: string;
  href: string;
  meta?: string;
  badge?: string;
}

export interface NavDropdownGroup {
  eyebrow: string;
  accent: MegaAccent;
  items: MegaMenuCapability[];
}

export interface NavDropdownSection {
  id: Exclude<NavDropdownId, 'services'>;
  label: string;
  href: string;
  eyebrow: string;
  accent: MegaAccent;
  introHeadline: string;
  introBody: string;
  introCtaLabel: string;
  items: MegaMenuCapability[];
  groups?: NavDropdownGroup[];
  secondaryLinks?: NavLink[];
  highlight: MegaPanelHighlight;
  spotlight: MegaPanelSpotlight;
}

export interface ServiceDropdownLink {
  title: string;
  shortLabel: string;
  description: string;
  href: string;
  serviceIndex: number;
}

export interface MegaMenuTab {
  id: string;
  label: string;
  eyebrow: string;
  accent: MegaAccent;
  hubHref: string;
  capabilities: MegaMenuCapability[];
  highlight: {
    title: string;
    badge: string;
    subtitle: string;
    href: string;
  };
  spotlight: {
    headline: string;
    linkLabel: string;
    href: string;
    tag: string;
    metric: string;
    caption: string;
  };
}

export const SITE = {
  name: 'Digitelixx',
  tagline: 'Crafting Stories that Click',
  title: 'Digitelixx | Website, Software & Application Development in Mumbai',
  description:
    'Digitelixx is a Mumbai technology development company building websites, custom business software, mobile applications, ecommerce platforms, SaaS, and APIs.',
  url: import.meta.env.PUBLIC_SITE_URL || 'https://digitelixx.com',
  email: 'hello@digitelixx.com',
  bookingEndpoint: import.meta.env.PUBLIC_BOOKING_ENDPOINT || '/api/book-call',
  web3formsKey: import.meta.env.PUBLIC_WEB3FORMS_KEY || '',
  whatsappNumber: import.meta.env.PUBLIC_WHATSAPP_NUMBER || '',
  location: {
    city: 'Mumbai',
    locality: 'Malad West, Mumbai',
    region: 'Maharashtra',
    country: 'India',
    countryCode: 'IN',
  },
  heroMetaSubtitle: 'Website, software & app engineering',
  footerSummary: 'Full-service technology development company — India & global delivery.',
} as const;

export const PRIMARY_NAV_BEFORE_SERVICES: NavLink[] = [
  { label: 'Home', href: '/' },
];

export const PRIMARY_NAV_AFTER_SERVICES: NavLink[] = [
  { label: 'Solutions', href: '/solutions/' },
  { label: 'Industries', href: '/industries/' },
  { label: 'Our Work', href: '/our-work/' },
  { label: 'Company', href: '/company/' },
];

export const PRIMARY_NAV: NavLink[] = [
  ...PRIMARY_NAV_BEFORE_SERVICES,
  ...PRIMARY_NAV_AFTER_SERVICES,
];

export const SERVICE_MENU_LINKS: ServiceDropdownLink[] = [
  {
    title: 'Website Development',
    shortLabel: 'Websites',
    description: 'Custom, corporate, and business websites & web apps',
    href: '/website-development/',
    serviceIndex: 0,
  },
  {
    title: 'Software Development',
    shortLabel: 'Software',
    description: 'Custom, enterprise, CRM/ERP & software integration',
    href: '/software-development/',
    serviceIndex: 1,
  },
  {
    title: 'Application Development',
    shortLabel: 'Applications',
    description: 'Android, iOS, cross-platform & custom apps',
    href: '/application-development/',
    serviceIndex: 2,
  },
  {
    title: 'Ecommerce Development',
    shortLabel: 'Ecommerce',
    description: 'Custom storefronts, Shopify, WooCommerce & marketplaces',
    href: '/ecommerce-development/',
    serviceIndex: 0,
  },
  {
    title: 'SaaS Development',
    shortLabel: 'SaaS',
    description: 'SaaS product & multi-tenant application engineering',
    href: '/saas-development/',
    serviceIndex: 1,
  },
  {
    title: 'API Development',
    shortLabel: 'APIs',
    description: 'REST APIs, system connectors & third-party integrations',
    href: '/api-development/',
    serviceIndex: 4,
  },
];

export const SERVICES_MEGA_TABS: MegaMenuTab[] = [
  {
    id: 'websites',
    label: 'Websites',
    eyebrow: 'WEBSITE DEVELOPMENT',
    accent: 'yellow',
    hubHref: '/website-development/',
    capabilities: [
      {
        title: 'Custom Website Development',
        description: 'Bespoke responsive brand sites built around your business.',
        href: '/website-development/custom-website-development/',
      },
      {
        title: 'Corporate Website Development',
        description: 'Structured multi-page enterprise and corporate web presence.',
        href: '/website-development/corporate-website-development/',
      },
      {
        title: 'Web Application Development',
        description: 'Interactive web portals, client tools, and browser software.',
        href: '/website-development/web-application-development/',
      },
      {
        title: 'Website Redesign & Cost',
        description: 'Modern upgrades and transparent website cost scopes.',
        href: '/website-development/website-redesign/',
      },
    ],
    highlight: {
      title: 'Explore Website Development',
      badge: 'PHASE 1 HUB',
      subtitle: 'View business sites, web applications, redesigns, and cost guides.',
      href: '/website-development/',
    },
    spotlight: {
      headline: 'Speed & craft built for Indian & global teams.',
      linkLabel: 'View all services',
      href: '/services/',
      tag: 'WEB PLATFORMS',
      metric: '6 Core Pages',
      caption: 'Custom websites, business sites, redesigns, and cost frameworks.',
    },
  },
  {
    id: 'software',
    label: 'Software',
    eyebrow: 'SOFTWARE DEVELOPMENT',
    accent: 'sky',
    hubHref: '/software-development/',
    capabilities: [
      {
        title: 'Custom Software Development',
        description: 'Tailored internal systems replacing fragmented spreadsheets.',
        href: '/software-development/custom-software-development/',
      },
      {
        title: 'CRM & ERP Development',
        description: 'Workflow automation, sales pipelines, and operations modules.',
        href: '/software-development/crm-development/',
      },
      {
        title: 'Enterprise Software',
        description: 'Multi-role business software built for high reliability.',
        href: '/software-development/enterprise-software-development/',
      },
      {
        title: 'Software Integration',
        description: 'Connect existing company tools into a unified platform.',
        href: '/software-development/software-integration/',
      },
    ],
    highlight: {
      title: 'Explore Software Development',
      badge: 'PHASE 1 HUB',
      subtitle: 'Custom business software, ERP/CRM systems, and development cost.',
      href: '/software-development/',
    },
    spotlight: {
      headline: 'Built around real business operations.',
      linkLabel: 'See ERP & CRM solutions',
      href: '/solutions/',
      tag: 'CUSTOM SYSTEMS',
      metric: 'End-to-end',
      caption: 'Custom software, integration workflows, and scalable databases.',
    },
  },
  {
    id: 'applications',
    label: 'Applications',
    eyebrow: 'APPLICATION DEVELOPMENT',
    accent: 'peri',
    hubHref: '/application-development/',
    capabilities: [
      {
        title: 'Mobile App Development',
        description: 'End-to-end consumer and enterprise mobile products.',
        href: '/application-development/mobile-app-development/',
      },
      {
        title: 'Android & iOS Development',
        description: 'Native-grade mobile experiences built for daily usage.',
        href: '/application-development/android-app-development/',
      },
      {
        title: 'Cross-Platform Apps',
        description: 'Shared mobile codebases balancing speed and store reach.',
        href: '/application-development/cross-platform-app-development/',
      },
      {
        title: 'Custom App Development',
        description: 'Bespoke field, booking, and companion business apps.',
        href: '/application-development/custom-application-development/',
      },
    ],
    highlight: {
      title: 'Explore Application Development',
      badge: 'PHASE 1 HUB',
      subtitle: 'Android, iOS, cross-platform builds, and app cost scopes.',
      href: '/application-development/',
    },
    spotlight: {
      headline: 'Reliable Android, iOS & custom apps.',
      linkLabel: 'Global development delivery',
      href: '/global-development/',
      tag: 'MOBILE ENGINEERING',
      metric: 'iOS + Android',
      caption: 'Engineered from India for domestic and international releases.',
    },
  },
  {
    id: 'ecommerce',
    label: 'Ecommerce',
    eyebrow: 'ECOMMERCE DEVELOPMENT',
    accent: 'mint',
    hubHref: '/ecommerce-development/',
    capabilities: [
      {
        title: 'Custom Ecommerce',
        description: 'Tailored storefronts, pricing logic, and checkout flows.',
        href: '/ecommerce-development/custom-ecommerce-development/',
      },
      {
        title: 'Shopify Development',
        description: 'Custom themes, apps, and store optimization on Shopify.',
        href: '/ecommerce-development/shopify-development/',
      },
      {
        title: 'WooCommerce Development',
        description: 'Flexible WordPress commerce extensions and integrations.',
        href: '/ecommerce-development/woocommerce-development/',
      },
      {
        title: 'Marketplace Development',
        description: 'Multi-vendor catalogs, payouts, and vendor dashboards.',
        href: '/ecommerce-development/marketplace-development/',
      },
    ],
    highlight: {
      title: 'Explore Ecommerce Development',
      badge: 'PHASE 1 HUB',
      subtitle: 'Custom commerce platforms, Shopify, WooCommerce & marketplaces.',
      href: '/ecommerce-development/',
    },
    spotlight: {
      headline: 'Storefronts built to convert cleanly.',
      linkLabel: 'View ecommerce solutions',
      href: '/solutions/ecommerce-platforms/',
      tag: 'COMMERCE',
      metric: 'Store & Market',
      caption: 'Single-brand storefronts through to multi-vendor marketplaces.',
    },
  },
  {
    id: 'saas',
    label: 'SaaS',
    eyebrow: 'SAAS DEVELOPMENT',
    accent: 'yellow',
    hubHref: '/saas-development/',
    capabilities: [
      {
        title: 'SaaS Product Development',
        description: 'Take subscription software ideas from MVP to production.',
        href: '/saas-development/saas-product-development/',
      },
      {
        title: 'SaaS Application Development',
        description: 'Multi-tenant architecture, billing, roles, and analytics.',
        href: '/saas-development/saas-application-development/',
      },
      {
        title: 'Dedicated Development Teams',
        description: 'Scale your SaaS roadmap with Mumbai-based engineers.',
        href: '/global-development/dedicated-development-team/',
      },
      {
        title: 'Technology Capabilities',
        description: 'Frontend, backend, mobile, database, and cloud stacks.',
        href: '/technologies/',
      },
    ],
    highlight: {
      title: 'Explore SaaS Development',
      badge: 'PHASE 1 HUB',
      subtitle: 'Multi-tenant SaaS products, user portals, and subscription builds.',
      href: '/saas-development/',
    },
    spotlight: {
      headline: 'Architecture ready for SaaS growth.',
      linkLabel: 'Explore our process',
      href: '/company/our-process/',
      tag: 'SAAS PLATFORMS',
      metric: 'Multi-tenant',
      caption: 'Structured product engineering with clean ownership and releases.',
    },
  },
  {
    id: 'api',
    label: 'APIs',
    eyebrow: 'API DEVELOPMENT & INTEGRATIONS',
    accent: 'sky',
    hubHref: '/api-development/',
    capabilities: [
      {
        title: 'REST API Development',
        description: 'Documented, secure endpoints powering web and mobile clients.',
        href: '/api-development/rest-api-development/',
      },
      {
        title: 'API Integration',
        description: 'Reliable data sync across accounting, CRM, and ERP tools.',
        href: '/api-development/api-integration/',
      },
      {
        title: 'Third-Party Integrations',
        description: 'Payments, logistics, messaging, and external partner APIs.',
        href: '/api-development/third-party-api-integration/',
      },
      {
        title: 'Global & Offshore Delivery',
        description: 'Remote engineering collaboration for international partners.',
        href: '/global-development/',
      },
    ],
    highlight: {
      title: 'Explore API Development',
      badge: 'PHASE 1 HUB',
      subtitle: 'REST API design, system integrations, and external webhooks.',
      href: '/api-development/',
    },
    spotlight: {
      headline: 'Clean APIs tying systems together.',
      linkLabel: 'See integrations stack',
      href: '/technologies/integrations/',
      tag: 'INTEGRATIONS',
      metric: 'REST & Webhooks',
      caption: 'Dependable system connectivity for software, apps, and commerce.',
    },
  },
];

export const NAV_DROPDOWN_SECTIONS: NavDropdownSection[] = [
  {
    id: 'solutions',
    label: 'Solutions',
    href: '/solutions/',
    eyebrow: 'BUSINESS PLATFORMS & SYSTEMS',
    accent: 'sky',
    introHeadline: 'Platforms built around how teams work.',
    introBody: 'Replace brittle spreadsheets or scale commerce from a clean engineering foundation.',
    introCtaLabel: 'Explore all solutions',
    items: [
      {
        title: 'Ecommerce Platforms',
        meta: 'STOREFRONTS · CHECKOUT',
        description: 'Custom storefronts, structured catalogs, and conversion-focused checkout.',
        href: '/solutions/ecommerce-platforms/',
      },
      {
        title: 'Multi-Vendor Marketplaces',
        meta: 'MARKETPLACE · PAYOUTS',
        description: 'Vendor dashboards, commission logic, split payouts, and moderation.',
        href: '/solutions/multi-vendor-marketplace-solutions/',
      },
      {
        title: 'CRM & ERP Solutions',
        meta: 'PIPELINES · OPERATIONS',
        description: 'Unified lead tracking, inventory control, purchasing, and billing systems.',
        href: '/solutions/crm-solutions/',
      },
      {
        title: 'Business Management & Portals',
        meta: 'INTERNAL TOOLS · PORTALS',
        description: 'Tailored internal dashboards and self-service client portals.',
        href: '/solutions/business-management-systems/',
      },
    ],
    highlight: {
      title: 'Explore All Solutions',
      badge: 'SOLUTIONS HUB',
      subtitle: 'Ecommerce, marketplaces, CRM, ERP, internal tools & portals.',
      href: '/solutions/',
    },
    spotlight: {
      headline: 'Systems shaped around how your team actually operates.',
      linkLabel: 'Explore technology capabilities',
      href: '/technologies/',
      tag: 'BUSINESS ARCHITECTURE',
      metric: '7 Solution Suites',
      caption: 'Ecommerce, marketplaces, CRM, ERP, internal tools & portals.',
    },
  },
  {
    id: 'industries',
    label: 'Industries',
    href: '/industries/',
    eyebrow: 'SECTOR ENGINEERING',
    accent: 'mint',
    introHeadline: 'Industries we know by heart.',
    introBody: 'Deep domain understanding to guide architecture, workflows, and growth decisions.',
    introCtaLabel: 'Explore all 6 industries',
    items: [
      {
        title: 'Retail & Ecommerce',
        badge: 'CORE',
        description: 'Omnichannel D2C storefronts, stock sync, and custom order pipelines.',
        href: '/industries/retail-ecommerce/',
      },
      {
        title: 'Real Estate',
        description: 'Property portals, project showcases, and structured broker workflows.',
        href: '/industries/real-estate/',
      },
      {
        title: 'Logistics',
        badge: 'CORE',
        description: 'Fleet dashboards, shipment tracking, and operational dispatch software.',
        href: '/industries/logistics/',
      },
    ],
    highlight: {
      title: 'Explore All Industries',
      badge: '6 SECTORS',
      subtitle: 'Healthcare, education, manufacturing, real estate, retail & logistics.',
      href: '/industries/',
    },
    spotlight: {
      headline: 'Domain-aware engineering across core sectors.',
      linkLabel: 'See all 6 verticals',
      href: '/industries/',
      tag: 'VERTICAL DELIVERY',
      metric: 'Real-World Builds',
      caption: 'Tailored around compliance, daily operations, and customer workflows.',
    },
  },
  {
    id: 'work',
    label: 'Our Work',
    href: '/our-work/',
    eyebrow: 'SHIPPED SYSTEMS & CASE STUDIES',
    accent: 'yellow',
    introHeadline: 'Proof through shipped products.',
    introBody: 'Explore production websites, business systems, technical case studies, and build stories.',
    introCtaLabel: 'Explore Our Work',
    items: [
      {
        title: 'Portfolio',
        meta: 'SHIPPED GALLERY',
        description: 'Complete showcase of websites, business systems, and mobile apps shipped by Digitelixx.',
        href: '/our-work/portfolio/',
      },
      {
        title: 'Case Studies',
        meta: 'ARCHITECTURE & OUTCOMES',
        description: 'Detailed technical breakdowns of system design, delivery, and measurable results.',
        href: '/our-work/case-studies/',
      },
      {
        title: 'Project Stories',
        meta: 'DELIVERY STORIES',
        description: 'Client collaboration stories documenting requirements, iterations, and launches.',
        href: '/our-work/project-stories/',
      },
    ],
    highlight: {
      title: 'Explore Our Work Hub',
      badge: 'ALL WORK',
      subtitle: 'Browse our portfolio gallery, architectural case studies, and delivery stories.',
      href: '/our-work/',
    },
    spotlight: {
      headline: 'Proof through shipped products, not slide decks.',
      linkLabel: 'Start scoping your project',
      href: '/company/contact-us/',
      tag: 'CLIENT OUTCOMES',
      metric: 'India & Global',
      caption: 'Production websites, custom software, apps & commerce systems.',
    },
  },
  {
    id: 'company',
    label: 'Company',
    href: '/company/',
    eyebrow: 'DIGITELIXX STUDIO · MUMBAI & GLOBAL',
    accent: 'peri',
    introHeadline: 'Built for long-term product partnerships.',
    introBody: 'Mumbai-based senior engineers, direct communication, and 100% source code ownership.',
    introCtaLabel: 'About Digitelixx',
    items: [
      {
        title: 'About Us',
        description: 'Our philosophy, studio culture, and Mumbai roots.',
        href: '/company/about-us/',
      },
      {
        title: 'Our Approach',
        description: 'Architecture-first execution with zero vendor lock-in.',
        href: '/company/our-approach/',
      },
      {
        title: 'Our Process',
        description: 'Discovery, wireframes, weekly sprint delivery & QA.',
        href: '/company/our-process/',
      },
      {
        title: 'Contact Us',
        badge: 'BOOK A CALL',
        description: 'Schedule a 30-min discovery call or send your brief.',
        href: '/company/contact-us/',
      },
      {
        title: 'Global Development',
        description: 'Dedicated India engineering & international project delivery.',
        href: '/global-development/',
      },
      {
        title: 'Technologies',
        description: 'Frontend, backend, mobile, cloud & integration stack.',
        href: '/technologies/',
      },
      {
        title: 'Resources & FAQs',
        description: 'Cost guides, technical comparisons & engineering insights.',
        href: '/resources/',
      },
    ],
    groups: [
      {
        eyebrow: 'COMPANY',
        accent: 'peri',
        items: [
          {
            title: 'About Us',
            description: 'Our engineering studio culture in Mumbai.',
            href: '/company/about-us/',
          },
          {
            title: 'Contact Us',
            badge: 'BOOK A CALL',
            description: 'Book a 30-min discovery call or send a brief.',
            href: '/company/contact-us/',
          },
          {
            title: 'Our Approach',
            description: 'Clean architecture and direct engineer access.',
            href: '/company/our-approach/',
          },
          {
            title: 'Our Process',
            description: 'Discovery, wireframes, weekly sprints & QA.',
            href: '/company/our-process/',
          },
        ],
      },
      {
        eyebrow: 'GLOBAL & RESOURCES',
        accent: 'yellow',
        items: [
          {
            title: 'Global Development',
            description: 'Offshore teams & international project delivery.',
            href: '/global-development/',
          },
          {
            title: 'Technologies',
            description: 'Web, software, mobile, cloud & API capabilities.',
            href: '/technologies/',
          },
          {
            title: 'Resources & Guides',
            description: 'Cost frameworks & software engineering insights.',
            href: '/resources/',
          },
          {
            title: 'FAQs',
            description: 'Answers on timelines, pricing & code ownership.',
            href: '/resources/faqs/',
          },
        ],
      },
    ],
    highlight: {
      title: 'Explore Company Hub',
      badge: 'ABOUT STUDIO',
      subtitle: 'Meet Digitelixx — engineering precision from Malad West, Mumbai.',
      href: '/company/',
    },
    spotlight: {
      headline: 'Built in Mumbai for ambitious domestic & global teams.',
      linkLabel: 'Explore offshore delivery',
      href: '/global-development/',
      tag: 'ENGINEERING STUDIO',
      metric: '100% Ownership',
      caption: 'Clean source code, transparent milestones, direct collaboration.',
    },
  },
];

export function isNavSectionActive(currentPath: string, section: 'home' | NavSectionId): boolean {
  const path = currentPath.endsWith('/') || currentPath === '/' ? currentPath : `${currentPath}/`;
  if (section === 'home') return path === '/';
  if (section === 'services') {
    return (
      path.startsWith('/services/') ||
      path.startsWith('/website-development/') ||
      path.startsWith('/software-development/') ||
      path.startsWith('/application-development/') ||
      path.startsWith('/ecommerce-development/') ||
      path.startsWith('/saas-development/') ||
      path.startsWith('/api-development/')
    );
  }
  if (section === 'solutions') return path.startsWith('/solutions/') || path.startsWith('/technologies/');
  if (section === 'industries') return path.startsWith('/industries/');
  if (section === 'work') return path.startsWith('/our-work/');
  if (section === 'company') {
    if (path === '/company/contact-us/') return false;
    return path.startsWith('/company/') || path.startsWith('/global-development/') || path.startsWith('/resources/');
  }
  return false;
}
