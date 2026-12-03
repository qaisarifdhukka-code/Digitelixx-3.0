import { useState } from 'react';
import { GLOBAL_FAQS, TIMEZONE_WINDOWS, type TimezoneWindow } from '../data/globalDevelopment';

export function TimezoneOverlapStrip() {
  const [activeZone, setActiveZone] = useState<TimezoneWindow['id']>('uae');
  const current = TIMEZONE_WINDOWS.find((z) => z.id === activeZone) ?? TIMEZONE_WINDOWS[0];

  return (
    <div className="gd-tz-box">
      <div className="gd-tz-tabs" role="tablist" aria-label="Select partner timezone">
        {TIMEZONE_WINDOWS.map((zone) => {
          const selected = zone.id === activeZone;
          return (
            <button
              key={zone.id}
              type="button"
              role="tab"
              aria-selected={selected}
              className={`gd-tz-tab${selected ? ' is-active' : ''}`}
              onClick={() => setActiveZone(zone.id)}
            >
              <span>{zone.region}</span>
              <small>{zone.offset}</small>
            </button>
          );
        })}
      </div>

      <div className="gd-tz-panel" style={{ borderLeftColor: current.accent }}>
        <div className="gd-tz-times">
          <div>
            <span>MUMBAI STUDIO (IST)</span>
            <strong>{current.istWindow}</strong>
          </div>
          <span className="gd-tz-arrow" aria-hidden="true">↔</span>
          <div>
            <span>PARTNER WINDOW</span>
            <strong>{current.localWindow}</strong>
          </div>
        </div>
        <p className="gd-tz-note">{current.cadence}</p>
      </div>
    </div>
  );
}

export function GlobalFaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(GLOBAL_FAQS[0].id);

  return (
    <div className="gd-faq-list">
      {GLOBAL_FAQS.map((item) => {
        const isOpen = openId === item.id;
        const btnId = `gd-faq-b-${item.id}`;
        const panelId = `gd-faq-p-${item.id}`;

        return (
          <div key={item.id} className={`gd-faq-item${isOpen ? ' is-open' : ''}`}>
            <h3>
              <button
                id={btnId}
                type="button"
                className="gd-faq-btn"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
              >
                <span className="gd-faq-arr" aria-hidden="true">↓</span>
                <span className="gd-faq-q">{item.question}</span>
              </button>
            </h3>
            <div id={panelId} className="gd-faq-panel" role="region" aria-labelledby={btnId}>
              <div className="gd-faq-inner">
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
