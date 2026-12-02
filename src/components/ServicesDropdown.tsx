import { useEffect, useRef, useState } from 'react';
import { SERVICES_MEGA_TABS } from '../config/site';

export default function ServicesDropdown() {
  const [pinnedOpen, setPinnedOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [closing, setClosing] = useState(false);
  const [activeTabId, setActiveTabId] = useState<string>(SERVICES_MEGA_TABS[0].id);

  const rootRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const isOpen = (pinnedOpen || hovered) && !closing;
  const activeTab = SERVICES_MEGA_TABS.find((t) => t.id === activeTabId) ?? SERVICES_MEGA_TABS[0];

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  useEffect(() => {
    window.dispatchEvent(new CustomEvent('dx:mega-menu-state', { detail: { open: isOpen } }));
    return () => {
      window.dispatchEvent(new CustomEvent('dx:mega-menu-state', { detail: { open: false } }));
    };
  }, [isOpen]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setPinnedOpen(false);
        setHovered(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && (pinnedOpen || hovered)) {
        setPinnedOpen(false);
        setHovered(false);
        setClosing(true);
        btnRef.current?.focus();
      }
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      clearCloseTimer();
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [pinnedOpen, hovered]);

  const dismissMenu = () => {
    clearCloseTimer();
    setClosing(true);
    setPinnedOpen(false);
    setHovered(false);
    if (document.activeElement instanceof HTMLElement && rootRef.current?.contains(document.activeElement)) {
      document.activeElement.blur();
    }
  };

  return (
    <div
      ref={rootRef}
      className={`has-menu${isOpen ? ' open' : ''}${closing ? ' is-closing' : ''}`}
      id="svcMenu"
      onMouseEnter={() => {
        clearCloseTimer();
        setClosing(false);
        setHovered(true);
      }}
      onMouseLeave={() => {
        clearCloseTimer();
        closeTimerRef.current = window.setTimeout(() => {
          setHovered(false);
          setClosing(false);
        }, 140);
      }}
    >
      <button
        ref={btnRef}
        className={`menu-btn${isOpen ? ' is-active' : ''}`}
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-controls="svcMegaPanel"
        onClick={() => {
          clearCloseTimer();
          setClosing(false);
          setPinnedOpen((prev) => {
            const next = !prev;
            if (!next) setHovered(false);
            return next;
          });
        }}
      >
        Services
        <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M1.5 3.5 5 7l3.5-3.5" />
        </svg>
      </button>

      <div
        className="mega-scrim"
        aria-hidden="true"
        onClick={dismissMenu}
      />

      <div
        className="mega-panel"
        id="svcMegaPanel"
        data-accent={activeTab.accent}
        aria-hidden={!isOpen}
      >
        <div className="wrap mega-shell">
          <div className="mega-tabs" role="tablist" aria-label="Service categories">
            {SERVICES_MEGA_TABS.map((tab, idx) => {
              const selected = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`mega-tab${selected ? ' is-selected' : ''}`}
                  onClick={() => setActiveTabId(tab.id)}
                  onMouseEnter={() => setActiveTabId(tab.id)}
                  onFocus={() => setActiveTabId(tab.id)}
                >
                  <span className="mega-tab-num">0{idx + 1}</span>
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="mega-body" role="tabpanel" key={activeTab.id}>
            <div className="mega-main">
              <div className="mega-eyebrow">
                <span className={`mega-dot mega-accent-${activeTab.accent}`} aria-hidden="true" />
                <span>{activeTab.eyebrow}</span>
              </div>

              <div className="mega-cap-grid">
                {activeTab.capabilities.map((item) => (
                  <a
                    key={item.href}
                    className="mega-cap"
                    href={item.href}
                    onClick={dismissMenu}
                  >
                    <span className="mega-cap-title">
                      <span className="arr" aria-hidden="true">→</span>
                      {item.title}
                    </span>
                    <span className="mega-cap-desc">{item.description}</span>
                  </a>
                ))}
              </div>

              <a
                className={`mega-highlight mega-accent-${activeTab.accent}`}
                href={activeTab.highlight.href}
                onClick={dismissMenu}
              >
                <span className="mega-hl-copy">
                  <span className="mega-hl-top">
                    <strong>
                      <span aria-hidden="true">→ </span>
                      {activeTab.highlight.title}
                    </strong>
                    <span className="mega-hl-badge">{activeTab.highlight.badge}</span>
                  </span>
                  <span className="mega-hl-sub">{activeTab.highlight.subtitle}</span>
                </span>
                <span className="mega-hl-arr" aria-hidden="true">→</span>
              </a>
            </div>

            <aside className="mega-spot" aria-label="Discipline spotlight">
              <div className="mega-spot-copy">
                <p className="mega-spot-head">
                  <span aria-hidden="true">→ </span>
                  {activeTab.spotlight.headline}
                </p>
                <a className="mega-spot-link" href={activeTab.spotlight.href} onClick={dismissMenu}>
                  {activeTab.spotlight.linkLabel}
                </a>
              </div>

              <div className={`mega-art mega-accent-${activeTab.accent}`} aria-hidden="true">
                <span className="mega-pane mega-pane-a" />
                <span className="mega-pane mega-pane-b" />
                <div className="mega-art-card">
                  <span className="mega-art-tag">{activeTab.spotlight.tag}</span>
                  <strong>{activeTab.spotlight.metric}</strong>
                  <span>{activeTab.spotlight.caption}</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
