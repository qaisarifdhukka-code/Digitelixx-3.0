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
    address: 'Malad West, Mumbai, Maharashtra',
    detail: 'Core product engineering, UI architecture, custom software, websites, and mobile app delivery.',
    accent: 'var(--c-yellow)',
  },
  {
    id: 'uae',
    label: 'UAE & Middle East Desk',
    region: 'Gulf Coverage · GST (UTC+04:00)',
    address: 'Same-day synchronous collaboration window',
    detail: 'B2B portals, ecommerce storefronts, multi-city booking systems, and custom CRM/ERP builds.',
    accent: 'var(--c-sky)',
  },
  {
    id: 'global',
    label: 'Global Remote Partnerships',
    region: 'UK · Europe · North America',
    address: 'Weekly staging demos & overlapping standups',
    detail: 'Dedicated product squads, REST API integrations, and 100% client repository ownership.',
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
