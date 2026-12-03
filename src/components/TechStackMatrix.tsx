import { useState } from 'react';
import { TECH_CATEGORIES, type TechCategoryId } from '../data/technologies';
import TechLogoSvg from './TechLogoSvg';

type FilterValue = 'all' | TechCategoryId;

export default function TechStackMatrix() {
  const [filter, setFilter] = useState<FilterValue>('all');

  const visibleCategories =
    filter === 'all'
      ? TECH_CATEGORIES
      : TECH_CATEGORIES.filter((cat) => cat.id === filter);

  return (
    <div className="tc-matrix-wrap">
      <div className="tc-filter-bar" role="tablist" aria-label="Filter technologies by engineering layer">
        <button
          type="button"
          role="tab"
          aria-selected={filter === 'all'}
          className={`tc-filter-btn${filter === 'all' ? ' is-active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All Layers (06)
        </button>

        {TECH_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={filter === cat.id}
            className={`tc-filter-btn${filter === cat.id ? ' is-active' : ''}`}
            onClick={() => setFilter(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className={`tc-grid${visibleCategories.length === 1 ? ' tc-grid--single' : ''}`}>
        {visibleCategories.map((cat, idx) => (
          <article
            key={cat.id}
            className="tc-cat reveal in"
            style={{ '--dl': `${((idx % 2) * 0.08).toFixed(2)}s` } as React.CSSProperties}
          >
            <div className="tc-cat-head">
              <div className="tc-cat-title">
                <span className={`mega-dot mega-accent-${cat.accent}`} aria-hidden="true" />
                <h3>{cat.heading}</h3>
              </div>
              <a className="tc-cat-link" href={cat.href}>
                Details <span className="arr" aria-hidden="true">→</span>
              </a>
            </div>

            <ul className="tc-items">
              {cat.items.map((tech) => (
                <li key={tech.id + tech.name} className="tc-item">
                  <span className="tc-logo-tile" style={{ background: tech.bg }} aria-hidden="true">
                    <TechLogoSvg id={tech.id} />
                  </span>
                  <span className="tc-item-name">{tech.name}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
