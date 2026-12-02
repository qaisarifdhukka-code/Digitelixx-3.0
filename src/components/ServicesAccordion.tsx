import { useEffect, useRef, useState } from 'react';
import { SERVICES } from '../data/home';

export default function ServicesAccordion() {
  const [activeIndex, setActiveIndex] = useState(0);
  const accRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOpenService = (e: Event) => {
      const idx = (e as CustomEvent<{ index: number }>).detail?.index;
      if (typeof idx === 'number' && idx >= 0 && idx < SERVICES.length) {
        setActiveIndex(idx);
      }
    };
    window.addEventListener('dx:open-service', onOpenService);

    let pointerX = -1;
    let pointerY = -1;
    let pointerReady = false;
    let raf = 0;

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointerX = e.clientX;
      pointerY = e.clientY;
      pointerReady = true;
    };

    const onScroll = () => {
      if (!canHover || !pointerReady || raf || !accRef.current) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        const rect = accRef.current?.getBoundingClientRect();
        if (!rect) return;
        if (pointerY < rect.top || pointerY > rect.bottom || pointerX < rect.left || pointerX > rect.right) return;
        const hovered = document.elementFromPoint(pointerX, pointerY)?.closest<HTMLElement>('.acc-item');
        const idx = hovered?.dataset.idx ? Number(hovered.dataset.idx) : -1;
        if (idx >= 0) setActiveIndex(idx);
      });
    };

    if (canHover) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    return () => {
      window.removeEventListener('dx:open-service', onOpenService);
      if (raf) window.cancelAnimationFrame(raf);
      if (canHover) {
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('scroll', onScroll);
      }
    };
  }, []);

  return (
    <div className="acc reveal in" id="acc" ref={accRef}>
      {SERVICES.map((service, idx) => {
        const isOpen = idx === activeIndex;
        const btnId = `acc-b${idx + 1}`;
        const panelId = `acc-p${idx + 1}`;

        return (
          <div
            key={service.number}
            data-idx={idx}
            className={`acc-item${isOpen ? ' is-open' : ''}`}
            style={{ '--bg-c': service.accentColor } as React.CSSProperties}
            onPointerEnter={(e) => {
              if (e.pointerType !== 'touch') setActiveIndex(idx);
            }}
          >
            <h3>
              <button
                className="acc-btn"
                type="button"
                id={btnId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setActiveIndex(idx)}
              >
                <span className="num">
                  {service.number} <span aria-hidden="true">→</span>
                </span>
                <span className="ttl">{service.title}</span>
              </button>
            </h3>

            <div className="acc-panel" id={panelId} role="region" aria-labelledby={btnId}>
              <div className="acc-inner">
                <div className="acc-copy">
                  <p>{service.description}</p>
                </div>
              </div>
            </div>

            <a
              className="acc-go"
              href="#contact"
              aria-label={service.ariaLabel}
              tabIndex={isOpen ? 0 : -1}
              onClick={() => {
                window.dispatchEvent(
                  new CustomEvent('dx:select-project-type', { detail: { value: service.selectValue } }),
                );
              }}
            >
              <svg viewBox="0 0 48 24" aria-hidden="true">
                <use href="#arrow-long" />
              </svg>
            </a>
          </div>
        );
      })}
    </div>
  );
}
