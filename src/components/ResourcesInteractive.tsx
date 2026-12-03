import { useState } from 'react';
import {
  INSIGHT_TOPICS,
  LATEST_INSIGHTS,
  RESOURCE_FAQS,
  type InsightTopic,
} from '../data/resources';

export function LatestInsightsGrid() {
  const [topic, setTopic] = useState<InsightTopic>('All');

  const visible =
    topic === 'All'
      ? LATEST_INSIGHTS
      : LATEST_INSIGHTS.filter((item) => item.topic === topic);

  return (
    <div>
      <div className="rs-filter-bar" role="tablist" aria-label="Filter insights by topic">
        {INSIGHT_TOPICS.map((t) => {
          const active = topic === t;
          return (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={active}
              className={`rs-filter-btn${active ? ' is-active' : ''}`}
              onClick={() => setTopic(t)}
            >
              {t}
            </button>
          );
        })}
      </div>

      <div className="rs-ins-grid">
        {visible.map((article) => (
          <a key={article.id} className="rs-ins-col" href={article.href}>
            <div className="rs-ins-thumb" style={{ background: article.tint }}>
              <span>{article.topic}</span>
              <small>{article.readTime}</small>
            </div>
            <h3>
              <span className="ar" aria-hidden="true">→</span>
              {article.title}
            </h3>
            <p>{article.excerpt}</p>
          </a>
        ))}
      </div>
    </div>
  );
}

export function ResourceFaqList() {
  const [openId, setOpenId] = useState<string | null>(RESOURCE_FAQS[0].id);

  return (
    <div className="rs-faq-list">
      {RESOURCE_FAQS.map((item) => {
        const isOpen = openId === item.id;
        const btnId = `rs-faq-b-${item.id}`;
        const panelId = `rs-faq-p-${item.id}`;

        return (
          <div key={item.id} className={`rs-faq-item${isOpen ? ' is-open' : ''}`}>
            <h3>
              <button
                id={btnId}
                type="button"
                className="rs-faq-btn"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
              >
                <span className="rs-faq-arr" aria-hidden="true">↓</span>
                <span className="rs-faq-q">{item.question}</span>
              </button>
            </h3>
            <div id={panelId} className="rs-faq-panel" role="region" aria-labelledby={btnId}>
              <div className="rs-faq-inner">
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
