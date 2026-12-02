import { useState } from 'react';
import { FAQS } from '../data/home';

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="faq-list reveal in" id="faqList">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        const btnId = `faq-b${idx + 1}`;
        const panelId = `faq-p${idx + 1}`;

        return (
          <div key={btnId} className={`faq-item${isOpen ? ' is-open' : ''}`}>
            <h3>
              <button
                className="faq-btn"
                type="button"
                id={btnId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
              >
                <span className="faq-arr" aria-hidden="true">
                  ↓
                </span>
                <span className="faq-q">{item.question}</span>
              </button>
            </h3>
            <div className="faq-panel" id={panelId} role="region" aria-labelledby={btnId}>
              <div className="faq-inner">
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
