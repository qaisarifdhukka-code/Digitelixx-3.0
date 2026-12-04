import { useMemo, useState } from 'react';
import {
  PORTFOLIO_DISCIPLINES,
  PORTFOLIO_PROJECTS,
  type PortfolioDiscipline,
} from '../data/ourWorkInnerPages';

const STAGE_PALETTE: Record<
  'yellow' | 'sky' | 'peri' | 'mint' | 'pink',
  { tint: string; shape: string }
> = {
  yellow: { tint: '#FFEBD0', shape: '#FFC266' },
  sky: { tint: '#D8F0FE', shape: '#86D2FB' },
  peri: { tint: '#E4E2FD', shape: '#A9A7F5' },
  mint: { tint: '#D5F3E6', shape: '#9EE3C7' },
  pink: { tint: '#F8DCFC', shape: '#E9B1F6' },
};

export default function PortfolioDirectory() {
  const [discipline, setDiscipline] = useState<PortfolioDiscipline>('All');
  const [industry, setIndustry] = useState<string>('All');

  const industries = useMemo(() => {
    const unique = Array.from(new Set(PORTFOLIO_PROJECTS.map((p) => p.industry)));
    return ['All', ...unique];
  }, []);

  const filtered = useMemo(() => {
    return PORTFOLIO_PROJECTS.filter((item) => {
      const matchDiscipline = discipline === 'All' || item.discipline === discipline;
      const matchIndustry = industry === 'All' || item.industry === industry;
      return matchDiscipline && matchIndustry;
    });
  }, [discipline, industry]);

  const countsByDiscipline = useMemo(() => {
    const map: Record<PortfolioDiscipline, number> = {
      All: PORTFOLIO_PROJECTS.length,
      Websites: 0,
      'Custom Software': 0,
      'Mobile Apps': 0,
      Ecommerce: 0,
    };
    PORTFOLIO_PROJECTS.forEach((p) => {
      map[p.discipline] += 1;
    });
    return map;
  }, []);

  const hasFilter = discipline !== 'All' || industry !== 'All';

  return (
    <div className="owi-port-wrap">
      <div className="owi-filter-bar reveal in">
        <div className="owi-tabs" role="tablist" aria-label="Filter portfolio by engineering discipline">
          {PORTFOLIO_DISCIPLINES.map((tab) => {
            const active = discipline === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="portfolio-grid-panel"
                className={`owi-tab${active ? ' is-active' : ''}`}
                onClick={() => setDiscipline(tab)}
              >
                <span>{tab}</span>
                <span className="owi-tab-count">{String(countsByDiscipline[tab]).padStart(2, '0')}</span>
              </button>
            );
          })}
        </div>

        <div className="owi-filter-right">
          <label className="owi-select-wrap">
            <span className="owi-select-label">Industry</span>
            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              aria-label="Filter portfolio by industry"
            >
              {industries.map((ind) => (
                <option key={ind} value={ind}>
                  {ind}
                </option>
              ))}
            </select>
          </label>

          {hasFilter && (
            <button
              type="button"
              className="owi-reset-btn"
              onClick={() => {
                setDiscipline('All');
                setIndustry('All');
              }}
            >
              Reset
            </button>
          )}
        </div>
      </div>

      <div id="portfolio-grid-panel" role="tabpanel" aria-live="polite">
        {filtered.length === 0 ? (
          <div className="owi-empty">
            <p>
              No shipped systems match that combination. Reset filters to view all{' '}
              {PORTFOLIO_PROJECTS.length} projects.
            </p>
            <button
              type="button"
              className="btn btn-dark btn-sm"
              onClick={() => {
                setDiscipline('All');
                setIndustry('All');
              }}
            >
              Show all systems
            </button>
          </div>
        ) : (
          <div className="owi-c5-grid">
            {filtered.map((item, idx) => {
              const palette = STAGE_PALETTE[item.accent];
              const targetHref = item.caseStudyHref ?? '/company/contact-us/';
              return (
                <article
                  key={item.id}
                  className="owi-c5-item reveal in"
                  style={{ '--dl': `${Math.min(idx * 0.05, 0.25)}s` } as React.CSSProperties}
                >
                  <a href={targetHref} className="owi-c5-link-wrap">
                    <div className="owi-c5-stage" style={{ background: palette.tint }}>
                      <span
                        className="owi-c5-stage-shape"
                        style={{ background: palette.shape }}
                        aria-hidden="true"
                      />
                      <span className="owi-c5-stage-tag">{item.discipline}</span>
                    </div>

                    <span className="owi-c5-meta">
                      {item.client} · {item.stack.slice(0, 2).join(' + ')}
                    </span>
                    <h3>
                      <span className="arr" aria-hidden="true">→</span> {item.title}
                    </h3>
                    <p>{item.summary}</p>
                  </a>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
