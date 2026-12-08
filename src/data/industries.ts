export type SectorAccent = 'yellow' | 'sky' | 'peri' | 'mint' | 'pink';

export interface IndustrySector {
  num: string;
  id: string;
  title: string;
  href: string;
  accent: SectorAccent;
  summary: string;
  bottleneck: string;
  systems: string[];
  proofLabel: string;
  proofHref: string;
}

export interface IndustryStandard {
  num: string;
  accent: Exclude<SectorAccent, 'pink'>;
  title: string;
  detail: string;
}

export const INDUSTRY_SECTORS: IndustrySector[] = [
  {
    num: '01',
    id: 'real-estate',
    title: 'Real Estate',
    href: '/industries/real-estate/',
    accent: 'mint',
    summary: 'Property portals, project showcases, and structured broker lead workflows.',
    bottleneck: 'Scattered project brochures and unrouted broker enquiries slow down buyer follow-ups.',
    systems: ['Interactive project & unit directories', 'CRM-routed site-visit intake', 'Mobile-first listing performance'],
    proofLabel: 'Magic Group Platform →',
    proofHref: '/our-work/case-studies/#magic-group',
  },
  {
    num: '02',
    id: 'retail-ecommerce',
    title: 'Retail & Ecommerce',
    href: '/industries/retail-ecommerce/',
    accent: 'yellow',
    summary: 'D2C storefronts, multi-vendor marketplaces, and live inventory sync.',
    bottleneck: 'Disconnected seller sheets and slow checkouts cause cart drop-offs and stock mismatches.',
    systems: ['Custom & Shopify storefronts', 'Multi-vendor payout & order splitting', 'Payment & shipping webhook sync'],
    proofLabel: 'CashMitra Marketplace →',
    proofHref: '/our-work/case-studies/#cashmitra',
  },
  {
    num: '03',
    id: 'healthcare',
    title: 'Healthcare',
    href: '/industries/healthcare/',
    accent: 'sky',
    summary: 'Patient booking portals, clinic dashboards, and structured intake flows.',
    bottleneck: 'Manual phone scheduling and paper records create front-desk delays.',
    systems: ['Role-scoped patient & doctor portals', 'Appointment & slot scheduling flows', 'Clean record access & audit logs'],
    proofLabel: 'Discuss Healthcare Scope →',
    proofHref: '/company/contact-us/',
  },
  {
    num: '04',
    id: 'education',
    title: 'Education',
    href: '/industries/education/',
    accent: 'peri',
    summary: 'Learning portals, admission workflows, and student management systems.',
    bottleneck: 'Fragmented admission forms and static portals make student tracking difficult.',
    systems: ['Admission & fee-tracking portals', 'Course & cohort content hubs', 'Mobile companion apps for learners'],
    proofLabel: 'Discuss Education Scope →',
    proofHref: '/company/contact-us/',
  },
  {
    num: '05',
    id: 'manufacturing',
    title: 'Manufacturing',
    href: '/industries/manufacturing/',
    accent: 'pink',
    summary: 'Dealer management portals, production tracking, and B2B order pipelines.',
    bottleneck: 'Spreadsheet-based dealer orders delay dispatch visibility and stock reconciliation.',
    systems: ['B2B dealer & distributor portals', 'Live stock & dispatch status ledgers', 'GST-ready invoice & ERP sync'],
    proofLabel: 'Anand Enterprise DMS →',
    proofHref: '/our-work/case-studies/#anand-enterprise',
  },
  {
    num: '06',
    id: 'logistics',
    title: 'Logistics',
    href: '/industries/logistics/',
    accent: 'sky',
    summary: 'Fleet dashboards, shipment tracking, and operational dispatch software.',
    bottleneck: 'Disconnected driver updates and manual manifests obscure real-time delivery status.',
    systems: ['Dispatch & route control dashboards', 'Mobile driver check-in apps', 'Automated milestone notifications'],
    proofLabel: 'Explore Operations Builds →',
    proofHref: '/our-work/portfolio/',
  },
];

export const INDUSTRY_STANDARDS: IndustryStandard[] = [
  {
    num: '01',
    accent: 'mint',
    title: 'Secure by Design',
    detail: 'Role-based access and data protection built into the architecture from day one.',
  },
  {
    num: '02',
    accent: 'yellow',
    title: 'Seamless Integrations',
    detail: 'Smooth connections with ERP, CRM, payment, and third-party tools.',
  },
  {
    num: '03',
    accent: 'sky',
    title: 'AI-Powered Automation',
    detail: 'We do not use client data to train third-party AI models, and keep provider flexibility in mind.',
  },
  {
    num: '04',
    accent: 'peri',
    title: 'You Stay in Control',
    detail: 'Your code, databases, and cloud accounts are set up under your company’s control.',
  },
];
