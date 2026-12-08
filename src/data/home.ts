export interface ClientItem {
  name: string;
  variant: 'default' | 'serif' | 'mono' | 'wide' | 'pop';
}

export interface StatementHighlight {
  id: 'code' | 'layers' | 'phone' | 'cloud';
  text: string;
  themeClass: 'hl-purple' | 'hl-orange' | 'hl-blue' | 'hl-pink';
  proof: string;
  detail: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  accentColor: string;
  selectValue: ProjectTypeValue;
  ariaLabel: string;
}

export interface TestimonialItem {
  meta: string;
  quote: string;
  author: string;
  role: string;
  accentColor: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export type ProjectTypeValue =
  | 'Website'
  | 'Custom software'
  | 'Mobile app'
  | 'UI/UX design'
  | 'APIs & support';

export interface ProjectTypeOption {
  value: ProjectTypeValue;
  label: string;
}

export const CLIENTS: ClientItem[] = [
  { name: 'Magic Group', variant: 'serif' },
  { name: 'Faceman', variant: 'wide' },
  { name: 'Dhukka Group', variant: 'default' },
  { name: 'Enlivn', variant: 'serif' },
  { name: 'CashMitra', variant: 'pop' },
  { name: 'La Fantacia', variant: 'serif' },
  { name: 'Naaz Restaurant', variant: 'default' },
  { name: 'Hotel Naaz', variant: 'wide' },
  { name: 'Planet Muscle', variant: 'pop' },
  { name: 'Khadija', variant: 'serif' },
  { name: 'Yash Raj', variant: 'mono' },
];

export const STATEMENT_HIGHLIGHTS: Record<StatementHighlight['id'], StatementHighlight> = {
  code: {
    id: 'code',
    text: 'websites',
    themeClass: 'hl-purple',
    proof: '3–5 week launch',
    detail: 'Responsive marketing sites, portals & custom storefronts',
  },
  layers: {
    id: 'layers',
    text: 'custom software',
    themeClass: 'hl-orange',
    proof: '100% bespoke codebase',
    detail: 'Internal dashboards, ERP modules & workflow automation',
  },
  phone: {
    id: 'phone',
    text: 'mobile apps',
    themeClass: 'hl-blue',
    proof: 'Android & iOS builds',
    detail: 'Smooth mobile interfaces backed by unified APIs',
  },
  cloud: {
    id: 'cloud',
    text: 'cloud APIs',
    themeClass: 'hl-pink',
    proof: '99.9% reliability',
    detail: 'Payment gateways, ERP sync & managed cloud ops',
  },
};

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Website development',
    description:
      'Fast, responsive websites and web platforms, from company sites and booking portals to custom storefronts engineered for reliability.',
    accentColor: 'var(--c-yellow)',
    selectValue: 'Website',
    ariaLabel: 'Enquire about website development',
  },
  {
    number: '02',
    title: 'Software & AI automation',
    description:
      'Custom enterprise platforms, dashboards, and AI-powered automation using OpenAI, Claude, Gemini, NVIDIA NeMo, and n8n to turn complexity into measurable growth.',
    accentColor: 'var(--c-sky)',
    selectValue: 'Custom software',
    ariaLabel: 'Enquire about software and AI automation development',
  },
  {
    number: '03',
    title: 'Mobile app development',
    description:
      'Android and iOS applications built with clean architecture, responsive interactions and smooth release pipelines that scale with your users.',
    accentColor: 'var(--c-peri)',
    selectValue: 'Mobile app',
    ariaLabel: 'Enquire about mobile app development',
  },
  {
    number: '04',
    title: 'UI/UX & product design',
    description:
      'Structured user flows, component systems and clickable Figma prototypes so every screen and edge case is validated before engineering begins.',
    accentColor: 'var(--c-mint)',
    selectValue: 'UI/UX design',
    ariaLabel: 'Enquire about UI/UX and product design',
  },
  {
    number: '05',
    title: 'APIs, cloud & maintenance',
    description:
      'Payment gateways, third-party API integrations, cloud deployment, performance tuning and ongoing engineering support after launch.',
    accentColor: 'var(--c-pink)',
    selectValue: 'APIs & support',
    ariaLabel: 'Enquire about APIs, cloud and maintenance',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    meta: '01 · Website platform',
    quote:
      '“Digitelixx rebuilt our multi-city package system from scratch. Enquiries became structured, pages load instantly, and our staff updates itineraries without friction.”',
    author: 'Faisal Ansari',
    role: 'Director · Al-Kabeer Tours & Travels',
    accentColor: 'var(--c-yellow)',
  },
  {
    meta: '02 · Custom software',
    quote:
      '“We replaced six disconnected spreadsheets with one custom operations dashboard. Their engineers understood our dispatch workflow before writing a line of code.”',
    author: 'Rohan Kulkarni',
    role: 'Head of Operations · Kesar Logistics',
    accentColor: 'var(--c-sky)',
  },
  {
    meta: '03 · Mobile & web systems',
    quote:
      '“Weekly sprint builds meant zero surprises at handover. Both our customer mobile app and admin portal went live on schedule with clean documentation.”',
    author: 'Meera Deshmukh',
    role: 'Product Lead · ETO Systems',
    accentColor: 'var(--c-peri)',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What types of projects does Digitelixx build?',
    answer:
      'We focus exclusively on design and software engineering: custom websites, web applications, internal business software, REST/GraphQL APIs, and Android/iOS mobile applications.',
  },
  {
    question: 'How long does a website or software build take?',
    answer:
      'Focused company websites and portals typically launch in 3 to 5 weeks. Custom business software, multi-role dashboards, and mobile applications usually take 6 to 12 weeks with weekly demo milestones.',
  },
  {
    question: 'How do you handle AI and client data privacy?',
    answer:
      'We treat your data with care. We do not use client data to train third-party AI models, and we configure our AI integrations to use business or API-level services whose terms exclude customer data from model training. Details of data handling are agreed with each client in our project agreements.',
  },
  {
    question: 'Do we get full ownership of source code and designs?',
    answer:
      'Yes. We avoid proprietary wrappers, and your code, databases, and cloud accounts are set up under your company’s control. Where a solution relies on third-party AI services, we design it with flexibility in mind so that providers can be changed where practical.',
  },
  {
    question: 'Can you integrate with our existing ERP or payment gateway?',
    answer:
      'Yes. We build reliable API integrations and webhooks connecting Razorpay, Stripe, Zoho, Tally, SAP, shipping providers, or your existing internal databases.',
  },
  {
    question: 'Do you provide post-launch support and updates?',
    answer:
      'Every launch includes a dedicated stabilization window for fixes and tuning, along with optional monthly engineering retainers for ongoing feature releases, security patches, and server monitoring.',
  },
  {
    question: 'How do we start a project with your team?',
    answer:
      'Send a short overview using the enquiry form below or write to hello@digitelixx.com. We reply within one business day to schedule a scope call and share a milestone estimate.',
  },
];

export const PROJECT_TYPES: ProjectTypeOption[] = [
  { value: 'Website', label: 'Website development' },
  { value: 'Custom software', label: 'Custom software & dashboards' },
  { value: 'Mobile app', label: 'Mobile app (Android & iOS)' },
  { value: 'UI/UX design', label: 'UI/UX & product design' },
  { value: 'APIs & support', label: 'APIs, cloud & maintenance' },
];

export const TIMELINE_OPTIONS: string[] = [
  'Flexible / Exploring',
  'Within 1 month',
  '1–3 months',
  'Urgent (2 weeks)',
];
