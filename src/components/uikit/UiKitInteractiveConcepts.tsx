import { useState } from 'react';
import { SITE } from '../../config/site';

/* ---------- Concept 02: Surface-Switchable 3-Column Metrics Band ---------- */
type MetricsSurface = 'paper' | 'sky' | 'amber' | 'peri';

const STATS_BY_SURFACE: Record<
  MetricsSurface,
  {
    headline: string;
    ctaLabel: string;
    cols: { value: string; copy: string; source: string }[];
  }
> = {
  sky: {
    headline: 'Systems engineered for measurable speed.',
    ctaLabel: 'Explain your project',
    cols: [
      {
        value: '40%',
        copy: 'Faster release cycle across structured Astro & TypeScript product sprints.',
        source: 'DIGITELIXX DELIVERY BENCHMARK',
      },
      {
        value: '2–3x',
        copy: 'Clearer technical scoping from initial discovery call to production architecture.',
        source: 'INTERNAL ENGINEERING WORKFLOW',
      },
      {
        value: '99.9%',
        copy: 'Edge-first production uptime with automated CI checks and zero lock-in.',
        source: 'CLOUDFLARE PRODUCTION STANDARD',
      },
    ],
  },
  amber: {
    headline: 'Active refactoring cuts operational drag.',
    ctaLabel: 'Scope a system audit',
    cols: [
      {
        value: '60%',
        copy: 'Reduction in manual spreadsheet reconciliation after unified ERP/CRM builds.',
        source: 'OPERATIONS WORKFLOW OUTCOMES',
      },
      {
        value: '< 0.8s',
        copy: 'Target interactive page speed for storefront and customer portal launches.',
        source: 'CORE WEB VITALS TARGET',
      },
      {
        value: '100%',
        copy: 'Direct repository ownership, clean documentation, and handover clarity.',
        source: 'ENGINEERING GUARANTEE',
      },
    ],
  },
  peri: {
    headline: 'Senior teams scaling without handoff friction.',
    ctaLabel: 'Explore dedicated teams',
    cols: [
      {
        value: '6 Disciplines',
        copy: 'Websites, custom software, mobile apps, ecommerce, SaaS & REST APIs.',
        source: 'FULL-STACK CAPABILITIES',
      },
      {
        value: 'Weekly',
        copy: 'Live staging links and milestone reviews shipped directly to stakeholders.',
        source: 'TRANSPARENT CADENCE',
      },
      {
        value: 'Zero Box',
        copy: 'Bespoke Swiss/editorial interfaces built cleanly without template bloat.',
        source: 'DESIGN SYSTEM STANDARD',
      },
    ],
  },
  paper: {
    headline: 'Your product metrics become ours.',
    ctaLabel: 'Explain your project',
    cols: [
      {
        value: '60%',
        copy: 'Client growth driven through direct technical referrals and repeat engagements.',
        source: 'CLIENT PARTNERSHIP RECORD',
      },
      {
        value: 'End-to-end',
        copy: 'From UI direction and schema architecture through launch and support.',
        source: 'DELIVERY LIFECYCLE',
      },
      {
        value: '24h',
        copy: 'Direct engineering response window across IST, GST & European timezones.',
        source: 'COMMUNICATION SLA',
      },
    ],
  },
};

export function ConceptStatsBand() {
  const [surface, setSurface] = useState<MetricsSurface>('sky');
  const active = STATS_BY_SURFACE[surface];

  return (
    <section className="uik-band c2-band" data-surface={surface} id="concept-02">
      <div className="wrap">
        <div className="uik-concept-bar">
          <div className="uik-concept-id">
            <span className="mega-dot mega-accent-sky" aria-hidden="true" />
            <span>Concept 02 · Numbered 3-Column Metrics &amp; Proof Strip</span>
          </div>
          <div className="c2-surface-bar" role="group" aria-label="Preview band background">
            {(['sky', 'amber', 'peri', 'paper'] as MetricsSurface[]).map((s) => (
              <button
                key={s}
                type="button"
                className={`c2-surf-btn${surface === s ? ' is-active' : ''}`}
                onClick={() => setSurface(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="c2-head">
          <h3>{active.headline}</h3>
          <a className="btn btn-dark" href="#foundations-buttons">
            {active.ctaLabel} <span className="arr" aria-hidden="true">→</span>
          </a>
        </div>

        <div className="c2-grid">
          {active.cols.map((col, idx) => (
            <div className="c2-col" key={col.value + idx}>
              <div className="c2-num-row">
                <span className="mega-dot" aria-hidden="true" />
                <span>0{idx + 1}</span>
              </div>
              <div>
                <div className="c2-val">{col.value}</div>
                <p className="c2-desc">{col.copy}</p>
                <div className="c2-src">{col.source}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Concept 04: Split Accordion + Geometric Visual Stage ---------- */
const ACCORDION_ITEMS = [
  {
    title: '1. System Discovery & Architecture Audit',
    summary:
      'We inspect existing workflows, databases, and manual bottlenecks directly with founders before writing production code.',
    bullets: [
      'Codebase, schema, and bottleneck review across active tools',
      'Clear module scoping and milestone timeline alignment',
      'Zero generic slide decks — direct engineering assessment',
    ],
  },
  {
    title: '2. Clean UI Direction & Interactive Wireframes',
    summary:
      'Interfaces follow Digitelixx’s high-contrast, 0-box Swiss grid rules so every screen feels cohesive across desktop and mobile.',
    bullets: [
      'Open-canvas hairline layouts mapped to real user flows',
      'Responsive typography and touch targets verified at 375px+',
      'Reusable component tokens shared across Astro and React islands',
    ],
  },
  {
    title: '3. Modular Build, API Sync & QA',
    summary:
      'Weekly sprint builds shipped to live preview links covering frontend storefronts, backend APIs, payments, and role permissions.',
    bullets: [
      'Typed API endpoints, role-based access & payment webhooks',
      'Strict TypeScript checks + edge build validation',
      'Zero vendor lock-in with full repository handover',
    ],
  },
  {
    title: '4. Staged Launch & Post-Release Support',
    summary:
      'Smooth production cutover on Cloudflare Pages or dedicated cloud infrastructure with clear operational handover.',
    bullets: [
      'Zero-downtime DNS & edge deployment checks',
      'Core Web Vitals and SEO sitemap verification',
      'Long-term iteration and feature expansion support',
    ],
  },
];

export function ConceptAccordionStage() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className="uik-band uik-band--paper" id="concept-04">
      <div className="wrap">
        <div className="uik-concept-bar">
          <div className="uik-concept-id">
            <span className="mega-dot mega-accent-peri" aria-hidden="true" />
            <span>Concept 04 · Split Hairline Accordion + Angled Geometric Visual</span>
          </div>
          <span className="uik-concept-origin">Replaces sawtooth photo mask with Digitelixx angled panes</span>
        </div>

        <div className="c4-grid">
          <div className="c4-left">
            <span className="label" style={{ display: 'block', marginBottom: '10px' }}>HOW SYSTEMS ARE DELIVERED</span>
            <h3>Architecture clarity before code starts.</h3>

            <div className="c4-acc">
              {ACCORDION_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.title} className={`c4-row${isOpen ? ' is-open' : ''}`}>
                    <button
                      type="button"
                      className="c4-btn"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    >
                      <span className="c4-arr" aria-hidden="true">↓</span>
                      <span>{item.title}</span>
                    </button>
                    <div className="c4-panel">
                      <div className="c4-panel-in">
                        <div className="c4-panel-copy">
                          <p>{item.summary}</p>
                          <ul className="c4-bullets">
                            {item.bullets.map((b) => (
                              <li key={b}>→ {b}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="c4-visual" aria-hidden="true">
            <span className="c4-pane-a" />
            <span className="c4-pane-b" />
            <div className="c4-visual-in">
              <span className="label">COPYRIGHT-SAFE GEOMETRIC STAGE</span>
              <h4>Layered glass panes replace sawtooth cutouts cleanly.</h4>
            </div>
            <div className="c4-visual-in">
              <span className="uik-status-tag" style={{ background: '#fff', justifySelf: 'start' }}>
                Phase {openIndex >= 0 ? `0${openIndex + 1}` : 'Overview'} Active
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Concept 05: Live Underline Filterable Case Studies ---------- */
const CASE_ITEMS = [
  {
    title: 'Multi-city package booking & enquiry architecture',
    service: 'Website Development',
    industry: 'Travel & Services',
    stack: 'Astro + Cloud APIs',
    tint: '#FFF1DB',
    shape: '#FFC266',
  },
  {
    title: 'Unified dispatch, invoicing & dealer order dashboard',
    service: 'Custom Software',
    industry: 'Logistics',
    stack: 'TypeScript + REST APIs',
    tint: '#E2F3FE',
    shape: '#86D2FB',
  },
  {
    title: 'D2C custom ecommerce catalog with live ERP stock sync',
    service: 'Ecommerce Platforms',
    industry: 'Retail & Ecommerce',
    stack: 'Storefront + Webhooks',
    tint: '#DCF5EA',
    shape: '#9EE3C7',
  },
  {
    title: 'Multi-role field companion app for site verification teams',
    service: 'Application Development',
    industry: 'Real Estate',
    stack: 'Mobile + REST APIs',
    tint: '#EBE9FE',
    shape: '#A9A7F5',
  },
  {
    title: 'Subscription SaaS billing, tenant roles & usage reporting',
    service: 'SaaS Development',
    industry: 'B2B Software',
    stack: 'Multi-tenant Cloud',
    tint: '#FAE3FD',
    shape: '#E9B1F6',
  },
  {
    title: 'Zero-spreadsheet internal operations portal for clinics',
    service: 'Custom Software',
    industry: 'Healthcare',
    stack: 'TypeScript + PostgreSQL',
    tint: '#FFF1DB',
    shape: '#FFC266',
  },
];

export function ConceptFilterPortfolio() {
  const [serviceFilter, setServiceFilter] = useState('All');
  const [industryFilter, setIndustryFilter] = useState('All');

  const services = ['All', ...Array.from(new Set(CASE_ITEMS.map((c) => c.service)))];
  const industries = ['All', ...Array.from(new Set(CASE_ITEMS.map((c) => c.industry)))];

  const filtered = CASE_ITEMS.filter(
    (item) =>
      (serviceFilter === 'All' || item.service === serviceFilter) &&
      (industryFilter === 'All' || item.industry === industryFilter),
  );

  return (
    <section className="uik-band uik-band--paper" id="concept-05">
      <div className="wrap">
        <div className="uik-concept-bar">
          <div className="uik-concept-id">
            <span className="mega-dot mega-accent-yellow" aria-hidden="true" />
            <span>Concept 05 · Live Underline-Filtered Case Studies Directory</span>
          </div>
          <span className="uik-concept-origin">Underline filter bar + open grid rows (0-Box)</span>
        </div>

        <div className="c5-head">
          <span className="label">FILTERABLE ARCHIVE</span>
          <h3>Explore shipped work by discipline &amp; sector.</h3>
        </div>

        <div className="c5-filters">
          <div className="c5-filter">
            <label htmlFor="uik-svc-filter">Service Discipline</label>
            <select
              id="uik-svc-filter"
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value)}
            >
              {services.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="c5-filter">
            <label htmlFor="uik-ind-filter">Industry Vertical</label>
            <select
              id="uik-ind-filter"
              value={industryFilter}
              onChange={(e) => setIndustryFilter(e.target.value)}
            >
              {industries.map((ind) => (
                <option key={ind} value={ind}>{ind}</option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className="c5-reset"
            onClick={() => {
              setServiceFilter('All');
              setIndustryFilter('All');
            }}
          >
            Clear Filters ({filtered.length})
          </button>
        </div>

        <div className="c5-grid">
          {filtered.map((item) => (
            <article className="c5-item" key={item.title}>
              <div className="c5-stage" style={{ background: item.tint }}>
                <span className="c5-stage-shape" style={{ background: item.shape }} aria-hidden="true" />
                <span className="c5-stage-tag">{item.service}</span>
              </div>
              <span className="c5-meta">{item.industry} · {item.stack}</span>
              <h4>→ {item.title}</h4>
              <p>Structured architecture, responsive execution, and measurable speed improvements.</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Concept 10: Filterable Insights Grid + Split Newsletter Strip ---------- */
const GUIDE_ITEMS = [
  {
    category: 'Cost Guides',
    title: 'Website development cost breakdown for Indian & global teams',
    date: 'Architecture Guide',
    tint: '#FFEBCB',
  },
  {
    category: 'Architecture',
    title: 'When custom internal software beats patched SaaS & spreadsheets',
    date: 'Engineering Notes',
    tint: '#D4EEFD',
  },
  {
    category: 'Performance',
    title: 'Why 0-box static-first islands cut mobile load times under 1 second',
    date: 'Web Engineering',
    tint: '#E6E1FF',
  },
];

export function ConceptInsightsSection() {
  const [topic, setTopic] = useState('All');
  const [query, setQuery] = useState('');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const topics = ['All', 'Cost Guides', 'Architecture', 'Performance'];
  const visible = GUIDE_ITEMS.filter((g) => {
    const matchesTopic = topic === 'All' || g.category === topic;
    const matchesQuery =
      !query.trim() ||
      g.title.toLowerCase().includes(query.toLowerCase()) ||
      g.category.toLowerCase().includes(query.toLowerCase());
    return matchesTopic && matchesQuery;
  });

  return (
    <section className="uik-band uik-band--paper" id="concept-10">
      <div className="wrap">
        <div className="uik-concept-bar">
          <div className="uik-concept-id">
            <span className="mega-dot mega-accent-mint" aria-hidden="true" />
            <span>Concept 10 · Insights &amp; Resources Grid + Split Newsletter Band</span>
          </div>
          <span className="uik-concept-origin">Filter tabs + underline search + 0-box newsletter split</span>
        </div>

        <div className="c10-tabs">
          <div className="c10-tab-list" role="tablist" aria-label="Guide topics">
            {topics.map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={topic === t}
                className={`c10-tab${topic === t ? ' is-active' : ''}`}
                onClick={() => setTopic(t)}
              >
                {t}
              </button>
            ))}
          </div>

          <input
            type="search"
            className="c10-search"
            placeholder="Search guides by topic..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search guides"
          />
        </div>

        <div className="c10-grid">
          {visible.map((item) => (
            <article className="c10-item" key={item.title}>
              <div className="c10-thumb" style={{ background: item.tint }}>
                <span className="uik-status-tag" style={{ background: 'rgba(255,255,255,0.72)' }}>
                  {item.category}
                </span>
              </div>
              <time>{item.date}</time>
              <h4>→ {item.title}</h4>
            </article>
          ))}
        </div>

        <div className="c10-news">
          <div className="c10-news-left">
            <span className="label">DIGITELIXX ENGINEERING NOTES</span>
            <strong>Shipping cleanly →</strong>
            <p>Practical notes on custom software architecture, performance, and build scoping.</p>
          </div>

          <form
            className="c10-news-right"
            onSubmit={(e) => {
              e.preventDefault();
              if (email.trim()) setSubscribed(true);
            }}
          >
            <span className="label">SUBSCRIBE FOR UPDATES</span>
            <div className="c10-news-row">
              <input
                type="email"
                required
                placeholder="you@company.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSubscribed(false);
                }}
                aria-label="Work email for engineering notes"
              />
              <button type="submit" className="btn btn-dark btn-sm">
                {subscribed ? 'Subscribed ✓' : 'Subscribe →'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

/* ---------- Concept 11: Studio & Global Coverage Switcher ---------- */
const HUBS = [
  {
    id: 'mumbai',
    label: 'Mumbai Engineering Studio',
    region: 'India HQ · IST (UTC+5:30)',
    address: 'Malad West, Mumbai, Maharashtra 400064',
    detail: 'Core product engineering, UI architecture, website, software & mobile app delivery.',
    color: '#FFC266',
  },
  {
    id: 'mena',
    label: 'UAE & Middle East Desk',
    region: 'Gulf Coverage · GST (UTC+4:00)',
    address: 'Same-day synchronous collaboration window',
    detail: 'Dedicated portals, ecommerce storefronts, B2B booking systems & custom CRM builds.',
    color: '#86D2FB',
  },
  {
    id: 'global',
    label: 'Global Remote Partnerships',
    region: 'UK · Europe · North America',
    address: 'Weekly staging demos + overlapping engineering standups',
    detail: 'Dedicated product teams, REST API integrations & zero lock-in code ownership.',
    color: '#A9A7F5',
  },
];

export function ConceptCoverageSplit() {
  const [selectedId, setSelectedId] = useState(HUBS[0].id);
  const current = HUBS.find((h) => h.id === selectedId) ?? HUBS[0];

  return (
    <section className="uik-band uik-band--paper" id="concept-11">
      <div className="wrap">
        <div className="uik-concept-bar">
          <div className="uik-concept-id">
            <span className="mega-dot mega-accent-yellow" aria-hidden="true" />
            <span>Concept 11 · Studio Presence &amp; Global Delivery Switcher</span>
          </div>
          <span className="uik-concept-origin">Interactive regional coverage panel + hairline location switcher</span>
        </div>

        <div className="c11-grid">
          <div className="c11-map">
            <div className="c11-pin">
              <i aria-hidden="true" />
              <span>{current.region}</span>
            </div>

            <div className="c11-active-info" style={{ borderLeftColor: current.color }}>
              <strong>{current.label}</strong>
              <span>{current.address}</span>
              <span style={{ color: 'var(--muted)' }}>{current.detail}</span>
            </div>
          </div>

          <div>
            <span className="label" style={{ display: 'block', marginBottom: '12px' }}>WHERE WE COLLABORATE</span>
            <h3 style={{ fontSize: 'clamp(28px, 3vw, 42px)', fontWeight: 300, letterSpacing: '-0.03em' }}>
              Rooted in Mumbai, built for global delivery.
            </h3>

            <div className="c11-loc-list">
              {HUBS.map((hub) => (
                <button
                  key={hub.id}
                  type="button"
                  className={`c11-loc-btn${selectedId === hub.id ? ' is-active' : ''}`}
                  onClick={() => setSelectedId(hub.id)}
                >
                  <span>{hub.label}</span>
                  <span aria-hidden="true">→</span>
                </button>
              ))}
            </div>

            <p style={{ marginTop: '20px', fontSize: '13.5px', color: 'var(--muted)' }}>
              Direct studio line:{' '}
              <a
                href={`mailto:${SITE.email}`}
                style={{ color: 'var(--ink)', borderBottom: '1px solid rgba(23,24,28,0.28)' }}
              >
                {SITE.email}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
