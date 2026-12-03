import { useState } from 'react';

/* ---------- Concept 15: Comparison Matrix Data ---------- */
type CompareKey = 'software' | 'commerce' | 'mobile';

const COMPARISONS: Record<
  CompareKey,
  {
    label: string;
    leftHead: string;
    rightHead: string;
    rows: { factor: string; leftVal: string; rightVal: string }[];
  }
> = {
  software: {
    label: 'Custom Software vs Off-the-Shelf SaaS',
    leftHead: 'Patched SaaS + Spreadsheets',
    rightHead: 'Digitelixx Custom Software',
    rows: [
      {
        factor: 'Workflow Fit',
        leftVal: 'Team bends daily operations around rigid software menus',
        rightVal: 'Engineered cleanly around exact approvals, roles & GST/billing rules',
      },
      {
        factor: 'Per-Seat Cost',
        leftVal: 'Recurring per-user subscription fees escalate as headcount grows',
        rightVal: 'Zero per-seat tax — one platform owned cleanly across all branches',
      },
      {
        factor: 'Data Consolidation',
        leftVal: 'Fragmented CSV exports between sales, warehouse, and accounts',
        rightVal: 'Single unified database with real-time REST APIs & role dashboards',
      },
      {
        factor: 'Code Ownership',
        leftVal: 'Locked inside vendor servers & proprietary formats',
        rightVal: '100% repository & database ownership under your company account',
      },
    ],
  },
  commerce: {
    label: 'Custom Storefront vs Standard Theme',
    leftHead: 'Heavy Prebuilt Theme',
    rightHead: 'Custom Engineered Storefront',
    rows: [
      {
        factor: 'Page Speed',
        leftVal: 'Bloated scripts & overlapping apps slow mobile checkout (3–5s+)',
        rightVal: 'Static-first edge architecture loads product pages under 0.8s',
      },
      {
        factor: 'Catalog & Pricing Logic',
        leftVal: 'Requires fragile workarounds for B2B tiers or bulk rules',
        rightVal: 'Native support for custom bundles, tier pricing & regional tax rules',
      },
      {
        factor: 'ERP & Stock Sync',
        leftVal: 'Manual spreadsheet reconciliation or delayed third-party syncs',
        rightVal: 'Direct webhooks syncing warehouse, courier & payment gateways live',
      },
    ],
  },
  mobile: {
    label: 'Cross-Platform vs Pure Native',
    leftHead: 'Dual Siloed Native Builds',
    rightHead: 'Shared Cross-Platform + Native Modules',
    rows: [
      {
        factor: 'Release Velocity',
        leftVal: 'Two separate codebases slow down feature parity between iOS & Android',
        rightVal: 'Shared core codebase ships unified releases to both stores cleanly',
      },
      {
        factor: 'Maintenance Budget',
        leftVal: 'Double QA & engineering effort for every workflow update',
        rightVal: 'Single cohesive team maintaining shared UI, state & API layer',
      },
      {
        factor: 'Device Capabilities',
        leftVal: 'Full device APIs out of the box',
        rightVal: 'Direct native bridges whenever offline sync, GPS, or camera access is required',
      },
    ],
  },
};

/* ---------- Concept 18: Interactive Scope Estimator Data ---------- */
type DisciplineId = 'website' | 'software' | 'mobile' | 'ecommerce';
type ScaleId = 'mvp' | 'growth' | 'enterprise';

const EST_DISCIPLINES: { id: DisciplineId; label: string; baseWeeks: number; deliverables: string[] }[] = [
  {
    id: 'website',
    label: 'Website / Web Platform',
    baseWeeks: 3,
    deliverables: ['0-Box Custom UI Architecture', 'Responsive Astro/React Build', 'SEO & Schema Foundation', 'Edge Deploy'],
  },
  {
    id: 'software',
    label: 'Custom Software / CRM / ERP',
    baseWeeks: 6,
    deliverables: ['Database Schema & Role Auth', 'Multi-Role Operations Portal', 'Automated Workflow Rules', 'Audit Logs & Exports'],
  },
  {
    id: 'mobile',
    label: 'Mobile App (iOS & Android)',
    baseWeeks: 6,
    deliverables: ['Shared iOS/Android App', 'Secure Token Authentication', 'Offline-Safe Sync Layer', 'Store Submission Support'],
  },
  {
    id: 'ecommerce',
    label: 'Ecommerce / Marketplace',
    baseWeeks: 4,
    deliverables: ['High-Speed Catalog & Filters', 'Custom Cart & Checkout Flow', 'Order & Inventory Management', 'Payment Gateway Integration'],
  },
];

const EST_SCALES: { id: ScaleId; label: string; extraWeeks: number; team: string }[] = [
  { id: 'mvp', label: 'Focused Launch / MVP', extraWeeks: 0, team: '2 Senior Engineers + UI Lead' },
  { id: 'growth', label: 'Multi-Module Growth Build', extraWeeks: 3, team: '3 Engineers + QA + Lead Architect' },
  { id: 'enterprise', label: 'Multi-Branch / High-Scale System', extraWeeks: 6, team: 'Dedicated Squad (4–5 Builders)' },
];

const EST_INTEGRATIONS = [
  { id: 'payments', label: 'Payments & Subscriptions (Razorpay / Stripe)', extraWeeks: 1 },
  { id: 'erp', label: 'Accounting / ERP / Inventory Webhooks', extraWeeks: 2 },
  { id: 'whatsapp', label: 'WhatsApp / Email Notifications & OTP', extraWeeks: 1 },
  { id: 'analytics', label: 'Custom Admin Reporting & Exports', extraWeeks: 1 },
];

export default function UiKitCommercialModules() {
  const [compareTab, setCompareTab] = useState<CompareKey>('software');
  const [discipline, setDiscipline] = useState<DisciplineId>('software');
  const [scale, setScale] = useState<ScaleId>('growth');
  const [integrations, setIntegrations] = useState<string[]>(['payments', 'whatsapp']);

  const toggleIntegration = (id: string) => {
    setIntegrations((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const activeCompare = COMPARISONS[compareTab];
  const selDisc = EST_DISCIPLINES.find((d) => d.id === discipline) ?? EST_DISCIPLINES[0];
  const selScale = EST_SCALES.find((s) => s.id === scale) ?? EST_SCALES[0];
  const integrationWeeks = integrations.reduce((sum, id) => {
    const found = EST_INTEGRATIONS.find((x) => x.id === id);
    return sum + (found ? found.extraWeeks : 0);
  }, 0);

  const minWeeks = selDisc.baseWeeks + selScale.extraWeeks + integrationWeeks;
  const maxWeeks = minWeeks + 2;

  const estimatorSummaryParam = encodeURIComponent(
    `${selDisc.label} (${selScale.label}, ${minWeeks}-${maxWeeks} weeks target)`,
  );

  return (
    <div id="commercial-modules">
      {/* CONCEPT 13: Engagement & Scoping Models */}
      <section className="uik-band uik-band--paper" id="concept-13">
        <div className="wrap">
          <div className="uik-concept-bar">
            <div className="uik-concept-id">
              <span className="mega-dot mega-accent-yellow" aria-hidden="true" />
              <span>Concept 13 · Engagement &amp; Scoping Models (Zero-Box Tiers)</span>
            </div>
            <span className="uik-concept-origin">Best for Services, Global Development &amp; Commercial clarity</span>
          </div>

          <div className="sec-head uik-band-head">
            <div>
              <span className="label">ENGAGEMENT MODELS</span>
              <h3>Structured ways to build together.</h3>
            </div>
            <span className="uik-meta-note">Fixed Milestones · Dedicated Team · Architecture Sprint</span>
          </div>

          <div className="cm-tiers">
            <article className="cm-tier">
              <div className="cm-tier-top">
                <span className="mega-dot mega-accent-yellow" aria-hidden="true" />
                <span className="cm-tier-kicker">01 · DEFINED SCOPE</span>
              </div>
              <h4>Fixed-Milestone Build</h4>
              <p className="cm-tier-fit">Best for websites, custom storefronts, MVPs, and clearly scoped portals.</p>
              <ul className="cm-tier-list">
                <li>→ Fixed deliverable schedule &amp; phased billing</li>
                <li>→ Weekly staging reviews in browser</li>
                <li>→ Full code &amp; deployment ownership</li>
              </ul>
              <a className="cm-tier-cta" href="/company/contact-us/">Request fixed quote →</a>
            </article>

            <article className="cm-tier is-featured">
              <div className="cm-tier-top">
                <span className="mega-dot mega-accent-sky" aria-hidden="true" />
                <span className="cm-tier-kicker">02 · PRODUCT EVOLUTION</span>
              </div>
              <h4>Dedicated Engineering Squad</h4>
              <p className="cm-tier-fit">Best for SaaS platforms, growing ERP/CRM cores, and ongoing roadmaps.</p>
              <ul className="cm-tier-list">
                <li>→ Embedded senior builders &amp; UI lead</li>
                <li>→ Flexible weekly sprint prioritization</li>
                <li>→ Direct Slack / standup communication</li>
              </ul>
              <a className="cm-tier-cta" href="/global-development/dedicated-development-team/">Build your team →</a>
            </article>

            <article className="cm-tier">
              <div className="cm-tier-top">
                <span className="mega-dot mega-accent-peri" aria-hidden="true" />
                <span className="cm-tier-kicker">03 · 10-DAY CLARITY</span>
              </div>
              <h4>Discovery &amp; Architecture Sprint</h4>
              <p className="cm-tier-fit">Best when replacing legacy systems before committing to full implementation.</p>
              <ul className="cm-tier-list">
                <li>→ Database schema &amp; API integration map</li>
                <li>→ Clickable UI prototypes &amp; UX audit</li>
                <li>→ Realistic build cost &amp; timeline plan</li>
              </ul>
              <a className="cm-tier-cta" href="/company/contact-us/">Book discovery sprint →</a>
            </article>
          </div>
        </div>
      </section>

      {/* CONCEPT 14: Before -> After Operational Transformation */}
      <section className="uik-band uik-band--canvas" id="concept-14">
        <div className="wrap">
          <div className="uik-concept-bar">
            <div className="uik-concept-id">
              <span className="mega-dot mega-accent-mint" aria-hidden="true" />
              <span>Concept 14 · Before → After Workflow Transformation Strip</span>
            </div>
            <span className="uik-concept-origin">Best for Custom Software, Website Redesign &amp; ERP/CRM Solutions</span>
          </div>

          <div className="cm-ba-grid">
            <div className="cm-ba-col cm-ba-before">
              <span className="label">BEFORE · OPERATIONAL FRICTION</span>
              <h4>What slows growing teams down</h4>
              <ul>
                <li>✕ Enquiries scattered across WhatsApp chats, emails &amp; spreadsheets</li>
                <li>✕ Manual invoice &amp; status copy-pasting across branches</li>
                <li>✕ Slow template websites dropping mobile leads before load completes</li>
                <li>✕ Zero real-time visibility for founders or department heads</li>
              </ul>
            </div>

            <div className="cm-ba-col cm-ba-after">
              <span className="label" style={{ color: 'var(--orange)' }}>AFTER · DIGITELIXX SYSTEM</span>
              <h4>Engineered clarity in one place</h4>
              <ul>
                <li>→ Structured web intake flowing straight into role-based dashboards</li>
                <li>→ Automated PDF invoices, notifications, and live payment webhooks</li>
                <li>→ Sub-second static-first frontend across mobile and desktop</li>
                <li>→ Live operational reporting built directly around your team&apos;s workflow</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CONCEPT 15: Interactive Technical Comparison Matrix */}
      <section className="uik-band uik-band--paper" id="concept-15">
        <div className="wrap">
          <div className="uik-concept-bar">
            <div className="uik-concept-id">
              <span className="mega-dot mega-accent-peri" aria-hidden="true" />
              <span>Concept 15 · Technical Decision Comparison Matrix</span>
            </div>
            <span className="uik-concept-origin">Best for Technology Comparisons, Ecommerce &amp; Software Buyer Guides</span>
          </div>

          <div className="c10-tabs" style={{ marginBottom: '22px' }}>
            <div className="c10-tab-list" role="tablist" aria-label="Choose comparison scenario">
              {(Object.keys(COMPARISONS) as CompareKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={compareTab === key}
                  className={`c10-tab${compareTab === key ? ' is-active' : ''}`}
                  onClick={() => setCompareTab(key)}
                >
                  {COMPARISONS[key].label}
                </button>
              ))}
            </div>
          </div>

          <div className="cm-matrix-scroll">
            <table className="cm-matrix">
              <thead>
                <tr>
                  <th>Evaluation Criterion</th>
                  <th>{activeCompare.leftHead}</th>
                  <th className="is-win">{activeCompare.rightHead}</th>
                </tr>
              </thead>
              <tbody>
                {activeCompare.rows.map((row) => (
                  <tr key={row.factor}>
                    <td><strong>{row.factor}</strong></td>
                    <td className="is-muted">{row.leftVal}</td>
                    <td className="is-win-cell">→ {row.rightVal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CONCEPT 16: Hub Child-Directory Index */}
      <section className="uik-band uik-band--canvas" id="concept-16">
        <div className="wrap">
          <div className="uik-concept-bar">
            <div className="uik-concept-id">
              <span className="mega-dot mega-accent-sky" aria-hidden="true" />
              <span>Concept 16 · Compact Hub Child-Directory Index (01 → 06)</span>
            </div>
            <span className="uik-concept-origin">Links parent hubs cleanly down into specialized child pages (0-Box)</span>
          </div>

          <div className="sec-head uik-band-head">
            <div>
              <span className="label">SPECIALIZED CAPABILITIES UNDER THIS HUB</span>
              <h3>Explore Website Development Scopes.</h3>
            </div>
            <a className="uik-link-under" href="/website-development/">Open full hub →</a>
          </div>

          <div className="cm-dir-grid">
            {[
              { n: '01', t: 'Custom Website Development', d: 'Bespoke responsive brand sites authored cleanly around your positioning.', href: '/website-development/custom-website-development/' },
              { n: '02', t: 'Corporate Website Development', d: 'Structured multi-page architecture for enterprise & B2B teams.', href: '/website-development/corporate-website-development/' },
              { n: '03', t: 'Business Website Development', d: 'Conversion-ready sites with clean WhatsApp, calendar & lead flows.', href: '/website-development/business-website-development/' },
              { n: '04', t: 'Web Application Development', d: 'Browser portals, dashboards & interactive tools built in React/TypeScript.', href: '/website-development/web-application-development/' },
              { n: '05', t: 'Website Redesign', d: 'Upgrade legacy templates to sub-second Digitelixx UI standards.', href: '/website-development/website-redesign/' },
              { n: '06', t: 'Website Development Cost', d: 'Transparent pricing factors, timeline windows & scoping breakdowns.', href: '/website-development/website-development-cost/' },
            ].map((item) => (
              <a className="cm-dir-item" href={item.href} key={item.n}>
                <span className="cm-dir-num">{item.n}</span>
                <div>
                  <strong>→ {item.t}</strong>
                  <p>{item.d}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CONCEPT 17: Pre-Footer Conversion Banners (3 Variations) */}
      <section className="uik-band uik-band--paper" id="concept-17">
        <div className="wrap">
          <div className="uik-concept-bar">
            <div className="uik-concept-id">
              <span className="mega-dot mega-accent-yellow" aria-hidden="true" />
              <span>Concept 17 · Pre-Footer Closing CTA Strips (3 Situations)</span>
            </div>
            <span className="uik-concept-origin">Compact responsive closing sections sitting directly above Footer</span>
          </div>

          <div className="cm-cta-stack">
            {/* Variant 1: Charcoal + Amber Diagonal Slice */}
            <div className="cm-cta-banner cm-cta--dark">
              <div className="cm-cta-accent" aria-hidden="true" />
              <div className="cm-cta-copy">
                <span className="label" style={{ color: 'rgba(255,255,255,0.6)' }}>VARIANT A · CHARCOAL &amp; AMBER CONVERSION</span>
                <h4>Ready to replace spreadsheets or launch cleanly?</h4>
              </div>
              <a className="btn uik-btn-light" href="/company/contact-us/">
                Book Discovery Call <span className="arr" aria-hidden="true">→</span>
              </a>
            </div>

            {/* Variant 2: Warm-to-Cool Pastel Horizon */}
            <div className="cm-cta-banner cm-cta--wash">
              <div className="cm-cta-copy">
                <span className="label">VARIANT B · PASTEL HORIZON SCOPING STRIP</span>
                <h4>Get an honest timeline &amp; stack recommendation in 30 minutes.</h4>
              </div>
              <a className="btn btn-dark" href="/company/contact-us/">
                Schedule Free Call <span className="arr" aria-hidden="true">→</span>
              </a>
            </div>

            {/* Variant 3: Light Hatch Architectural Utility */}
            <div className="cm-cta-banner cm-cta--hatch">
              <div className="cm-cta-copy">
                <span className="label">VARIANT C · TECHNICAL AUDIT &amp; GUIDE STRIP</span>
                <h4>Want a second engineering opinion on your existing system?</h4>
              </div>
              <a className="uik-link-under" href="/company/contact-us/">
                Request Technical Review →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CONCEPT 18: Interactive 0-Box Project Scope Estimator */}
      <section className="uik-band uik-band--canvas" id="concept-18">
        <div className="wrap">
          <div className="uik-concept-bar">
            <div className="uik-concept-id">
              <span className="mega-dot mega-accent-pink" aria-hidden="true" />
              <span>Concept 18 · Interactive 0-Box Scope &amp; Timeline Estimator</span>
            </div>
            <span className="uik-concept-origin">Built for Website Cost, Software Cost &amp; App Cost SEO pages</span>
          </div>

          <div className="cm-est-grid">
            <div className="cm-est-controls">
              <div className="cm-est-group">
                <span className="uik-sub-label">01 · What Are You Building?</span>
                <div className="cm-est-choices">
                  {EST_DISCIPLINES.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      className={`cm-est-opt${discipline === d.id ? ' is-selected' : ''}`}
                      onClick={() => setDiscipline(d.id)}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="cm-est-group">
                <span className="uik-sub-label">02 · Project Complexity</span>
                <div className="cm-est-choices">
                  {EST_SCALES.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      className={`cm-est-opt${scale === s.id ? ' is-selected' : ''}`}
                      onClick={() => setScale(s.id)}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="cm-est-group">
                <span className="uik-sub-label">03 · Connected Integrations (Optional)</span>
                <div className="cm-est-checks">
                  {EST_INTEGRATIONS.map((item) => {
                    const checked = integrations.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={checked}
                        className={`cm-est-check${checked ? ' is-checked' : ''}`}
                        onClick={() => toggleIntegration(item.id)}
                      >
                        <span className="cm-est-mark" aria-hidden="true">{checked ? '✓' : '+'}</span>
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <aside className="cm-est-output" aria-label="Indicative scoping summary">
              <span className="label" style={{ color: 'var(--orange)' }}>INDICATIVE ENGINEERING SCOPE</span>
              <div className="cm-est-window">
                <strong>{minWeeks}–{maxWeeks} Weeks</strong>
                <span>Estimated delivery window ({selScale.team})</span>
              </div>

              <div className="cm-est-deliv">
                <span className="uik-sub-label" style={{ marginBottom: '10px' }}>Included Core Deliverables</span>
                <ul>
                  {selDisc.deliverables.map((del) => (
                    <li key={del}>→ {del}</li>
                  ))}
                  {integrations.length > 0 && (
                    <li>→ {integrations.length} Custom Integration Pipeline{integrations.length > 1 ? 's' : ''}</li>
                  )}
                </ul>
              </div>

              <div className="cm-est-foot">
                <a className="btn btn-dark" href={`/company/contact-us/?scope=${estimatorSummaryParam}`}>
                  Carry Scope to Discovery Call <span className="arr" aria-hidden="true">→</span>
                </a>
                <p>No automated AI guesswork — exact milestone quote confirmed on call.</p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
