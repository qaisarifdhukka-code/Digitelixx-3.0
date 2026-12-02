import { useEffect, useRef, useState } from 'react';
import {
  isNavSectionActive,
  NAV_DROPDOWN_SECTIONS,
  SERVICES_MEGA_TABS,
  SITE,
  type NavDropdownId,
} from '../config/site';

type DrawerView = 'root' | NavDropdownId;

interface MobileMenuProps {
  currentPath?: string;
}

function normalizePath(path: string): string {
  if (!path || path === '/') return '/';
  return path.endsWith('/') ? path : `${path}/`;
}

export default function MobileMenu({ currentPath = '/' }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<DrawerView>('root');
  const [openTabId, setOpenTabId] = useState<string | null>(SERVICES_MEGA_TABS[0].id);

  const burgerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const normalizedCurrent = normalizePath(currentPath);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    window.dispatchEvent(new CustomEvent('dx:mobile-menu-state', { detail: { open } }));

    if (open) {
      setView('root');
      window.requestAnimationFrame(() => {
        const firstInteractive = drawerRef.current?.querySelector<HTMLElement>(
          'button:not([disabled]), a[href]',
        );
        firstInteractive?.focus();
      });
    } else if (document.activeElement && drawerRef.current?.contains(document.activeElement)) {
      burgerRef.current?.focus();
    }

    return () => {
      document.body.classList.remove('menu-open');
    };
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1081px)');
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === 'Escape') {
        if (view !== 'root') {
          setView('root');
          return;
        }
        setOpen(false);
        burgerRef.current?.focus();
        return;
      }
      if (e.key === 'Tab' && drawerRef.current && burgerRef.current) {
        const focusables = [
          burgerRef.current,
          ...Array.from(
            drawerRef.current.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
            ),
          ),
        ];
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    mq.addEventListener('change', onChange);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      mq.removeEventListener('change', onChange);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, view]);

  const closeMenu = () => setOpen(false);

  const activeSection =
    view !== 'root' && view !== 'services'
      ? NAV_DROPDOWN_SECTIONS.find((sec) => sec.id === view) ?? null
      : null;

  const homeActive = isNavSectionActive(normalizedCurrent, 'home');
  const servicesActive = isNavSectionActive(normalizedCurrent, 'services');
  const solutionsActive = isNavSectionActive(normalizedCurrent, 'solutions');
  const industriesActive = isNavSectionActive(normalizedCurrent, 'industries');
  const workActive = isNavSectionActive(normalizedCurrent, 'work');
  const companyActive = isNavSectionActive(normalizedCurrent, 'company');
  const isContactPage = normalizedCurrent === '/company/contact-us/';

  return (
    <>
      <button
        ref={burgerRef}
        className="burger"
        id="burger"
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="mobileMenu"
        onClick={() => setOpen((prev) => !prev)}
      >
        <i />
      </button>

      <div
        ref={drawerRef}
        className={`mobile-menu${open ? ' is-open' : ''}`}
        id="mobileMenu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        hidden={!open}
      >
        <div className="m-scroll">
          {view === 'root' ? (
            <div className="m-view m-view-root" key="root">
              <div className="m-list">
                <a
                  className={`m-link${homeActive ? ' is-current' : ''}`}
                  href="/"
                  aria-current={homeActive ? 'page' : undefined}
                  onClick={closeMenu}
                >
                  <span className="m-num">01</span>
                  <span className="m-label">Home</span>
                </a>

                <button
                  type="button"
                  className={`m-link m-link-trigger${servicesActive ? ' is-current' : ''}`}
                  onClick={() => {
                    setView('services');
                    setOpenTabId(SERVICES_MEGA_TABS[0].id);
                  }}
                >
                  <span className="m-num">02</span>
                  <span className="m-label">Services</span>
                  <span className="m-chev" aria-hidden="true">→</span>
                </button>

                <button
                  type="button"
                  className={`m-link m-link-trigger${solutionsActive ? ' is-current' : ''}`}
                  onClick={() => setView('solutions')}
                >
                  <span className="m-num">03</span>
                  <span className="m-label">Solutions</span>
                  <span className="m-chev" aria-hidden="true">→</span>
                </button>

                <button
                  type="button"
                  className={`m-link m-link-trigger${industriesActive ? ' is-current' : ''}`}
                  onClick={() => setView('industries')}
                >
                  <span className="m-num">04</span>
                  <span className="m-label">Industries</span>
                  <span className="m-chev" aria-hidden="true">→</span>
                </button>

                <button
                  type="button"
                  className={`m-link m-link-trigger${workActive ? ' is-current' : ''}`}
                  onClick={() => setView('work')}
                >
                  <span className="m-num">05</span>
                  <span className="m-label">Our Work</span>
                  <span className="m-chev" aria-hidden="true">→</span>
                </button>

                <button
                  type="button"
                  className={`m-link m-link-trigger${companyActive ? ' is-current' : ''}`}
                  onClick={() => setView('company')}
                >
                  <span className="m-num">06</span>
                  <span className="m-label">Company</span>
                  <span className="m-chev" aria-hidden="true">→</span>
                </button>
              </div>

              <div className="m-studio-wrap">
                <div className="m-secondary-links">
                  <a href="/global-development/" onClick={closeMenu}>Global Development</a>
                  <a href="/technologies/" onClick={closeMenu}>Technologies</a>
                  <a href="/resources/" onClick={closeMenu}>Resources</a>
                </div>
                <div className="m-studio">
                  <span>{SITE.location.locality}</span>
                  <a href={`mailto:${SITE.email}`} onClick={closeMenu}>
                    {SITE.email}
                  </a>
                </div>
              </div>
            </div>
          ) : view === 'services' ? (
            <div className="m-view m-view-services" key="services">
              <div className="m-subhead">
                <button
                  type="button"
                  className="m-back"
                  onClick={() => setView('root')}
                >
                  <span aria-hidden="true">←</span>
                  <span>Menu</span>
                </button>
                <a className="m-kicker" href="/services/" onClick={closeMenu}>
                  All Services →
                </a>
              </div>

              <div className="m-accordions">
                {SERVICES_MEGA_TABS.map((tab, idx) => {
                  const expanded = openTabId === tab.id;
                  return (
                    <div
                      key={tab.id}
                      data-accent={tab.accent}
                      className={`m-acc${expanded ? ' is-expanded' : ''}`}
                    >
                      <button
                        type="button"
                        className="m-acc-btn"
                        aria-expanded={expanded}
                        onClick={() => setOpenTabId(expanded ? null : tab.id)}
                      >
                        <span className="m-acc-title">
                          <span className="m-num">0{idx + 1}</span>
                          <span>{tab.label}</span>
                        </span>
                        <span className="m-acc-icon" aria-hidden="true">
                          <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6">
                            <path d="M2 4.5 6 8.5l4-4" />
                          </svg>
                        </span>
                      </button>

                      <div className="m-acc-panel">
                        <div className="m-acc-inner">
                          <div className="m-eyebrow">
                            <span className={`mega-dot mega-accent-${tab.accent}`} aria-hidden="true" />
                            <span>{tab.eyebrow}</span>
                          </div>

                          <div className="m-caps">
                            {tab.capabilities.map((cap) => {
                              const capCurrent = normalizedCurrent === normalizePath(cap.href);
                              return (
                                <a
                                  key={cap.href}
                                  className={`m-cap${capCurrent ? ' is-current' : ''}`}
                                  href={cap.href}
                                  aria-current={capCurrent ? 'page' : undefined}
                                  onClick={closeMenu}
                                >
                                  <span className="m-cap-title">
                                    <span className="arr" aria-hidden="true">→</span>
                                    {cap.title}
                                  </span>
                                  <span className="m-cap-desc">{cap.description}</span>
                                </a>
                              );
                            })}
                          </div>

                          <a
                            className={`m-highlight mega-accent-${tab.accent}`}
                            href={tab.highlight.href}
                            onClick={closeMenu}
                          >
                            <span className="m-hl-top">
                              <strong>→ {tab.highlight.title}</strong>
                              <span className="mega-hl-badge">{tab.highlight.badge}</span>
                            </span>
                            <span className="m-hl-sub">{tab.highlight.subtitle}</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : activeSection ? (
            <div
              className="m-view m-view-services m-view-section"
              data-accent={activeSection.accent}
              key={activeSection.id}
            >
              <div className="m-subhead">
                <button
                  type="button"
                  className="m-back"
                  onClick={() => setView('root')}
                >
                  <span aria-hidden="true">←</span>
                  <span>Menu</span>
                </button>
                <a className="m-kicker" href={activeSection.href} onClick={closeMenu}>
                  All {activeSection.label} →
                </a>
              </div>

              <div className="m-section-body">
                {activeSection.groups && activeSection.groups.length > 0 ? (
                  <div className="m-groups">
                    {activeSection.groups.map((group) => (
                      <div key={group.eyebrow} className="m-group">
                        <div className="m-eyebrow">
                          <span className={`mega-dot mega-accent-${group.accent}`} aria-hidden="true" />
                          <span>{group.eyebrow}</span>
                        </div>
                        <div className="m-caps m-caps--section">
                          {group.items.map((item) => {
                            const itemCurrent = normalizedCurrent === normalizePath(item.href);
                            return (
                              <a
                                key={item.href}
                                className={`m-cap${itemCurrent ? ' is-current' : ''}`}
                                href={item.href}
                                aria-current={itemCurrent ? 'page' : undefined}
                                onClick={closeMenu}
                              >
                                <span className="m-cap-title">
                                  <span className="arr" aria-hidden="true">→</span>
                                  {item.title}
                                  {item.badge && <span className="mega-inline-tag">{item.badge}</span>}
                                </span>
                                <span className="m-cap-desc">{item.description}</span>
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <>
                    <div className="m-eyebrow">
                      <span className={`mega-dot mega-accent-${activeSection.accent}`} aria-hidden="true" />
                      <span>{activeSection.eyebrow}</span>
                    </div>

                    <div className="m-caps m-caps--section">
                      {activeSection.items.map((item, idx) => {
                        const itemCurrent = normalizedCurrent === normalizePath(item.href);
                        return (
                          <a
                            key={item.href}
                            className={`m-cap${itemCurrent ? ' is-current' : ''}`}
                            href={item.href}
                            aria-current={itemCurrent ? 'page' : undefined}
                            onClick={closeMenu}
                          >
                            <span className="m-cap-title">
                              <span className="arr" aria-hidden="true">
                                {activeSection.id === 'industries' || activeSection.id === 'work' ? `0${idx + 1}` : '→'}
                              </span>
                              {item.title}
                              {item.badge && <span className="mega-inline-tag">{item.badge}</span>}
                            </span>
                            <span className="m-cap-desc">{item.description}</span>
                          </a>
                        );
                      })}
                    </div>
                  </>
                )}

                <a
                  className={`m-highlight mega-accent-${activeSection.accent}`}
                  href={activeSection.highlight.href}
                  onClick={closeMenu}
                >
                  <span className="m-hl-top">
                    <strong>→ {activeSection.highlight.title}</strong>
                    <span className="mega-hl-badge">{activeSection.highlight.badge}</span>
                  </span>
                  <span className="m-hl-sub">{activeSection.highlight.subtitle}</span>
                </a>
              </div>
            </div>
          ) : null}
        </div>

        <div className="m-foot">
          <a
            className={`btn m-cta${isContactPage ? ' is-current' : ''}`}
            href="/company/contact-us/"
            aria-current={isContactPage ? 'page' : undefined}
            onClick={closeMenu}
          >
            Let&apos;s Talk
            <span className="arr" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </>
  );
}
