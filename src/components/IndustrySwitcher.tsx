import { useState } from 'react';
import { INDUSTRY_SECTORS } from '../data/industries';

export default function IndustrySwitcher() {
  const [activeId, setActiveId] = useState(INDUSTRY_SECTORS[0].id);
  const current = INDUSTRY_SECTORS.find((s) => s.id === activeId) ?? INDUSTRY_SECTORS[0];

  return (
    <div className="ind-switch-wrap reveal in">
      <div className="ind-tabs" role="tablist" aria-label="Select an industry sector">
        {INDUSTRY_SECTORS.map((sector) => {
          const active = sector.id === current.id;
          return (
            <button
              key={sector.id}
              type="button"
              role="tab"
              id={`tab-${sector.id}`}
              aria-selected={active}
              aria-controls="industry-detail-panel"
              className={`ind-tab${active ? ' is-active' : ''}`}
              onClick={() => setActiveId(sector.id)}
            >
              <span className="ind-tab-num">{sector.num}</span>
              <span>{sector.title}</span>
            </button>
          );
        })}
      </div>

      <div
        id="industry-detail-panel"
        role="tabpanel"
        aria-labelledby={`tab-${current.id}`}
        className="ind-panel"
      >
        <div className="ind-panel-col">
          <span className="ind-panel-kicker">01 · OPERATIONAL BOTTLENECK</span>
          <p>{current.bottleneck}</p>
        </div>

        <div className="ind-panel-col">
          <span className="ind-panel-kicker">02 · WHAT WE ENGINEER</span>
          <ul className="ind-panel-list">
            {current.systems.map((sys) => (
              <li key={sys}>{sys}</li>
            ))}
          </ul>
        </div>

        <div className="ind-panel-col ind-panel-col--action">
          <span className="ind-panel-kicker">03 · RELEVANT PROOF &amp; NEXT STEP</span>
          <a href={current.proofHref} className="ind-link">
            {current.proofLabel}
          </a>
          <a href={current.href} className="ind-sublink">
            Open {current.title} overview →
          </a>
        </div>
      </div>
    </div>
  );
}
