export type SoftwareAccent = 'yellow' | 'sky' | 'peri' | 'mint' | 'pink';

export interface SoftwareCapability {
  num: string;
  title: string;
  href: string;
  accent: SoftwareAccent;
  summary: string;
}

export interface SoftwareSystemTab {
  id: string;
  label: string;
  problem: string;
  modules: string[];
  outcome: string;
}

export interface SoftwareWorkflowStep {
  num: string;
  accent: Exclude<SoftwareAccent, 'pink'>;
  title: string;
  detail: string;
}

export const SOFTWARE_CAPABILITIES: SoftwareCapability[] = [
  {
    num: '01',
    title: 'Custom Software Development',
    href: '/software-development/custom-software-development/',
    accent: 'sky',
    summary: 'Tailored web applications engineered around your exact internal rules.',
  },
  {
    num: '02',
    title: 'Enterprise Software Development',
    href: '/software-development/enterprise-software-development/',
    accent: 'peri',
    summary: 'Multi-department platforms with strict role scoping and audit trails.',
  },
  {
    num: '03',
    title: 'Business Software Development',
    href: '/software-development/business-software-development/',
    accent: 'mint',
    summary: 'Replacing scattered Excel sheets with one dependable operational hub.',
  },
  {
    num: '04',
    title: 'CRM Development',
    href: '/software-development/crm-development/',
    accent: 'yellow',
    summary: 'Custom lead pipelines, follow-up queues, and advisor assignment rules.',
  },
  {
    num: '05',
    title: 'ERP Development',
    href: '/software-development/erp-development/',
    accent: 'pink',
    summary: 'Unified inventory, procurement, dispatch, and billing ledgers.',
  },
  {
    num: '06',
    title: 'Software Integration',
    href: '/software-development/software-integration/',
    accent: 'sky',
    summary: 'Connecting accounting, payment gateways, and legacy tools via APIs.',
  },
  {
    num: '07',
    title: 'Software Development Cost',
    href: '/software-development/software-development-cost/',
    accent: 'mint',
    summary: 'Clear scope tiers and timeline benchmarks for custom software.',
  },
];

export const SOFTWARE_SYSTEM_TABS: SoftwareSystemTab[] = [
  {
    id: 'crm',
    label: 'CRM & Sales Pipelines',
    problem: 'Leads slip through manual spreadsheets and disconnected inbox threads.',
    modules: ['Stage-based deal pipelines', 'Automated lead assignment', 'Follow-up & activity logs'],
    outcome: 'Every enquiry tracked from intake to closure with zero per-seat SaaS tax.',
  },
  {
    id: 'erp',
    label: 'ERP & Inventory',
    problem: 'Stock counts, purchase orders, and dispatch billing live in separate tools.',
    modules: ['Multi-warehouse stock ledger', 'Approval & PO workflows', 'GST-ready invoice exports'],
    outcome: 'Live inventory and billing state shared cleanly across operations.',
  },
  {
    id: 'dms',
    label: 'Internal Portals & DMS',
    problem: 'Dealers and field teams rely on phone calls and WhatsApp for order status.',
    modules: ['Territory-scoped dealer logins', 'Credit limit & tier pricing', 'Dispatch & ledger portals'],
    outcome: 'Self-serve ordering that cuts manual back-office follow-ups.',
  },
];

export const SOFTWARE_WORKFLOW_STEPS: SoftwareWorkflowStep[] = [
  {
    num: '01',
    accent: 'sky',
    title: 'Workflow Audit',
    detail: 'Shadow real bottlenecks and map every user role before coding.',
  },
  {
    num: '02',
    accent: 'peri',
    title: 'Schema & Role Spec',
    detail: 'Lock PostgreSQL tables, permissions, and API contracts early.',
  },
  {
    num: '03',
    accent: 'yellow',
    title: 'Weekly Staging',
    detail: 'Test working modules every week on private preview builds.',
  },
  {
    num: '04',
    accent: 'mint',
    title: 'Cutover & Handover',
    detail: 'Migrate data cleanly and transfer full Git repositories.',
  },
];
