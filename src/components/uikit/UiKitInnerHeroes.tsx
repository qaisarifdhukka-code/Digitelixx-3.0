import { useState } from 'react';

type HeroAccent = 'yellow' | 'sky' | 'peri' | 'mint' | 'pink';

const ACCENT_PRESETS: Record<
  HeroAccent,
  {
    label: string;
    crumb: string;
    kicker: string;
    title: string;
    sub: string;
    hex: string;
    timeline: string;
    deliverables: string;
  }
> = {
  yellow: {
    label: 'Websites',
    crumb: 'Website Development',
    kicker: 'WEBSITE ENGINEERING · CUSTOM BUILDS',
    title: 'Websites built for clarity, speed, and conversion.',
    sub: 'Custom business websites, corporate architecture, and interactive web applications engineered in Mumbai with zero template bloat.',
    hex: '#FFC266',
    timeline: '3–6 Weeks',
    deliverables: 'UI Direction · Frontend · CMS · Edge Deploy',
  },
  sky: {
    label: 'Software',
    crumb: 'Software Development',
    kicker: 'CUSTOM SOFTWARE · CRM & ERP',
    title: 'Internal software tailored around real operations.',
    sub: 'Replace disconnected spreadsheets and manual approvals with fast, role-aware business software engineered around your workflow.',
    hex: '#86D2FB',
    timeline: '6–12 Weeks',
    deliverables: 'Schema · Dashboards · Roles · Integrations',
  },
  peri: {
    label: 'Apps',
    crumb: 'Application Development',
    kicker: 'MOBILE ENGINEERING · IOS & ANDROID',
    title: 'Reliable mobile apps crafted for daily field & customer use.',
    sub: 'Android, iOS, and cross-platform companion applications backed by clean REST APIs and resilient offline sync.',
    hex: '#A9A7F5',
    timeline: '6–10 Weeks',
    deliverables: 'Mobile UI · iOS/Android · API Sync · Store Release',
  },
  mint: {
    label: 'Ecommerce',
    crumb: 'Ecommerce Development',
    kicker: 'COMMERCE SYSTEMS · STOREFRONTS',
    title: 'Online storefronts and marketplaces built to scale cleanly.',
    sub: 'Custom Shopify, WooCommerce, headless storefronts, and multi-vendor checkout flows synced with your inventory.',
    hex: '#9EE3C7',
    timeline: '4–8 Weeks',
    deliverables: 'Storefront · Checkout · Stock & Payment Sync',
  },
  pink: {
    label: 'SaaS & APIs',
    crumb: 'SaaS & API Development',
    kicker: 'MULTI-TENANT SAAS · CLOUD APIS',
    title: 'Multi-tenant SaaS products and dependable system APIs.',
    sub: 'Subscription billing, tenant isolation, webhook pipelines, and external third-party integrations built for uptime.',
    hex: '#E9B1F6',
    timeline: '5–10 Weeks',
    deliverables: 'Multi-Tenancy · REST APIs · Billing · Auth',
  },
};

const DIR_FILTERS = ['All Systems', 'Websites', 'Custom Software', 'Mobile Apps', 'Ecommerce'];

export default function UiKitInnerHeroes() {
  const [accent, setAccent] = useState<HeroAccent>('sky');
  const [activeFilter, setActiveFilter] = useState<string>('All Systems');

  const preset = ACCENT_PRESETS[accent];

  return (
    <div id="inner-hero-options">
      {/* Section Header */}
      <section className="uik-band uik-band--paper" style={{ paddingBottom: '28px' }}>
        <div className="wrap">
          <div className="sec-head uik-band-head" style={{ marginBottom: 0 }}>
            <div>
              <span className="label">Inner Page Hero Architecture · 4 Variants</span>
              <h2>Built to feel like an inner page, not the homepage.</h2>
            </div>
            <span className="uik-meta-note">Compact Top Arrival · Wayfinding · Instant Context</span>
          </div>
        </div>
      </section>

      {/* OPTION A: Split Scope Hero + Hairline Spec Rail */}
      <section className="ih-wrap ih-a" data-accent={accent} id="hero-option-a">
        <div className="wrap">
          <div className="uik-concept-bar" style={{ borderColor: 'rgba(23,24,28,0.14)' }}>
            <div className="uik-concept-id">
              <span className="mega-dot" style={{ background: preset.hex }} aria-hidden="true" />
              <span>Inner Hero Option A · Split Scope Hero + Hairline Spec Rail</span>
            </div>
            <div className="c2-surface-bar" role="group" aria-label="Test discipline continuity accent">
              {(Object.keys(ACCENT_PRESETS) as HeroAccent[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  className={`c2-surf-btn${accent === key ? ' is-active' : ''}`}
                  onClick={() => setAccent(key)}
                >
                  {ACCENT_PRESETS[key].label}
                </button>
              ))}
            </div>
          </div>

          <nav className="ih-crumb" aria-label="Sample Breadcrumb">
            <a href="#ui-kit-top">Home</a>
            <span aria-hidden="true">/</span>
            <a href="#hero-option-a">Services</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{preset.crumb}</span>
          </nav>

          <div className="ih-a-grid">
            <div className="ih-a-main">
              <div className="ih-kicker">
                <span className="mega-dot" style={{ background: preset.hex }} aria-hidden="true" />
                <span>{preset.kicker}</span>
              </div>
              <h3 className="ih-h1">{preset.title}</h3>
              <p className="ih-sub">{preset.sub}</p>
              <div className="ih-actions">
                <a className="btn btn-dark" href="/company/contact-us/">
                  Book Discovery Call <span className="arr" aria-hidden="true">→</span>
                </a>
                <a className="uik-link-under" href="#hero-option-b">
                  See deliverables ↓
                </a>
              </div>
            </div>

            <aside className="ih-a-rail" aria-label="Engineering scope summary">
              <span className="ih-pane" style={{ background: preset.hex }} aria-hidden="true" />
              <div className="ih-rail-inner">
                <div className="ih-rail-row">
                  <span>TYPICAL TIMELINE</span>
                  <strong>{preset.timeline}</strong>
                </div>
                <div className="ih-rail-row">
                  <span>CORE DELIVERABLES</span>
                  <strong>{preset.deliverables}</strong>
                </div>
                <div className="ih-rail-row">
                  <span>CODE OWNERSHIP</span>
                  <strong>100% Client Repository &amp; Docs</strong>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* OPTION B: Compact Hub / Filter Bar Hero */}
      <section className="ih-wrap ih-b" id="hero-option-b">
        <div className="wrap">
          <div className="uik-concept-bar">
            <div className="uik-concept-id">
              <span className="mega-dot mega-accent-yellow" aria-hidden="true" />
              <span>Inner Hero Option B · Compact Hub / Underline Filter Hero</span>
            </div>
            <span className="uik-concept-origin">Best for Our Work, Industries, Solutions &amp; Resources hubs</span>
          </div>

          <nav className="ih-crumb" aria-label="Sample Breadcrumb">
            <a href="#ui-kit-top">Home</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Our Work</span>
          </nav>

          <div className="ih-b-top">
            <div>
              <h3 className="ih-h1">Selected Engineering Work.</h3>
            </div>
            <div className="ih-b-meta">
              <p>
                Production websites, internal operations portals, and custom mobile software shipped for teams across India and abroad.
              </p>
              <span className="ih-b-count">ACTIVE VIEW: {activeFilter.toUpperCase()}</span>
            </div>
          </div>

          <div className="ih-b-bar">
            <div className="ih-b-tabs" role="tablist" aria-label="Sample directory filter">
              {DIR_FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === filter}
                  className={`ih-b-tab${activeFilter === filter ? ' is-active' : ''}`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
            <a className="uik-link-under" href="/company/contact-us/">
              Discuss a project →
            </a>
          </div>
        </div>
      </section>

      {/* OPTION C: Deep Leaf / Case Study Outcome Header */}
      <section className="ih-wrap ih-c" id="hero-option-c">
        <div className="wrap">
          <div className="uik-concept-bar">
            <div className="uik-concept-id">
              <span className="mega-dot mega-accent-peri" aria-hidden="true" />
              <span>Inner Hero Option C · Deep Story / Leaf Outcome Header</span>
            </div>
            <span className="uik-concept-origin">Best for child capability pages, Case Studies &amp; technical deep-dives</span>
          </div>

          <div className="ih-c-meta-top">
            <nav className="ih-crumb" style={{ marginBottom: 0 }} aria-label="Sample Breadcrumb">
              <a href="#ui-kit-top">Home</a>
              <span aria-hidden="true">/</span>
              <a href="#hero-option-b">Our Work</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Case Study</span>
            </nav>
            <div className="ih-c-pills">
              <span>CUSTOM SOFTWARE</span>
              <span>LOGISTICS OPERATIONS</span>
              <span>6-WEEK DELIVERY</span>
            </div>
          </div>

          <h3 className="ih-c-title">
            Unifying six disconnected dispatch spreadsheets into a live multi-branch operations dashboard.
          </h3>

          <div className="ih-c-strip">
            <div className="ih-c-cell">
              <span className="ih-c-cell-kicker">01 · CHALLENGE</span>
              <p>Manual daily handoffs between sales, billing, and regional fleet coordinators caused booking delays.</p>
            </div>
            <div className="ih-c-cell">
              <span className="ih-c-cell-kicker">02 · SYSTEM ENGINEERED</span>
              <p>Role-based web portal, structured database schema, automated invoice triggers &amp; REST webhooks.</p>
            </div>
            <div className="ih-c-cell">
              <span className="ih-c-cell-kicker">03 · MEASURED OUTCOME</span>
              <p>Zero duplicate entry across branches and real-time visibility from enquiry to final delivery.</p>
            </div>
          </div>
        </div>
      </section>

      {/* OPTION D: Editorial Company / Approach Contrast Split */}
      <section className="ih-wrap ih-d" id="hero-option-d">
        <div className="wrap">
          <div className="uik-concept-bar" style={{ borderColor: 'rgba(255,255,255,0.14)' }}>
            <div className="uik-concept-id" style={{ color: '#fff' }}>
              <span className="mega-dot mega-accent-mint" aria-hidden="true" />
              <span>Inner Hero Option D · Graphite Editorial Split with Key Facts</span>
            </div>
            <span className="uik-concept-origin" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Best for Company, About Us, Our Approach &amp; Global Development pages
            </span>
          </div>

          <nav className="ih-crumb ih-crumb--dark" aria-label="Sample Breadcrumb">
            <a href="#ui-kit-top">Home</a>
            <span aria-hidden="true">/</span>
            <a href="#hero-option-d">Company</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Our Approach</span>
          </nav>

          <div className="ih-d-grid">
            <div className="ih-d-left">
              <span className="label" style={{ color: 'rgba(255,255,255,0.56)' }}>ABOUT DIGITELIXX STUDIO</span>
              <h3 className="ih-d-title">Small senior engineering teams focused on software built to last.</h3>
              <div className="ih-actions">
                <a className="btn uik-btn-light" href="/company/contact-us/">
                  Meet the studio <span className="arr" aria-hidden="true">→</span>
                </a>
                <a className="mega-spot-link" href="/company/our-process/" style={{ '--tab-accent': 'var(--c-mint)' } as React.CSSProperties}>
                  See our delivery process
                </a>
              </div>
            </div>

            <div className="ih-d-facts">
              <div className="ih-d-fact">
                <span className="mega-dot mega-accent-yellow" aria-hidden="true" />
                <div>
                  <strong>Malad West, Mumbai HQ</strong>
                  <span>Serving ambitious businesses across India, UAE &amp; global timezones cleanly.</span>
                </div>
              </div>
              <div className="ih-d-fact">
                <span className="mega-dot mega-accent-sky" aria-hidden="true" />
                <div>
                  <strong>Direct Engineer Access</strong>
                  <span>Weekly staging demos and scoping conversations directly with product builders.</span>
                </div>
              </div>
              <div className="ih-d-fact">
                <span className="mega-dot mega-accent-mint" aria-hidden="true" />
                <div>
                  <strong>100% Ownership &amp; Zero Lock-in</strong>
                  <span>Clean TypeScript &amp; Astro repositories handed over cleanly under your accounts.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
