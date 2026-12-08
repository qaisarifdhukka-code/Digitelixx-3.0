import { useState } from 'react';
import { SITE } from '../config/site';

interface DeliveryHub {
  id: string;
  label: string;
  region: string;
  address: string;
  detail: string;
  accent: string;
}

const DELIVERY_HUBS: DeliveryHub[] = [
  {
    id: 'mumbai',
    label: 'Mumbai Engineering Studio',
    region: 'India HQ · IST (UTC+05:30)',
    address: 'Mumbai, Maharashtra, India',
    detail: 'Founded in 2024 by a leadership team with decades of experience in technology delivery, cloud architecture, design, and business strategy.',
    accent: 'var(--c-yellow)',
  },
  {
    id: 'apac',
    label: 'APAC & ASEAN Delivery',
    region: 'Malaysia · Singapore',
    address: '20+ clients served & 8+ major projects delivered',
    detail: 'Custom enterprise platforms, AI-powered automation, e-commerce solutions, and custom dashboards built for measurable growth.',
    accent: 'var(--c-sky)',
  },
  {
    id: 'global',
    label: 'USA & UK Partnerships',
    region: 'USA · UK · 5 Countries',
    address: 'India, USA, UK, Malaysia, Singapore',
    detail: 'Secure by design, built for the long term, with full client control over code, databases, and cloud accounts.',
    accent: 'var(--c-peri)',
  },
];

export default function CompanyCoverageSwitcher() {
  const [activeId, setActiveId] = useState(DELIVERY_HUBS[0].id);
  const current = DELIVERY_HUBS.find((h) => h.id === activeId) ?? DELIVERY_HUBS[0];

  return (
    <div className="co-cov-grid">
      <div className="co-cov-stage reveal in">
        <div className="co-cov-pin">
          <span className="co-cov-pulse" aria-hidden="true" />
          <span>{current.region}</span>
        </div>

        <div className="co-cov-active" style={{ borderLeftColor: current.accent }}>
          <strong>{current.label}</strong>
          <span className="co-cov-addr">{current.address}</span>
          <p>{current.detail}</p>
        </div>

        <div className="co-cov-meta">
          <span>DIRECT STUDIO LINE</span>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
      </div>

      <div className="co-cov-controls reveal in" style={{ '--dl': '0.1s' } as React.CSSProperties}>
        <span className="label">WHERE WE COLLABORATE</span>
        <h2>Rooted in Mumbai, built for global delivery.</h2>

        <div className="co-cov-list" role="tablist" aria-label="Choose collaboration region">
          {DELIVERY_HUBS.map((hub) => {
            const isSelected = hub.id === activeId;
            return (
              <button
                key={hub.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`co-cov-btn${isSelected ? ' is-active' : ''}`}
                onClick={() => setActiveId(hub.id)}
              >
                <span>{hub.label}</span>
                <span className="arr" aria-hidden="true">→</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
