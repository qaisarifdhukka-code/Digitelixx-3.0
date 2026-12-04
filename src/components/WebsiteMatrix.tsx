import { useState } from 'react';
import { WEB_ARCHITECTURE_TABS } from '../data/websiteDevelopment';

export default function WebsiteMatrix() {
  const [activeId, setActiveId] = useState(WEB_ARCHITECTURE_TABS[0].id);
  const current = WEB_ARCHITECTURE_TABS.find((t) => t.id === activeId) ?? WEB_ARCHITECTURE_TABS[0];

  return (
    <div className="wd-matrix-wrap reveal in">
      <div className="wd-tabs" role="tablist" aria-label="Website architecture types">
        {WEB_ARCHITECTURE_TABS.map((tab) => {
          const active = tab.id === current.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`wd-tab-${tab.id}`}
              aria-selected={active}
              aria-controls="wd-matrix-panel"
              className={`wd-tab${active ? ' is-active' : ''}`}
              onClick={() => setActiveId(tab.id)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        id="wd-matrix-panel"
        role="tabpanel"
        aria-labelledby={`wd-tab-${current.id}`}
        className="wd-panel"
      >
        <p className="wd-panel-summary">{current.summary}</p>
        <dl className="wd-spec-table">
          {current.rows.map((row) => (
            <div key={row.attribute} className="wd-spec-row">
              <dt>{row.attribute}</dt>
              <dd>{row.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
