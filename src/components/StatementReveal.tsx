import { useEffect, useMemo, useRef, useState } from 'react';
import { STATEMENT_HIGHLIGHTS, type StatementHighlight } from '../data/home';

type Segment =
  | { kind: 'text'; text: string }
  | { kind: 'hl'; highlight: StatementHighlight };

const SEGMENTS: Segment[] = [
  { kind: 'text', text: 'We help founders and growing enterprises launch ' },
  { kind: 'hl', highlight: STATEMENT_HIGHLIGHTS.code },
  { kind: 'text', text: ', engineer ' },
  { kind: 'hl', highlight: STATEMENT_HIGHLIGHTS.layers },
  { kind: 'text', text: ', ship ' },
  { kind: 'hl', highlight: STATEMENT_HIGHLIGHTS.phone },
  { kind: 'text', text: ' and connect ' },
  { kind: 'hl', highlight: STATEMENT_HIGHLIGHTS.cloud },
  { kind: 'text', text: ' so teams move faster without compromising on quality.' },
];

function ChipIcon({ id }: { id: StatementHighlight['id'] }) {
  if (id === 'code') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
      </svg>
    );
  }
  if (id === 'layers') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 13 9 5 9-5" />
      </svg>
    );
  }
  if (id === 'phone') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
        <path d="M11 18.5h2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.5 19H9a5 5 0 0 1-.5-9.97A6.5 6.5 0 0 1 21 11.5a4 4 0 0 1-3.5 7.5Z" />
    </svg>
  );
}

export default function StatementReveal() {
  const stageRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const chipRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const tipRefs = useRef<Record<string, HTMLSpanElement | null>>({});
  const [openTip, setOpenTip] = useState<string | null>(null);

  const wordTokens = useMemo(() => {
    let idx = 0;
    return SEGMENTS.map((seg) => {
      if (seg.kind === 'text') {
        const parts = seg.text.split(/(\s+)/).filter(Boolean).map((tok) => {
          if (/^\s+$/.test(tok)) return { type: 'space' as const, text: ' ' };
          const wordIndex = idx++;
          return { type: 'word' as const, text: tok, wordIndex, minOp: 0.24 };
        });
        return { kind: 'text' as const, parts };
      }
      const rawWords = seg.highlight.text.split(/\s+/).filter(Boolean);
      const tokens = rawWords.map((tok, i) => ({
        text: tok,
        wordIndex: idx++,
        minOp: 0.34,
        isLast: i === rawWords.length - 1,
      }));
      return { kind: 'hl' as const, highlight: seg.highlight, tokens };
    });
  }, []);

  const placeTip = (id: string) => {
    const tip = tipRefs.current[id];
    if (!tip) return;
    tip.style.transition = 'none';
    tip.style.setProperty('--tx', '0px');
    const r = tip.getBoundingClientRect();
    const pad = 16;
    let dx = 0;
    if (r.left < pad) dx = pad - r.left;
    else if (r.right > window.innerWidth - pad) dx = window.innerWidth - pad - r.right;
    tip.style.setProperty('--tx', `${Math.round(dx)}px`);
    void tip.offsetWidth;
    tip.style.transition = '';
  };

  useEffect(() => {
    const onDocClick = () => setOpenTip(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenTip(null);
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    const servicesSec = document.getElementById('services');
    if (!stage || !servicesSec) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const totalWords = wordRefs.current.filter(Boolean).length;
    let lastProgress = -1;
    let lastCurtain = -1;
    let raf = 0;

    const paint = () => {
      raf = 0;
      const vh = window.innerHeight;
      const stageRect = stage.getBoundingClientRect();
      const svcRect = servicesSec.getBoundingClientRect();

      const progress = reduce
        ? 1
        : Math.min(1, Math.max(0, (vh * 0.68 - stageRect.top) / (vh * 0.68)));

      if (Math.abs(progress - lastProgress) >= 0.004 || lastProgress === -1) {
        lastProgress = progress;
        const windowSize = 4;
        const cursor = progress * (totalWords + windowSize);

        wordRefs.current.forEach((el, i) => {
          if (!el) return;
          const minOp = el.dataset.minOp ? Number(el.dataset.minOp) : 0.24;
          const local = reduce ? 1 : Math.min(1, Math.max(0, (cursor - i) / windowSize));
          const op = minOp + (1 - minOp) * local;
          el.style.setProperty('--wo', op.toFixed(3));
          const chip = chipRefs.current[i];
          if (chip) chip.classList.toggle('on', local > 0.65);
        });
      }

      const svcOverlap = parseFloat(window.getComputedStyle(servicesSec).marginTop) < -10;
      const pinH = stage.querySelector<HTMLElement>('.statement-pin')?.offsetHeight || vh;
      const curtain =
        reduce || !svcOverlap ? 0 : Math.min(1, Math.max(0, (pinH - svcRect.top) / pinH));
      if (Math.abs(curtain - lastCurtain) >= 0.004 || lastCurtain === -1) {
        lastCurtain = curtain;
        stage.style.setProperty('--curtain', curtain.toFixed(3));
        if (curtain > 0.08) setOpenTip(null);
      }
    };

    const queue = () => {
      if (!raf) raf = window.requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, []);

  return (
    <div className="statement-stage" id="statementStage" ref={stageRef}>
      <div className="statement-pin">
        <div className="statement-scrim" aria-hidden="true" />
        <div className="wrap statement-wrap">
          <p className="statement" id="statement">
            <span className="lead-arr" aria-hidden="true">
              →
            </span>{' '}
            {wordTokens.map((seg, sIdx) => {
              if (seg.kind === 'text') {
                return (
                  <span key={`t-${sIdx}`}>
                    {seg.parts.map((part, pIdx) =>
                      part.type === 'space' ? (
                        ' '
                      ) : (
                        <span
                          key={`w-${part.wordIndex}-${pIdx}`}
                          className="w"
                          data-min-op="0.24"
                          ref={(el) => {
                            wordRefs.current[part.wordIndex] = el;
                          }}
                        >
                          {part.text}
                        </span>
                      ),
                    )}
                  </span>
                );
              }

              const { highlight, tokens } = seg;
              const isTipOpen = openTip === highlight.id;

              return (
                <span
                  key={highlight.id}
                  className={`hl ${highlight.themeClass}${isTipOpen ? ' tip-open' : ''}`}
                  tabIndex={0}
                  role="button"
                  aria-expanded={isTipOpen}
                  data-chip={highlight.id}
                  onMouseEnter={() => placeTip(highlight.id)}
                  onFocus={() => placeTip(highlight.id)}
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenTip((prev) => {
                      const next = prev === highlight.id ? null : highlight.id;
                      if (next) placeTip(next);
                      return next;
                    });
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setOpenTip((prev) => {
                        const next = prev === highlight.id ? null : highlight.id;
                        if (next) placeTip(next);
                        return next;
                      });
                    }
                  }}
                >
                  {tokens.map((tok, tIdx) => {
                    const wordEl = (
                      <span
                        className="w"
                        data-min-op="0.34"
                        ref={(el) => {
                          wordRefs.current[tok.wordIndex] = el;
                        }}
                      >
                        {tok.text}
                      </span>
                    );

                    if (!tok.isLast) {
                      return (
                        <span key={tok.wordIndex}>
                          {tIdx > 0 ? ' ' : ''}
                          {wordEl}
                        </span>
                      );
                    }

                    return (
                      <span key={tok.wordIndex}>
                        {tIdx > 0 ? ' ' : ''}
                        <span className="nw">
                          {wordEl}
                          <span
                            className="chip"
                            aria-hidden="true"
                            ref={(el) => {
                              chipRefs.current[tok.wordIndex] = el;
                            }}
                          >
                            <ChipIcon id={highlight.id} />
                          </span>
                        </span>
                      </span>
                    );
                  })}

                  <span
                    className="hl-tip"
                    role="tooltip"
                    ref={(el) => {
                      tipRefs.current[highlight.id] = el;
                    }}
                  >
                    <strong>{highlight.proof}</strong>
                    <span>{highlight.detail}</span>
                  </span>
                </span>
              );
            })}
          </p>
        </div>
      </div>
    </div>
  );
}
