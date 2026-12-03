import { useState } from 'react';

type PreviewMode = 'full' | 'compact' | 'mobile';
type HorizonTone = 'yellow' | 'sky' | 'peri' | 'mint' | 'pink';

interface BackgroundSpec {
  id: string;
  num: string;
  name: string;
  variant: string;
  situations: string;
  mobileBehavior: string;
  dark?: boolean;
  sampleTitle: string;
  sampleMeta: string;
}

const BACKGROUNDS: BackgroundSpec[] = [
  {
    id: 'bg-01',
    num: '01',
    name: 'Classic Floating Glass Panes + Pastel Mesh',
    variant: 'glass-mesh',
    situations: 'Main Homepage Hero · Key Flagship Landing Pages',
    mobileBehavior: 'Reduces 4 drifting panes to 3 subtle edge panes so mobile H1 stays effortless to read.',
    sampleTitle: 'Build digital products that click and deliver on time.',
    sampleMeta: 'MAIN HERO · RADIAL MESH + PARALLAX GLASS',
  },
  {
    id: 'bg-02',
    num: '02',
    name: 'Sweeping Diagonal Light Beams',
    variant: 'light-beams',
    situations: 'Service Hubs · Software Engineering & Modernization Heroes',
    mobileBehavior: 'Anchors translucent beam geometry cleanly to the top-right corner below header height.',
    sampleTitle: 'Custom software engineered around live workflows.',
    sampleMeta: 'DIRECTIONAL SHARDS · RIGHT-WEIGHTED DEPTH',
  },
  {
    id: 'bg-03',
    num: '03',
    name: 'Architectural Blueprint Coordinate Grid',
    variant: 'blueprint-grid',
    situations: 'API Docs · Integrations · Technology Stack & Spec Sections',
    mobileBehavior: 'Scales grid lines cleanly with radial edge masking so small bands stay crisp, never noisy.',
    sampleTitle: 'Documented APIs & predictable data models.',
    sampleMeta: 'HAIRLINE GRID · MASKED COORDINATE SYSTEM',
  },
  {
    id: 'bg-04',
    num: '04',
    name: 'Discipline Horizon Tint + Edge Prism',
    variant: 'horizon-aura',
    situations: 'Category Inner Pages (Matched to Navbar Pastel Accent)',
    mobileBehavior: 'Collapses prism into a clean top-corner geometric shard in compact banners and mobile.',
    sampleTitle: 'Websites, portals & platforms built cleanly.',
    sampleMeta: 'DISCIPLINE CONTINUITY · AMBER / SKY / PERI / MINT / PINK',
  },
  {
    id: 'bg-05',
    num: '05',
    name: 'Monolith Stepped Facets',
    variant: 'stepped-facets',
    situations: 'Case Studies · Metrics Strips · Outcomes Showcases',
    mobileBehavior: 'Compact horizontal plane shift keeping large KPI typography unobstructed on 375px screens.',
    sampleTitle: '40% faster delivery cycles across core modules.',
    sampleMeta: 'ARCHITECTURAL FACETS · PAPER DEPTH',
  },
  {
    id: 'bg-06',
    num: '06',
    name: 'Graphite (#3B3E46) Ruled Facets (Zero Glow Blobs)',
    variant: 'dark-nocturnal',
    situations: 'Company Approach · Expertise Lists · Dark Contrast Banners',
    mobileBehavior: 'Sharp angled dark glass panes + crisp column rules with high-contrast white type.',
    dark: true,
    sampleTitle: 'Small senior teams focused on software built to last.',
    sampleMeta: 'DARK SURFACE · SHARP GRAPHITE PLANES + HAIRLINES',
  },
  {
    id: 'bg-07',
    num: '07',
    name: 'Split Warm-to-Cool Horizon Wash',
    variant: 'split-wash',
    situations: 'Small CTA Strips · Quote Bands · Newsletter & Conversion Dividers',
    mobileBehavior: 'Flows vertically top-to-bottom cleanly on 375px and small horizontal sections.',
    sampleTitle: 'Ready to scope your next build without lock-in?',
    sampleMeta: 'SMALL SECTION · CONVERSION & QUOTE WASH',
  },
  {
    id: 'bg-08',
    num: '08',
    name: 'Drafting Registration Grid + Corner Ticks',
    variant: 'dot-matrix',
    situations: 'FAQ Headers · Filter Bars · Leaf Sub-Pages & Mobile Strips',
    mobileBehavior: 'Pure Swiss crosshair registration marks & edge ticks tailored for compact 140px–220px strips.',
    sampleTitle: 'Answers on timelines, stack ownership & pricing.',
    sampleMeta: 'COMPACT UTILITY · REGISTRATION GRID + PRECISION TICKS',
  },
  {
    id: 'bg-09',
    num: '09',
    name: 'Swiss Structural Column Ledger',
    variant: 'column-ledger',
    situations: 'About Us · Pricing Frameworks · Multi-Column Feature Grids',
    mobileBehavior: '4 structural hairlines desktop -> 2 clean columns mobile with subtle single-track amber tint.',
    sampleTitle: 'Transparent milestones, zero hidden retainers.',
    sampleMeta: 'EDITORIAL LEDGER · FULL-HEIGHT HAIRLINE COLUMNS',
  },
  {
    id: 'bg-10',
    num: '10',
    name: 'Duotone Knife-Cut Horizon (#3B3E46 / Chalk)',
    variant: 'duotone-cut',
    situations: 'High-Contrast Proof Sections · Discovery CTAs · Mid-Page Anchors',
    mobileBehavior: 'Transitions from crisp diagonal desktop split into stacked 60/40 horizontal split on mobile.',
    sampleTitle: 'Senior engineering clarity from day one.',
    sampleMeta: 'RAZOR DUOTONE SPLIT · HIGH CONTRAST',
  },
  {
    id: 'bg-11',
    num: '11',
    name: '45° Fine Drafting Hatch Wedge (Small Band Specialist)',
    variant: 'drafting-hatch',
    situations: 'Announcement Strips · Process Kickers · Small Horizontal Separators',
    mobileBehavior: 'Keeps hairline diagonal hatch pinned neatly to the right edge so small headlines pop cleanly.',
    sampleTitle: 'Weekly sprint builds shipped straight to staging.',
    sampleMeta: 'TACTILE PRINT TEXTURE · FINE 45° HATCH',
  },
  {
    id: 'bg-12',
    num: '12',
    name: 'Dual-Pastel Crisp Corner Wedges',
    variant: 'corner-wedges',
    situations: 'Website Development · Storefront & Creative Studio Subpages',
    mobileBehavior: 'Scales twin angled amber + periwinkle wedges cleanly to top-right on 375px viewports.',
    sampleTitle: 'Bespoke brand websites built to load under 0.8s.',
    sampleMeta: 'DUAL WEDGE · SHARP GEOMETRIC ACCENT',
  },
  {
    id: 'bg-13',
    num: '13',
    name: 'Terraced Elevation Paper Sheets (Zero Shadow)',
    variant: 'terraced-sheets',
    situations: 'ERP / CRM Suite Heroes · Software Platforms & Multi-Role Systems',
    mobileBehavior: 'Stacks flat 1px-bordered layered sheets cleanly at top-right with zero visual clutter.',
    sampleTitle: 'Replacing six brittle sheets with one unified core.',
    sampleMeta: 'FLAT ARCHITECTURAL SHEETS · PAPER LAYER DEPTH',
  },
  {
    id: 'bg-14',
    num: '14',
    name: 'Baseline Signal Strip + Chalk Split (Mobile-First)',
    variant: 'signal-strip',
    situations: 'Nested Cost Guides · Breadcrumb Headers · Compact Mobile Sections',
    mobileBehavior: 'Ultra-clean two-tone horizontal band anchored by a 3px pastel alignment line — 100% legible anywhere.',
    sampleTitle: 'Transparent project cost & scoping breakdowns.',
    sampleMeta: 'MOBILE-FIRST UTILITY · CHALK + SIGNAL RULE',
  },
  {
    id: 'bg-15',
    num: '15',
    name: 'Kinetic Vertical Louver Slats',
    variant: 'louver-slats',
    situations: 'SaaS Launches · Speed Metrics & Performance Engineering Bands',
    mobileBehavior: 'Compresses 5 architectural louver slats neatly to the top-right edge on mobile screens.',
    sampleTitle: 'Sub-second frontend delivery across every route.',
    sampleMeta: 'ARCHITECTURAL LOUVERS · PROGRESSIVE RHYTHM',
  },
  {
    id: 'bg-16',
    num: '16',
    name: 'Graphite (#3B3E46) Drafting Planes + Amber Bracket',
    variant: 'dark-drafting',
    situations: 'Enterprise Security · Core Architecture & Principal Engineering Sections',
    mobileBehavior: 'Clean low-contrast grid rules + sharp amber registration corner across 375px and compact bands.',
    dark: true,
    sampleTitle: 'Role-based security & documented architecture.',
    sampleMeta: 'DARK BLUEPRINT · GRAPHITE PLANES + AMBER BRACKET',
  },
  {
    id: 'bg-17',
    num: '17',
    name: 'Editorial Paper Fold Seam',
    variant: 'paper-fold',
    situations: 'Client Testimonials · Case Narrative Transitions & Quote Spreads',
    mobileBehavior: 'Subtle horizontal seam fold separating light paper from neutral chalk without box outlines.',
    sampleTitle: 'Outcomes documented across production teams.',
    sampleMeta: 'TACTILE PAPER FOLD · EDITORIAL STILLNESS',
  },
  {
    id: 'bg-18',
    num: '18',
    name: 'Precision Perimeter Frame + Mint Anchor Block',
    variant: 'perimeter-frame',
    situations: 'Mobile-First Sub-Hubs · API Endpoints & Utility Tools',
    mobileBehavior: 'Corner crop ticks + single crisp geometric mint block leave 100% center clear on narrow viewports.',
    sampleTitle: 'Clean webhooks syncing ERP, CRM & payments.',
    sampleMeta: 'TECHNICAL FRAME · CORNER CROPS + MINT ANCHOR',
  },
  {
    id: 'bg-19',
    num: '19',
    name: 'High-Contrast Charcoal & Amber Conversion Split',
    variant: 'charcoal-amber',
    situations: 'Discovery Call CTAs · Scoping Banners & Action Footers',
    mobileBehavior: 'Solid #3B3E46 conversion surface grounded by a bold geometric #FFC266 amber edge strip.',
    dark: true,
    sampleTitle: 'Book a 30-minute scoping call with engineering.',
    sampleMeta: 'CONVERSION CONTRAST · CHARCOAL + AMBER SLICE',
  },
  {
    id: 'bg-20',
    num: '20',
    name: 'Staggered Offset Staircase Grid',
    variant: 'staircase-grid',
    situations: 'Comparison Tables · Sprint Phases & Cost Matrices',
    mobileBehavior: 'Delicate cascading top hairlines anchored cleanly at right margin for structured comparison pages.',
    sampleTitle: 'Predictable milestone sprints from discovery to launch.',
    sampleMeta: 'CASCADING RULES · STEPPED COMPARISON SURFACE',
  },
];

const HORIZON_TONES: { id: HorizonTone; label: string; hex: string }[] = [
  { id: 'yellow', label: 'Amber', hex: '#FFC266' },
  { id: 'sky', label: 'Sky', hex: '#86D2FB' },
  { id: 'peri', label: 'Peri', hex: '#A9A7F5' },
  { id: 'mint', label: 'Mint', hex: '#9EE3C7' },
  { id: 'pink', label: 'Pink', hex: '#E9B1F6' },
];

export default function UiKitBackgrounds() {
  const [mode, setMode] = useState<PreviewMode>('full');
  const [horizonTone, setHorizonTone] = useState<HorizonTone>('sky');

  return (
    <section className="uik-band uik-band--paper" id="background-systems">
      <div className="wrap">
        <div className="uik-concept-bar">
          <div className="uik-concept-id">
            <span className="mega-dot mega-accent-yellow" aria-hidden="true" />
            <span>Background &amp; Atmospheric Systems · 20 Architectural Presets</span>
          </div>

          <div className="bgk-toolbar" role="group" aria-label="Preview background responsiveness and size">
            <span className="bgk-toolbar-label">Preview Context:</span>
            <button
              type="button"
              className={`c2-surf-btn${mode === 'full' ? ' is-active' : ''}`}
              onClick={() => setMode('full')}
            >
              Desktop Hero
            </button>
            <button
              type="button"
              className={`c2-surf-btn${mode === 'compact' ? ' is-active' : ''}`}
              onClick={() => setMode('compact')}
            >
              Small Section
            </button>
            <button
              type="button"
              className={`c2-surf-btn${mode === 'mobile' ? ' is-active' : ''}`}
              onClick={() => setMode('mobile')}
            >
              Mobile (375px)
            </button>
          </div>
        </div>

        <div className="sec-head uik-band-head">
          <div>
            <span className="label">SWISS ARCHITECTURAL SURFACES · ZERO AI SLOP</span>
            <h2>20 bespoke backgrounds across desktop, small bands &amp; mobile.</h2>
          </div>
          <span className="uik-meta-note">Zero Blurry Glow Orbs · Pure Sharp Geometry &amp; Hairlines</span>
        </div>

        <div className="bgk-list">
          {BACKGROUNDS.map((bg) => (
            <article className="bgk-entry" key={bg.id} id={bg.id}>
              <div className="bgk-entry-meta">
                <div className="bgk-entry-head">
                  <span className="bgk-num">{bg.num}</span>
                  <h3>{bg.name}</h3>
                </div>
                <p className="bgk-sit">
                  <strong>Best for:</strong> {bg.situations}
                </p>
                <p className="bgk-mob">
                  <strong>Small / Mobile adaptation:</strong> {bg.mobileBehavior}
                </p>

                {bg.variant === 'horizon-aura' && (
                  <div className="bgk-tone-row" role="group" aria-label="Switch horizon accent color">
                    {HORIZON_TONES.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        className={`bgk-tone-btn${horizonTone === t.id ? ' is-active' : ''}`}
                        onClick={() => setHorizonTone(t.id)}
                      >
                        <span className="bgk-tone-dot" style={{ background: t.hex }} aria-hidden="true" />
                        {t.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className={`bgk-stage-shell is-mode-${mode}`}>
                <div
                  className={`bgk-canvas bgk-v-${bg.variant}${bg.dark ? ' is-dark' : ''} is-mode-${mode}`}
                  data-tone={bg.variant === 'horizon-aura' ? horizonTone : undefined}
                >
                  {bg.variant === 'glass-mesh' && (
                    <div className="bgk-layer" aria-hidden="true">
                      <span className="bgk-g-pane bgk-g-1" />
                      <span className="bgk-g-pane bgk-g-2" />
                      <span className="bgk-g-pane bgk-g-3" />
                      <span className="bgk-g-pane bgk-g-4" />
                    </div>
                  )}

                  {bg.variant === 'light-beams' && (
                    <div className="bgk-layer" aria-hidden="true">
                      <span className="bgk-beam bgk-beam-1" />
                      <span className="bgk-beam bgk-beam-2" />
                      <span className="bgk-beam bgk-beam-3" />
                    </div>
                  )}

                  {bg.variant === 'blueprint-grid' && (
                    <div className="bgk-layer bgk-grid-bg" aria-hidden="true">
                      <span className="bgk-grid-pin bgk-grid-pin-1" />
                      <span className="bgk-grid-pin bgk-grid-pin-2" />
                    </div>
                  )}

                  {bg.variant === 'horizon-aura' && (
                    <div className="bgk-layer" aria-hidden="true">
                      <span className="bgk-aura-glow" />
                      <span className="bgk-aura-prism" />
                    </div>
                  )}

                  {bg.variant === 'stepped-facets' && (
                    <div className="bgk-layer" aria-hidden="true">
                      <span className="bgk-facet bgk-facet-1" />
                      <span className="bgk-facet bgk-facet-2" />
                      <span className="bgk-facet bgk-facet-3" />
                    </div>
                  )}

                  {bg.variant === 'dark-nocturnal' && (
                    <div className="bgk-layer" aria-hidden="true">
                      <span className="bgk-dark-rule bgk-dark-rule-1" />
                      <span className="bgk-dark-rule bgk-dark-rule-2" />
                      <span className="bgk-dark-shard bgk-dark-shard-1" />
                      <span className="bgk-dark-shard bgk-dark-shard-2" />
                      <span className="bgk-dark-shard bgk-dark-shard-3" />
                    </div>
                  )}

                  {bg.variant === 'split-wash' && (
                    <div className="bgk-layer" aria-hidden="true">
                      <span className="bgk-split-beam" />
                    </div>
                  )}

                  {bg.variant === 'dot-matrix' && (
                    <div className="bgk-layer bgk-dots-bg" aria-hidden="true">
                      <span className="bgk-tick bgk-tick-tl" />
                      <span className="bgk-tick bgk-tick-tr" />
                    </div>
                  )}

                  {bg.variant === 'column-ledger' && (
                    <div className="bgk-layer bgk-ledger-bg" aria-hidden="true">
                      <span className="bgk-ledger-col" />
                      <span className="bgk-ledger-col" />
                      <span className="bgk-ledger-col is-tinted" />
                      <span className="bgk-ledger-col" />
                    </div>
                  )}

                  {bg.variant === 'duotone-cut' && (
                    <div className="bgk-layer" aria-hidden="true">
                      <span className="bgk-duo-dark" />
                      <span className="bgk-duo-edge" />
                    </div>
                  )}

                  {bg.variant === 'drafting-hatch' && (
                    <div className="bgk-layer" aria-hidden="true">
                      <span className="bgk-hatch-block" />
                      <span className="bgk-hatch-bar" />
                    </div>
                  )}

                  {bg.variant === 'corner-wedges' && (
                    <div className="bgk-layer" aria-hidden="true">
                      <span className="bgk-wedge bgk-wedge-back" />
                      <span className="bgk-wedge bgk-wedge-front" />
                    </div>
                  )}

                  {bg.variant === 'terraced-sheets' && (
                    <div className="bgk-layer" aria-hidden="true">
                      <span className="bgk-sheet bgk-sheet-1" />
                      <span className="bgk-sheet bgk-sheet-2" />
                      <span className="bgk-sheet bgk-sheet-3" />
                    </div>
                  )}

                  {bg.variant === 'signal-strip' && (
                    <div className="bgk-layer" aria-hidden="true">
                      <span className="bgk-sig-band" />
                      <span className="bgk-sig-line" />
                    </div>
                  )}

                  {bg.variant === 'louver-slats' && (
                    <div className="bgk-layer" aria-hidden="true">
                      <span className="bgk-louver bgk-louver-1" />
                      <span className="bgk-louver bgk-louver-2" />
                      <span className="bgk-louver bgk-louver-3" />
                      <span className="bgk-louver bgk-louver-4" />
                    </div>
                  )}

                  {bg.variant === 'dark-drafting' && (
                    <div className="bgk-layer bgk-dd-grid" aria-hidden="true">
                      <span className="bgk-dd-plane" />
                      <span className="bgk-dd-bracket" />
                    </div>
                  )}

                  {bg.variant === 'paper-fold' && (
                    <div className="bgk-layer" aria-hidden="true">
                      <span className="bgk-fold-right" />
                      <span className="bgk-fold-shadow" />
                    </div>
                  )}

                  {bg.variant === 'perimeter-frame' && (
                    <div className="bgk-layer" aria-hidden="true">
                      <span className="bgk-pf-box" />
                      <span className="bgk-pf-mint" />
                    </div>
                  )}

                  {bg.variant === 'charcoal-amber' && (
                    <div className="bgk-layer" aria-hidden="true">
                      <span className="bgk-ca-wedge" />
                      <span className="bgk-ca-ink" />
                    </div>
                  )}

                  {bg.variant === 'staircase-grid' && (
                    <div className="bgk-layer" aria-hidden="true">
                      <span className="bgk-stair bgk-stair-1" />
                      <span className="bgk-stair bgk-stair-2" />
                      <span className="bgk-stair bgk-stair-3" />
                      <span className="bgk-stair bgk-stair-4" />
                    </div>
                  )}

                  <div className="bgk-sample-content">
                    <span className="bgk-sample-kicker">{bg.sampleMeta}</span>
                    <strong className="bgk-sample-title">{bg.sampleTitle}</strong>
                    {mode !== 'compact' && (
                      <div className="bgk-sample-foot">
                        <span>{mode === 'mobile' ? '375px Mobile Viewport' : 'Full-Width Section'}</span>
                        <span className="bgk-sample-link">Explore scope →</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
