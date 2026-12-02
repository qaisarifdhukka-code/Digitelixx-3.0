export type SitemapSection =
  | 'Services'
  | 'Solutions'
  | 'Industries'
  | 'Our Work'
  | 'Global Development'
  | 'Technologies'
  | 'Resources'
  | 'Company';

export type RolloutPhase = 'Phase 1' | 'Phase 2' | 'Phase 3' | 'Phase 4' | 'Phase 5';

export type AccentTone = 'yellow' | 'sky' | 'peri' | 'mint' | 'pink';

export interface SitemapPage {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  section: SitemapSection;
  phase: RolloutPhase;
  accent: AccentTone;
  parentSlug?: string;
  isHub?: boolean;
  intentNote: string;
}

function page(entry: SitemapPage): SitemapPage {
  return entry;
}

const SERVICE_CHILD = (
  parentSlug: string,
  title: string,
  accent: AccentTone,
  phase: RolloutPhase,
  slugPart?: string,
  intentNote = 'Dedicated service capability page mapped to planned SEO keywords.',
): SitemapPage => {
  const leaf = slugPart ?? title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  return page({
    slug: `${parentSlug}/${leaf}`,
    title,
    seoTitle: `${title} | Digitelixx`,
    description: `${title} by Digitelixx — planned service page scaffold for the Digitelixx technology development site.`,
    section: 'Services',
    phase,
    accent,
    parentSlug,
    intentNote,
  });
};

export const SITEMAP_PAGES: SitemapPage[] = [
  /* ---------- 2. Services Overview & 6 Core Hubs ---------- */
  page({
    slug: 'services',
    title: 'Services',
    seoTitle: 'Technology Development Services | Digitelixx',
    description: 'Overview of website, custom software, application, ecommerce, SaaS, and API development services by Digitelixx.',
    section: 'Services',
    phase: 'Phase 1',
    accent: 'yellow',
    isHub: true,
    intentNote: 'Central services hub organizing Digitelixx’s six core engineering practices.',
  }),

  /* Website Development */
  page({
    slug: 'website-development',
    title: 'Website Development',
    seoTitle: 'Website Development Company in Mumbai | Digitelixx',
    description: 'Custom business websites, corporate sites, web applications, and website redesign services by Digitelixx.',
    section: 'Services',
    phase: 'Phase 1',
    accent: 'yellow',
    parentSlug: 'services',
    isHub: true,
    intentNote: 'Core service category for custom brand, corporate, and business websites.',
  }),
  SERVICE_CHILD('website-development', 'Custom Website Development', 'yellow', 'Phase 2'),
  SERVICE_CHILD('website-development', 'Business Website Development', 'yellow', 'Phase 2'),
  SERVICE_CHILD('website-development', 'Corporate Website Development', 'yellow', 'Phase 2'),
  SERVICE_CHILD('website-development', 'Web Application Development', 'yellow', 'Phase 2'),
  SERVICE_CHILD('website-development', 'Website Redesign', 'yellow', 'Phase 2'),
  SERVICE_CHILD('website-development', 'Website Development Cost', 'yellow', 'Phase 5', 'website-development-cost', 'Cost guide and scope estimation page planned for Phase 5.'),

  /* Software Development */
  page({
    slug: 'software-development',
    title: 'Software Development',
    seoTitle: 'Custom Software Development Company | Digitelixx',
    description: 'Custom enterprise software, CRM/ERP platforms, business software, and system integrations built by Digitelixx.',
    section: 'Services',
    phase: 'Phase 1',
    accent: 'sky',
    parentSlug: 'services',
    isHub: true,
    intentNote: 'Core service category for tailored business and enterprise software.',
  }),
  SERVICE_CHILD('software-development', 'Custom Software Development', 'sky', 'Phase 2'),
  SERVICE_CHILD('software-development', 'Enterprise Software Development', 'sky', 'Phase 2'),
  SERVICE_CHILD('software-development', 'Business Software Development', 'sky', 'Phase 2'),
  SERVICE_CHILD('software-development', 'CRM Development', 'sky', 'Phase 2'),
  SERVICE_CHILD('software-development', 'ERP Development', 'sky', 'Phase 2'),
  SERVICE_CHILD('software-development', 'Software Integration', 'sky', 'Phase 2'),
  SERVICE_CHILD('software-development', 'Software Development Cost', 'sky', 'Phase 5', 'software-development-cost', 'Software budgeting and scope guide planned for Phase 5.'),

  /* Application Development */
  page({
    slug: 'application-development',
    title: 'Application Development',
    seoTitle: 'Mobile & Custom Application Development | Digitelixx',
    description: 'Android, iOS, cross-platform, and custom application development engineered by Digitelixx.',
    section: 'Services',
    phase: 'Phase 1',
    accent: 'peri',
    parentSlug: 'services',
    isHub: true,
    intentNote: 'Core service category covering native, cross-platform, and custom apps.',
  }),
  SERVICE_CHILD('application-development', 'Mobile App Development', 'peri', 'Phase 2'),
  SERVICE_CHILD('application-development', 'Android App Development', 'peri', 'Phase 2'),
  SERVICE_CHILD('application-development', 'iOS App Development', 'peri', 'Phase 2'),
  SERVICE_CHILD('application-development', 'Cross-Platform App Development', 'peri', 'Phase 2'),
  SERVICE_CHILD('application-development', 'Custom Application Development', 'peri', 'Phase 2'),
  SERVICE_CHILD('application-development', 'App Development Cost', 'peri', 'Phase 5', 'app-development-cost', 'Mobile application cost breakdown planned for Phase 5.'),

  /* Ecommerce Development */
  page({
    slug: 'ecommerce-development',
    title: 'Ecommerce Development',
    seoTitle: 'Ecommerce & Marketplace Development | Digitelixx',
    description: 'Custom ecommerce storefronts, Shopify, WooCommerce, and multi-vendor marketplace platforms by Digitelixx.',
    section: 'Services',
    phase: 'Phase 1',
    accent: 'mint',
    parentSlug: 'services',
    isHub: true,
    intentNote: 'Core service category for custom storefronts, Shopify, WooCommerce, and marketplaces.',
  }),
  SERVICE_CHILD('ecommerce-development', 'Custom Ecommerce Development', 'mint', 'Phase 2'),
  SERVICE_CHILD('ecommerce-development', 'Shopify Development', 'mint', 'Phase 2'),
  SERVICE_CHILD('ecommerce-development', 'WooCommerce Development', 'mint', 'Phase 2'),
  SERVICE_CHILD('ecommerce-development', 'Marketplace Development', 'mint', 'Phase 2'),
  SERVICE_CHILD('ecommerce-development', 'Ecommerce Platform Development', 'mint', 'Phase 2'),

  /* SaaS Development */
  page({
    slug: 'saas-development',
    title: 'SaaS Development',
    seoTitle: 'SaaS Product & Application Development | Digitelixx',
    description: 'End-to-end multi-tenant SaaS product and application engineering by Digitelixx.',
    section: 'Services',
    phase: 'Phase 1',
    accent: 'pink',
    parentSlug: 'services',
    isHub: true,
    intentNote: 'Core service category for subscription and multi-tenant SaaS products.',
  }),
  SERVICE_CHILD('saas-development', 'SaaS Product Development', 'pink', 'Phase 2'),
  SERVICE_CHILD('saas-development', 'SaaS Application Development', 'pink', 'Phase 2'),

  /* API Development */
  page({
    slug: 'api-development',
    title: 'API Development',
    seoTitle: 'REST API & Third-Party Integration Services | Digitelixx',
    description: 'REST API engineering, backend connectors, and third-party API integrations by Digitelixx.',
    section: 'Services',
    phase: 'Phase 1',
    accent: 'sky',
    parentSlug: 'services',
    isHub: true,
    intentNote: 'Core service category for API architecture and external system integrations.',
  }),
  SERVICE_CHILD('api-development', 'REST API Development', 'sky', 'Phase 2'),
  SERVICE_CHILD('api-development', 'API Integration', 'sky', 'Phase 2'),
  SERVICE_CHILD('api-development', 'Third-Party API Integration', 'sky', 'Phase 2'),

  /* ---------- 3. Solutions ---------- */
  page({
    slug: 'solutions',
    title: 'Solutions',
    seoTitle: 'Business Software & Platform Solutions | Digitelixx',
    description: 'Business-focused platforms built by Digitelixx including ecommerce, marketplaces, CRM, ERP, and customer portals.',
    section: 'Solutions',
    phase: 'Phase 2',
    accent: 'sky',
    isHub: true,
    intentNote: 'Solutions hub focused on business problems solved rather than raw service delivery.',
  }),
  ...[
    ['ecommerce-platforms', 'Ecommerce Platforms'],
    ['multi-vendor-marketplace-solutions', 'Multi-Vendor Marketplace Solutions'],
    ['crm-solutions', 'CRM Solutions'],
    ['erp-solutions', 'ERP Solutions'],
    ['business-management-systems', 'Business Management Systems'],
    ['customer-portals', 'Customer Portals'],
    ['enterprise-applications', 'Enterprise Applications'],
  ].map(([slugPart, title]) =>
    page({
      slug: `solutions/${slugPart}`,
      title,
      seoTitle: `${title} | Digitelixx`,
      description: `${title} engineered around real company workflows by Digitelixx.`,
      section: 'Solutions',
      phase: 'Phase 2',
      accent: 'sky',
      parentSlug: 'solutions',
      intentNote: 'Business solution page separating problem/system intent from core services.',
    }),
  ),

  /* ---------- 4. Industries ---------- */
  page({
    slug: 'industries',
    title: 'Industries',
    seoTitle: 'Industries We Serve | Digitelixx',
    description: 'Sector-focused technology engineering for real estate, retail, healthcare, education, manufacturing, and logistics.',
    section: 'Industries',
    phase: 'Phase 3',
    accent: 'mint',
    isHub: true,
    intentNote: 'Industries directory published with concrete domain solutions and case evidence.',
  }),
  ...[
    ['real-estate', 'Real Estate'],
    ['retail-ecommerce', 'Retail & Ecommerce'],
    ['healthcare', 'Healthcare'],
    ['education', 'Education'],
    ['manufacturing', 'Manufacturing'],
    ['logistics', 'Logistics'],
  ].map(([slugPart, title]) =>
    page({
      slug: `industries/${slugPart}`,
      title,
      seoTitle: `${title} Software & App Solutions | Digitelixx`,
      description: `Custom websites, software, and mobile applications for the ${title.toLowerCase()} sector by Digitelixx.`,
      section: 'Industries',
      phase: 'Phase 3',
      accent: 'mint',
      parentSlug: 'industries',
      intentNote: 'Industry vertical page to be paired with relevant Digitelixx case examples.',
    }),
  ),

  /* ---------- 5. Our Work ---------- */
  page({
    slug: 'our-work',
    title: 'Our Work',
    seoTitle: 'Our Work, Portfolio & Case Studies | Digitelixx',
    description: 'Explore Digitelixx case studies, project stories, and shipped systems including CashMitra, Anand Enterprise, and Magic Group.',
    section: 'Our Work',
    phase: 'Phase 1',
    accent: 'yellow',
    isHub: true,
    intentNote: 'Primary portfolio & case studies hub highlighting real Digitelixx project contributions.',
  }),
  ...[
    ['portfolio', 'Portfolio', 'Phase 1', 'Complete gallery of websites, business systems, and mobile apps shipped by Digitelixx.'],
    ['case-studies', 'Case Studies', 'Phase 1', 'Detailed technical breakdowns of architecture, delivery, and measurable outcomes.'],
    ['project-stories', 'Project Stories', 'Phase 5', 'Client collaboration stories documenting requirements, iterations, and launches.'],
    ['cashmitra', 'CashMitra', 'Phase 1', 'Featured case study detailing Digitelixx’s engineering contribution for CashMitra.'],
    ['anand-enterprise', 'Anand Enterprise', 'Phase 1', 'Featured case study detailing Digitelixx’s work for Anand Enterprise.'],
    ['magic-group', 'Magic Group', 'Phase 1', 'Featured case study detailing Digitelixx’s digital platform delivery for Magic Group.'],
  ].map(([slugPart, title, phase, intentNote]) =>
    page({
      slug: `our-work/${slugPart}`,
      title,
      seoTitle: `${title} — Our Work | Digitelixx`,
      description: `${title} showcase by Digitelixx — planned portfolio page structure.`,
      section: 'Our Work',
      phase: phase as RolloutPhase,
      accent: 'yellow',
      parentSlug: 'our-work',
      intentNote,
    }),
  ),

  /* ---------- 6. Global Development ---------- */
  page({
    slug: 'global-development',
    title: 'Global Development',
    seoTitle: 'Offshore & Global Software Development India | Digitelixx',
    description: 'Offshore engineering, dedicated development teams, and international project delivery from Mumbai, India.',
    section: 'Global Development',
    phase: 'Phase 4',
    accent: 'peri',
    isHub: true,
    intentNote: 'Global delivery hub supporting India, UAE, and validated international client engagements.',
  }),
  ...[
    ['offshore-development', 'Offshore Development'],
    ['software-outsourcing', 'Software Outsourcing'],
    ['hire-developers-in-india', 'Hire Developers in India'],
    ['dedicated-development-team', 'Dedicated Development Team'],
    ['international-project-delivery', 'International Project Delivery'],
  ].map(([slugPart, title]) =>
    page({
      slug: `global-development/${slugPart}`,
      title,
      seoTitle: `${title} | Digitelixx`,
      description: `${title} services for India, UAE, and global technology partners by Digitelixx.`,
      section: 'Global Development',
      phase: 'Phase 4',
      accent: 'peri',
      parentSlug: 'global-development',
      intentNote: 'Global engagement model page scheduled for Phase 4 rollout.',
    }),
  ),

  /* ---------- 7. Technologies ---------- */
  page({
    slug: 'technologies',
    title: 'Technologies',
    seoTitle: 'Technology Capabilities & Stack | Digitelixx',
    description: 'Frontend, backend, mobile, database, cloud infrastructure, and integration engineering capabilities at Digitelixx.',
    section: 'Technologies',
    phase: 'Phase 3',
    accent: 'pink',
    isHub: true,
    intentNote: 'Technology capabilities index organized by engineering discipline rather than bloated keyword lists.',
  }),
  ...[
    ['frontend-technologies', 'Frontend Technologies'],
    ['backend-technologies', 'Backend Technologies'],
    ['mobile-technologies', 'Mobile Technologies'],
    ['databases', 'Databases'],
    ['cloud-infrastructure', 'Cloud & Infrastructure'],
    ['integrations', 'Integrations'],
  ].map(([slugPart, title]) =>
    page({
      slug: `technologies/${slugPart}`,
      title,
      seoTitle: `${title} | Digitelixx`,
      description: `${title} used by Digitelixx to ship reliable production software and web applications.`,
      section: 'Technologies',
      phase: 'Phase 3',
      accent: 'pink',
      parentSlug: 'technologies',
      intentNote: 'Capability overview page for core stack expertise.',
    }),
  ),

  /* ---------- 8. Resources ---------- */
  page({
    slug: 'resources',
    title: 'Resources',
    seoTitle: 'Development Guides, Insights & FAQs | Digitelixx',
    description: 'Engineering guides, cost breakdowns, technology comparisons, and buyer FAQs from Digitelixx.',
    section: 'Resources',
    phase: 'Phase 5',
    accent: 'mint',
    isHub: true,
    intentNote: 'Resources hub housing buyer guides, pricing frameworks, and technical comparisons.',
  }),
  ...[
    ['development-guides', 'Development Guides'],
    ['website-development-cost-guides', 'Website Development Cost Guides'],
    ['software-development-insights', 'Software Development Insights'],
    ['app-development-guides', 'App Development Guides'],
    ['technology-comparisons', 'Technology Comparisons'],
    ['faqs', 'FAQs'],
  ].map(([slugPart, title]) =>
    page({
      slug: `resources/${slugPart}`,
      title,
      seoTitle: `${title} — Resources | Digitelixx`,
      description: `${title} authored by the engineering team at Digitelixx.`,
      section: 'Resources',
      phase: 'Phase 5',
      accent: 'mint',
      parentSlug: 'resources',
      intentNote: 'Informational SEO resource scheduled for Phase 5.',
    }),
  ),

  /* ---------- 9. Company ---------- */
  page({
    slug: 'company',
    title: 'Company',
    seoTitle: 'About Digitelixx — Engineering Company in Mumbai',
    description: 'Learn about Digitelixx, our engineering approach, delivery process, careers, and how to contact our team.',
    section: 'Company',
    phase: 'Phase 1',
    accent: 'yellow',
    isHub: true,
    intentNote: 'Company hub connecting About Us, Approach, Process, Contact Us, and Careers.',
  }),
  ...[
    ['about-us', 'About Us', 'Phase 1', 'Who Digitelixx is, our engineering culture in Mumbai, and who we build for.'],
    ['our-approach', 'Our Approach', 'Phase 1', 'Architecture-first execution, clean code standards, and transparent communication.'],
    ['our-process', 'Our Process', 'Phase 1', 'Discovery, wireframes, weekly sprint builds, QA, and post-launch support.'],
    ['contact-us', 'Contact Us', 'Phase 1', 'Dedicated project enquiry and scoping contact page.'],
    ['careers', 'Careers', 'Phase 5', 'Open engineering and UI/UX roles at Digitelixx when hiring cycles are open.'],
  ].map(([slugPart, title, phase, intentNote]) =>
    page({
      slug: `company/${slugPart}`,
      title,
      seoTitle: `${title} — Digitelixx`,
      description: `${title} at Digitelixx, Mumbai.`,
      section: 'Company',
      phase: phase as RolloutPhase,
      accent: 'yellow',
      parentSlug: 'company',
      intentNote,
    }),
  ),
];

export function getPageBySlug(slug: string): SitemapPage | undefined {
  return SITEMAP_PAGES.find((item) => item.slug === slug);
}

export function getChildPages(slug: string): SitemapPage[] {
  return SITEMAP_PAGES.filter((item) => item.parentSlug === slug);
}

export function hrefForSlug(slug: string): string {
  return `/${slug}/`;
}
