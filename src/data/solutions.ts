export type SolutionAccent = 'yellow' | 'sky' | 'peri' | 'mint' | 'pink';

export interface SolutionDirectoryItem {
  num: string;
  id: string;
  title: string;
  tag: string;
  meta: string;
  summary: string;
  href: string;
  accent: Exclude<SolutionAccent, 'pink'>;
}

export const SOLUTIONS_LIST: SolutionDirectoryItem[] = [
  {
    num: '01',
    id: 'dms',
    title: 'DMS — Stock, Order, Distributor & Billing Management',
    tag: 'DISTRIBUTOR SYSTEM',
    meta: 'STOCK · ORDERS · DISTRIBUTORS · GST BILLING',
    summary: 'Unified dealer portal for live stock control, territory ordering, and dispatch billing.',
    href: '/solutions/dms/',
    accent: 'sky',
  },
];

export interface DmsModule {
  num: string;
  accent: Exclude<SolutionAccent, 'pink'>;
  title: string;
  detail: string;
}

export interface SolutionAdvantage {
  num: string;
  accent: Exclude<SolutionAccent, 'pink'>;
  title: string;
  detail: string;
}

export interface DmsRoleColumn {
  num: string;
  accent: Exclude<SolutionAccent, 'pink'>;
  role: string;
  capabilities: string[];
}

export interface DmsStep {
  num: string;
  accent: Exclude<SolutionAccent, 'pink'>;
  title: string;
  detail: string;
}

export const DMS_MODULES: DmsModule[] = [
  {
    num: '01',
    accent: 'sky',
    title: 'Stock Management',
    detail: 'Live warehouse counts, batch tracking, and low-stock alerts across hubs.',
  },
  {
    num: '02',
    accent: 'yellow',
    title: 'Order Management',
    detail: 'Self-serve dealer cart, approval queues, and partial dispatch tracking.',
  },
  {
    num: '03',
    accent: 'peri',
    title: 'Distributor Management',
    detail: 'Territory-scoped logins, tier pricing, and credit limit enforcement.',
  },
  {
    num: '04',
    accent: 'mint',
    title: 'Billing & GST Sync',
    detail: 'Dispatch invoices, ledger statements, and clean accounting exports.',
  },
];

export const SOLUTION_ADVANTAGES: SolutionAdvantage[] = [
  {
    num: '01',
    accent: 'yellow',
    title: 'No Per-Seat Tax',
    detail: 'Onboard hundreds of regional distributors without escalating SaaS seat fees.',
  },
  {
    num: '02',
    accent: 'sky',
    title: 'Exact Workflow Fit',
    detail: 'Built around your real pricing tiers, credit rules, and dispatch stages.',
  },
  {
    num: '03',
    accent: 'mint',
    title: '100% Client Owned',
    detail: 'Full Git repository, database schema, and cloud hosting in your accounts.',
  },
];

export const DMS_ROLES: DmsRoleColumn[] = [
  {
    num: '01',
    accent: 'sky',
    role: 'Admin & Head Office',
    capabilities: [
      'Master SKU catalog & territory pricing rules',
      'Global stock visibility & credit limit controls',
      'GST billing exports & audit trail logs',
    ],
  },
  {
    num: '02',
    accent: 'yellow',
    role: 'Regional Managers',
    capabilities: [
      'Zone-level order approval & priority queues',
      'Pending dispatch & backorder monitoring',
      'Dealer performance & collection summaries',
    ],
  },
  {
    num: '03',
    accent: 'mint',
    role: 'Distributors & Dealers',
    capabilities: [
      'Mobile-friendly catalog & quick repeat orders',
      'Live dispatch status & invoice downloads',
      'Transparent ledger balance & credit view',
    ],
  },
];

export const DMS_IMPLEMENTATION_STEPS: DmsStep[] = [
  {
    num: '01',
    accent: 'sky',
    title: 'Catalog & Territory Setup',
    detail: 'Map SKUs, dealer tiers, credit limits, and tax rules.',
  },
  {
    num: '02',
    accent: 'yellow',
    title: 'Dealer Ordering UX',
    detail: 'Prototype fast tabular ordering on mobile and desktop.',
  },
  {
    num: '03',
    accent: 'peri',
    title: 'Stock & Billing Sync',
    detail: 'Connect inventory ledgers, approvals, and GST exports.',
  },
  {
    num: '04',
    accent: 'mint',
    title: 'Staged Rollout',
    detail: 'Onboard regional dealers smoothly with zero downtime.',
  },
];
