import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS_DATA } from '../data/faqs';

export function FAQAccordion() {
  const [openId, setOpenId] = useState(FAQS_DATA[0].id);

  return (
    <div className="divide-y divide-ledger-border border-y border-ledger-border">
      {FAQS_DATA.map((faq, idx) => {
        const isOpen = openId === faq.id;
        return (
          <div key={faq.id} className="py-1">
            <h3 className="m-0">
              <button
                type="button"
                id={`faq-btn-${faq.id}`}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${faq.id}`}
                onClick={() => setOpenId(isOpen ? '' : faq.id)}
                className="w-full min-h-[58px] py-4 px-2 sm:px-3 flex items-center justify-between gap-4 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass rounded-[6px]"
              >
                <div className="flex items-baseline gap-3.5">
                  <span className="font-mono text-xs text-bronze shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-serif text-[17px] sm:text-lg text-midnight group-hover:text-executive-blue transition-colors">
                    {faq.question}
                  </span>
                </div>
                <ChevronDown
                  size={19}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className={`shrink-0 text-muted-slate transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-midnight' : ''
                  }`}
                />
              </button>
            </h3>

            <div
              id={`faq-panel-${faq.id}`}
              role="region"
              aria-labelledby={`faq-btn-${faq.id}`}
              hidden={!isOpen}
              className="pb-5 pl-9 pr-4 sm:pl-10 sm:pr-8"
            >
              <p className="type-body text-muted-slate leading-relaxed">
                {faq.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
