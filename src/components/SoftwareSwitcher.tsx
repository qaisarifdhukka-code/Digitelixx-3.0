import { useState } from 'react';
import { SOFTWARE_SYSTEM_TABS } from '../data/softwareDevelopment';

export default function SoftwareSwitcher() {
  const [activeId, setActiveId] = useState(SOFTWARE_SYSTEM_TABS[0].id);
  const current = SOFTWARE_SYSTEM_TABS.find((t) => t.id === activeId) ?? SOFTWARE_SYSTEM_TABS[0];

  return (
    <div className="swd-switch-wrap reveal in">
      <div className="swd-tabs" role="tablist" aria-label="Custom software categories">
        {SOFTWARE_SYSTEM_TABS.map((tab) => {
          const active = tab.id === current.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`swd-tab-${tab.id}`}
              aria-selected={active}
              aria-controls="swd-panel"
              className={`swd-tab${active ? ' is-active' : ''}`}
              onClick={() => setActiveId(tab.id)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        id="swd-panel"
        role="tabpanel"
        aria-labelledby={`swd-tab-${current.id}`}
        className="swd-panel"
      >
        <div className="swd-panel-col">
          <span className="swd-panel-kicker">01 · OPERATIONAL PROBLEM</span>
          <p>{current.problem}</p>
        </div>

        <div className="swd-panel-col">
          <span className="swd-panel-kicker">02 · CORE MODULES</span>
          <ul className="swd-panel-list">
            {current.modules.map((mod) => (
              <li key={mod}>{mod}</li>
            ))}
          </ul>
        </div>

        <div className="swd-panel-col">
          <span className="swd-panel-kicker">03 · HANDOVER OUTCOME</span>
          <p>{current.outcome}</p>
        </div>
      </div>
    </div>
  );
}
