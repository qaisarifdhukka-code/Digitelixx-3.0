import { useEffect, useRef, useState } from 'react';
import {
  PRIMARY_NAV_AFTER_SERVICES,
  PRIMARY_NAV_BEFORE_SERVICES,
  SERVICES_MEGA_TABS,
  SITE,
} from '../config/site';

type DrawerView = 'root' | 'services';

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<DrawerView>('root');
  const [openTabId, setOpenTabId] = useState<string | null>(SERVICES_MEGA_TABS[0].id);

  const burgerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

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
        if (view === 'services') {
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
                {PRIMARY_NAV_BEFORE_SERVICES.map((link, idx) => (
                  <a
                    key={link.href}
                    className="m-link"
                    href={link.href}
                    onClick={closeMenu}
                  >
                    <span className="m-num">0{idx + 1}</span>
                    <span className="m-label">{link.label}</span>
                  </a>
                ))}

                <button
                  type="button"
                  className="m-link m-link-trigger"
                  onClick={() => {
                    setView('services');
                    setOpenTabId(SERVICES_MEGA_TABS[0].id);
                  }}
                >
                  <span className="m-num">02</span>
                  <span className="m-label">Services</span>
                  <span className="m-chev" aria-hidden="true">→</span>
                </button>

                {PRIMARY_NAV_AFTER_SERVICES.map((link, idx) => (
                  <a
                    key={link.href}
                    className="m-link"
                    href={link.href}
                    onClick={closeMenu}
                  >
                    <span className="m-num">0{idx + 3}</span>
                    <span className="m-label">{link.label}</span>
                  </a>
                ))}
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
          ) : (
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
                            {tab.capabilities.map((cap) => (
                              <a
                                key={cap.href}
                                className="m-cap"
                                href={cap.href}
                                onClick={closeMenu}
                              >
                                <span className="m-cap-title">
                                  <span className="arr" aria-hidden="true">→</span>
                                  {cap.title}
                                </span>
                                <span className="m-cap-desc">{cap.description}</span>
                              </a>
                            ))}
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
          )}
        </div>

        <div className="m-foot">
          <a className="btn m-cta" href="/company/contact-us/" onClick={closeMenu}>
            Let&apos;s Talk
            <span className="arr" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </>
  );
}
