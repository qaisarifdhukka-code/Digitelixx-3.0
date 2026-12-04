import { useEffect, useRef, useState } from 'react';
import {
  isNavSectionActive,
  NAV_DROPDOWN_SECTIONS,
  SERVICES_MEGA_TABS,
  type NavDropdownId,
} from '../config/site';

interface HeaderNavMenusProps {
  currentPath?: string;
}

function normalizePath(path: string): string {
  if (!path || path === '/') return '/';
  return path.endsWith('/') ? path : `${path}/`;
}

export default function HeaderNavMenus({ currentPath = '/' }: HeaderNavMenusProps) {
  const [activeMenu, setActiveMenu] = useState<NavDropdownId | null>(null);
  const [pinnedMenu, setPinnedMenu] = useState<NavDropdownId | null>(null);
  const [activeServiceTabId, setActiveServiceTabId] = useState<string>(SERVICES_MEGA_TABS[0].id);

  const rootRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const triggerRefs = useRef<Partial<Record<NavDropdownId, HTMLButtonElement | null>>>({});

  const openMenu = pinnedMenu ?? activeMenu;
  const isOpen = openMenu !== null;

  const activeServiceTab =
    SERVICES_MEGA_TABS.find((t) => t.id === activeServiceTabId) ?? SERVICES_MEGA_TABS[0];

  const solutionsSection = NAV_DROPDOWN_SECTIONS.find((s) => s.id === 'solutions')!;
  const industriesSection = NAV_DROPDOWN_SECTIONS.find((s) => s.id === 'industries')!;
  const workSection = NAV_DROPDOWN_SECTIONS.find((s) => s.id === 'work')!;
  const companySection = NAV_DROPDOWN_SECTIONS.find((s) => s.id === 'company')!;

  const activeSection =
    openMenu && openMenu !== 'services'
      ? NAV_DROPDOWN_SECTIONS.find((sec) => sec.id === openMenu) ?? null
      : null;

  const panelAccent =
    openMenu === 'services'
      ? activeServiceTab.accent
      : activeSection?.accent ?? 'yellow';

  const normalizedCurrent = normalizePath(currentPath);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setActiveMenu(null);
    }, 150);
  };

  const dismissMenu = (restoreFocus = false) => {
    const previousMenu = openMenu;
    clearCloseTimer();
    setPinnedMenu(null);
    setActiveMenu(null);
    if (restoreFocus && previousMenu) {
      triggerRefs.current[previousMenu]?.focus();
    } else if (
      document.activeElement instanceof HTMLElement &&
      rootRef.current?.contains(document.activeElement)
    ) {
      document.activeElement.blur();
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
        setPinnedMenu(null);
        setActiveMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        dismissMenu(true);
      }
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      clearCloseTimer();
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, openMenu]);

  const handleTriggerHover = (id: NavDropdownId) => {
    clearCloseTimer();
    setActiveMenu(id);
    if (pinnedMenu && pinnedMenu !== id) {
      setPinnedMenu(id);
    }
  };

  const handleTriggerClick = (id: NavDropdownId) => {
    clearCloseTimer();
    if (pinnedMenu === id) {
      setPinnedMenu(null);
      setActiveMenu(null);
      return;
    }
    setPinnedMenu(id);
    setActiveMenu(id);
  };

  const homeActive = isNavSectionActive(normalizedCurrent, 'home');
  const servicesActive = isNavSectionActive(normalizedCurrent, 'services');
  const solutionsActive = isNavSectionActive(normalizedCurrent, 'solutions');
  const industriesActive = isNavSectionActive(normalizedCurrent, 'industries');
  const workActive = isNavSectionActive(normalizedCurrent, 'work');
  const companyActive = isNavSectionActive(normalizedCurrent, 'company');

  const renderIntroAside = (sec: typeof solutionsSection) => (
    <div className="mega-intro">
      <div className="mega-intro-copy">
        <p className="mega-intro-head">{sec.introHeadline}</p>
        <p className="mega-intro-sub">{sec.introBody}</p>
      </div>
      <a
        className="mega-intro-cta"
        href={sec.href}
        onClick={() => dismissMenu(false)}
      >
        {sec.introCtaLabel} <span aria-hidden="true">→</span>
      </a>
    </div>
  );

  return (
    <div
      ref={rootRef}
      className={`nav-menus${isOpen ? ' open' : ''}`}
      onMouseEnter={clearCloseTimer}
      onMouseLeave={scheduleClose}
    >
      <div className="primary-items">
        <a
          href="/"
          className={homeActive ? 'is-current' : undefined}
          aria-current={homeActive ? 'page' : undefined}
          onMouseEnter={scheduleClose}
        >
          Home
        </a>

        <button
          ref={(el) => {
            triggerRefs.current.services = el;
          }}
          type="button"
          className={`menu-btn${openMenu === 'services' ? ' is-active' : ''}${servicesActive ? ' is-current' : ''}`}
          aria-expanded={openMenu === 'services'}
          aria-haspopup="true"
          aria-controls="headerMegaPanel"
          onMouseEnter={() => handleTriggerHover('services')}
          onClick={() => handleTriggerClick('services')}
        >
          Services
          <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M1.5 3.5 5 7l3.5-3.5" />
          </svg>
        </button>

        <button
          ref={(el) => {
            triggerRefs.current.solutions = el;
          }}
          type="button"
          className={`menu-btn${openMenu === 'solutions' ? ' is-active' : ''}${solutionsActive ? ' is-current' : ''}`}
          aria-expanded={openMenu === 'solutions'}
          aria-haspopup="true"
          aria-controls="headerMegaPanel"
          onMouseEnter={() => handleTriggerHover('solutions')}
          onClick={() => handleTriggerClick('solutions')}
        >
          Solutions
          <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M1.5 3.5 5 7l3.5-3.5" />
          </svg>
        </button>

        <button
          ref={(el) => {
            triggerRefs.current.industries = el;
          }}
          type="button"
          className={`menu-btn${openMenu === 'industries' ? ' is-active' : ''}${industriesActive ? ' is-current' : ''}`}
          aria-expanded={openMenu === 'industries'}
          aria-haspopup="true"
          aria-controls="headerMegaPanel"
          onMouseEnter={() => handleTriggerHover('industries')}
          onClick={() => handleTriggerClick('industries')}
        >
          Industries
          <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M1.5 3.5 5 7l3.5-3.5" />
          </svg>
        </button>

        <button
          ref={(el) => {
            triggerRefs.current.work = el;
          }}
          type="button"
          className={`menu-btn${openMenu === 'work' ? ' is-active' : ''}${workActive ? ' is-current' : ''}`}
          aria-expanded={openMenu === 'work'}
          aria-haspopup="true"
          aria-controls="headerMegaPanel"
          onMouseEnter={() => handleTriggerHover('work')}
          onClick={() => handleTriggerClick('work')}
        >
          Our Work
          <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M1.5 3.5 5 7l3.5-3.5" />
          </svg>
        </button>

        <button
          ref={(el) => {
            triggerRefs.current.company = el;
          }}
          type="button"
          className={`menu-btn${openMenu === 'company' ? ' is-active' : ''}${companyActive ? ' is-current' : ''}`}
          aria-expanded={openMenu === 'company'}
          aria-haspopup="true"
          aria-controls="headerMegaPanel"
          onMouseEnter={() => handleTriggerHover('company')}
          onClick={() => handleTriggerClick('company')}
        >
          Company
          <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M1.5 3.5 5 7l3.5-3.5" />
          </svg>
        </button>
      </div>

      <div
        className="mega-scrim"
        aria-hidden="true"
        onClick={() => dismissMenu(false)}
      />

      <div
        className="mega-panel"
        id="headerMegaPanel"
        data-accent={panelAccent}
        aria-hidden={!isOpen}
      >
        <div className="wrap mega-shell">
          {openMenu === 'services' ? (
            <>
              <div className="mega-tabs" role="tablist" aria-label="Service categories">
                {SERVICES_MEGA_TABS.map((tab, idx) => {
                  const selected = tab.id === activeServiceTab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      className={`mega-tab${selected ? ' is-selected' : ''}`}
                      onClick={() => setActiveServiceTabId(tab.id)}
                      onMouseEnter={() => setActiveServiceTabId(tab.id)}
                      onFocus={() => setActiveServiceTabId(tab.id)}
                    >
                      <span className="mega-tab-num">0{idx + 1}</span>
                      {tab.label}
                    </button>
                  );
                })}
                <a className="mega-tabs-all" href="/services/" onClick={() => dismissMenu(false)}>
                  All Services <span aria-hidden="true">→</span>
                </a>
              </div>

              <div className="mega-body" role="tabpanel" key={`services-${activeServiceTab.id}`}>
                <div className="mega-main">
                  <div className="mega-eyebrow">
                    <span className={`mega-dot mega-accent-${activeServiceTab.accent}`} aria-hidden="true" />
                    <span>{activeServiceTab.eyebrow}</span>
                  </div>

                  <div className="mega-cap-grid">
                    {activeServiceTab.capabilities.map((item) => {
                      const itemCurrent = normalizedCurrent === normalizePath(item.href);
                      return (
                        <a
                          key={item.href}
                          className={`mega-cap${itemCurrent ? ' is-current' : ''}`}
                          href={item.href}
                          aria-current={itemCurrent ? 'page' : undefined}
                          onClick={() => dismissMenu(false)}
                        >
                          <span className="mega-cap-title">
                            <span className="arr" aria-hidden="true">→</span>
                            {item.title}
                          </span>
                          <span className="mega-cap-desc">{item.description}</span>
                        </a>
                      );
                    })}
                  </div>

                  <a
                    className={`mega-highlight mega-accent-${activeServiceTab.accent}`}
                    href={activeServiceTab.highlight.href}
                    onClick={() => dismissMenu(false)}
                  >
                    <span className="mega-hl-copy">
                      <span className="mega-hl-top">
                        <strong>
                          <span aria-hidden="true">→ </span>
                          {activeServiceTab.highlight.title}
                        </strong>
                        <span className="mega-hl-badge">{activeServiceTab.highlight.badge}</span>
                      </span>
                      <span className="mega-hl-sub">{activeServiceTab.highlight.subtitle}</span>
                    </span>
                    <span className="mega-hl-arr" aria-hidden="true">→</span>
                  </a>
                </div>

                <aside className="mega-spot" aria-label="Discipline spotlight">
                  <div className="mega-spot-copy">
                    <p className="mega-spot-head">
                      <span aria-hidden="true">→ </span>
                      {activeServiceTab.spotlight.headline}
                    </p>
                    <a
                      className="mega-spot-link"
                      href={activeServiceTab.spotlight.href}
                      onClick={() => dismissMenu(false)}
                    >
                      {activeServiceTab.spotlight.linkLabel}
                    </a>
                  </div>

                  <div className={`mega-art mega-accent-${activeServiceTab.accent}`} aria-hidden="true">
                    <span className="mega-pane mega-pane-a" />
                    <span className="mega-pane mega-pane-b" />
                    <div className="mega-art-card">
                      <span className="mega-art-tag">{activeServiceTab.spotlight.tag}</span>
                      <strong>{activeServiceTab.spotlight.metric}</strong>
                      <span>{activeServiceTab.spotlight.caption}</span>
                    </div>
                  </div>
                </aside>
              </div>
            </>
          ) : openMenu === 'solutions' ? (
            <div className="mega-split mega-split--solutions" key="solutions">
              {renderIntroAside(solutionsSection)}

              <div className="mega-split-main">
                <div
                  className={`mega-sol-grid${solutionsSection.items.length === 1 ? ' mega-sol-grid--single' : ''}`}
                >
                  {solutionsSection.items.map((item) => {
                    const itemCurrent = normalizedCurrent === normalizePath(item.href);
                    return (
                      <a
                        key={item.href}
                        href={item.href}
                        className={`mega-sol-cell${itemCurrent ? ' is-current' : ''}`}
                        aria-current={itemCurrent ? 'page' : undefined}
                        onClick={() => dismissMenu(false)}
                      >
                        <div className="mega-sol-top">
                          <span className="mega-sol-title">
                            <span className="arr" aria-hidden="true">→</span>
                            {item.title}
                          </span>
                          {item.meta && <span className="mega-sol-meta">{item.meta}</span>}
                          <p className="mega-sol-desc">{item.description}</p>
                        </div>
                        <span className="mega-sol-go" aria-hidden="true">→</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : openMenu === 'industries' ? (
            <div className="mega-split mega-split--industries" key="industries">
              {renderIntroAside(industriesSection)}

              <div className="mega-split-main">
                <div className="mega-ind-grid">
                  {industriesSection.items.map((item, idx) => {
                    const itemCurrent = normalizedCurrent === normalizePath(item.href);
                    return (
                      <a
                        key={item.href}
                        href={item.href}
                        className={`mega-ind-col${itemCurrent ? ' is-current' : ''}`}
                        aria-current={itemCurrent ? 'page' : undefined}
                        onClick={() => dismissMenu(false)}
                      >
                        <div className="mega-ind-num-row">
                          <span className="mega-dot" aria-hidden="true" />
                          <span className="mega-ind-num">0{idx + 1}</span>
                        </div>
                        <div className="mega-ind-body">
                          <div className="mega-ind-head">
                            <span className="mega-ind-title">
                              <span className="arr" aria-hidden="true">→</span>
                              {item.title}
                            </span>
                            {item.badge && <span className="mega-inline-tag">{item.badge}</span>}
                          </div>
                          <p className="mega-ind-desc">{item.description}</p>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : openMenu === 'work' ? (
            <div className="mega-split mega-split--work" key="work">
              {renderIntroAside(workSection)}

              <div className="mega-split-main">
                <div className="mega-work-rows">
                  {workSection.items.map((item, idx) => {
                    const itemCurrent = normalizedCurrent === normalizePath(item.href);
                    return (
                      <a
                        key={item.href}
                        href={item.href}
                        className={`mega-work-row${itemCurrent ? ' is-current' : ''}`}
                        aria-current={itemCurrent ? 'page' : undefined}
                        onClick={() => dismissMenu(false)}
                      >
                        <div className="mega-work-left">
                          <span className="mega-ind-num">0{idx + 1}</span>
                          <span className="mega-work-title">
                            <span className="arr" aria-hidden="true">→</span>
                            {item.title}
                          </span>
                        </div>
                        <p className="mega-work-desc">{item.description}</p>
                        <span className="mega-work-meta">
                          {item.meta ? <span>{item.meta}</span> : null}
                          <span className="go" aria-hidden="true">→</span>
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : openMenu === 'company' ? (
            <div className="mega-split mega-split--company" key="company">
              {renderIntroAside(companySection)}

              <div className="mega-split-main">
                <div className="mega-co-groups">
                  {(companySection.groups ?? []).map((group) => (
                    <div key={group.eyebrow} className="mega-co-group">
                      <div className="mega-eyebrow">
                        <span className={`mega-dot mega-accent-${group.accent}`} aria-hidden="true" />
                        <span>{group.eyebrow}</span>
                      </div>

                      <div className="mega-co-grid">
                        {group.items.map((item) => {
                          const itemCurrent = normalizedCurrent === normalizePath(item.href);
                          return (
                            <a
                              key={item.href}
                              href={item.href}
                              className={`mega-cap${itemCurrent ? ' is-current' : ''}`}
                              aria-current={itemCurrent ? 'page' : undefined}
                              onClick={() => dismissMenu(false)}
                            >
                              <span className="mega-cap-title">
                                <span className="arr" aria-hidden="true">→</span>
                                {item.title}
                                {item.badge && <span className="mega-inline-tag">{item.badge}</span>}
                              </span>
                              <span className="mega-cap-desc">{item.description}</span>
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
