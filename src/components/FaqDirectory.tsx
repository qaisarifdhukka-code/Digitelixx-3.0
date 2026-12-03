import { useEffect, useMemo, useState } from 'react';
import { FAQ_CATEGORIES, type FaqCategoryId } from '../data/faqs';

type ActiveCat = 'all' | FaqCategoryId;

export default function FaqDirectory() {
  const [activeCat, setActiveCat] = useState<ActiveCat>('all');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(FAQ_CATEGORIES[0].items[0].id);

  useEffect(() => {
    const onCat = (e: Event) => {
      const val = (e as CustomEvent<{ category: ActiveCat }>).detail?.category;
      if (val) setActiveCat(val);
    };
    const onSearch = (e: Event) => {
      const val = (e as CustomEvent<{ query: string }>).detail?.query;
      if (typeof val === 'string') setQuery(val);
    };
    window.addEventListener('dx:faq-category', onCat);
    window.addEventListener('dx:faq-search', onSearch);
    return () => {
      window.removeEventListener('dx:faq-category', onCat);
      window.removeEventListener('dx:faq-search', onSearch);
    };
  }, []);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    return FAQ_CATEGORIES.filter((cat) => activeCat === 'all' || cat.id === activeCat)
      .map((cat) => {
        if (!normalizedQuery) return cat;
        const matchingItems = cat.items.filter(
          (item) =>
            item.question.toLowerCase().includes(normalizedQuery) ||
            item.answer.toLowerCase().includes(normalizedQuery) ||
            cat.title.toLowerCase().includes(normalizedQuery),
        );
        return { ...cat, items: matchingItems };
      })
      .filter((cat) => cat.items.length > 0);
  }, [activeCat, normalizedQuery]);

  const totalVisible = filteredCategories.reduce((sum, cat) => sum + cat.items.length, 0);

  const resetFilters = () => {
    setActiveCat('all');
    setQuery('');
    window.dispatchEvent(new CustomEvent('dx:faq-reset'));
  };

  const handleRailClick = (id: FaqCategoryId) => {
    if (activeCat !== 'all' && activeCat !== id) {
      setActiveCat(id);
      window.dispatchEvent(new CustomEvent('dx:faq-sync-cat', { detail: { category: id } }));
      return;
    }
    const target = document.getElementById(`faq-cat-${id}`);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="fq-dir-grid">
      <aside className="fq-rail" aria-label="FAQ topic categories">
        <span className="label fq-rail-label">TOPIC INDEX</span>
        <nav className="fq-rail-list">
          {FAQ_CATEGORIES.map((cat) => {
            const isSelected = activeCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                className={`fq-rail-item${isSelected ? ' is-active' : ''}`}
                onClick={() => handleRailClick(cat.id)}
              >
                <span className={`mega-dot mega-accent-${cat.accent}`} aria-hidden="true" />
                <span className="fq-rail-num">{cat.num}</span>
                <span className="fq-rail-title">{cat.shortLabel}</span>
                <span className="fq-rail-count">{String(cat.items.length).padStart(2, '0')}</span>
              </button>
            );
          })}
        </nav>

        <div className="fq-rail-cta">
          <p>Looking for scope guidance tailored to your project?</p>
          <a href="/company/contact-us/">
            Ask our engineering lead <span className="arr" aria-hidden="true">→</span>
          </a>
        </div>
      </aside>

      <div className="fq-content">
        {(normalizedQuery || activeCat !== 'all') && (
          <div className="fq-status-bar" role="status" aria-live="polite">
            <span>
              Showing <strong>{totalVisible}</strong> question{totalVisible === 1 ? '' : 's'}
              {activeCat !== 'all'
                ? ` in ${FAQ_CATEGORIES.find((c) => c.id === activeCat)?.title ?? ''}`
                : ''}
              {normalizedQuery ? ` matching "${query.trim()}"` : ''}
            </span>
            <button type="button" className="fq-reset-btn" onClick={resetFilters}>
              Show all 20 topics ×
            </button>
          </div>
        )}

        {filteredCategories.length === 0 ? (
          <div className="fq-empty">
            <h3>No matching questions found for &ldquo;{query.trim()}&rdquo;.</h3>
            <p>
              Try a broader keyword like <em>timelines</em>, <em>ownership</em>, <em>APIs</em>, or <em>pricing</em> — or
              ask our engineering team directly.
            </p>
            <div className="fq-empty-actions">
              <button type="button" className="btn btn-dark btn-sm" onClick={resetFilters}>
                Reset search
              </button>
              <a className="fq-empty-link" href="/company/contact-us/">
                Send your question →
              </a>
            </div>
          </div>
        ) : (
          <div className="fq-groups">
            {filteredCategories.map((cat) => (
              <section key={cat.id} id={`faq-cat-${cat.id}`} className="fq-group">
                <div className="fq-group-head">
                  <div className="fq-group-title">
                    <span className={`mega-dot mega-accent-${cat.accent}`} aria-hidden="true" />
                    <span className="fq-group-num">{cat.num}</span>
                    <h2>{cat.title}</h2>
                  </div>
                  <span className="fq-group-count">
                    {String(cat.items.length).padStart(2, '0')} QUESTIONS
                  </span>
                </div>

                <div className="fq-acc-list">
                  {cat.items.map((item) => {
                    const isOpen = openId === item.id;
                    const btnId = `fq-btn-${item.id}`;
                    const panelId = `fq-panel-${item.id}`;

                    return (
                      <div key={item.id} className={`fq-item${isOpen ? ' is-open' : ''}`}>
                        <h3>
                          <button
                            id={btnId}
                            type="button"
                            className="fq-btn"
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            onClick={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
                          >
                            <span className="fq-arr" aria-hidden="true">
                              ↓
                            </span>
                            <span className="fq-q">{item.question}</span>
                          </button>
                        </h3>
                        <div id={panelId} className="fq-panel" role="region" aria-labelledby={btnId}>
                          <div className="fq-inner">
                            <p>{item.answer}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
