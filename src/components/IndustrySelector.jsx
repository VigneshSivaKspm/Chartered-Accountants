import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { INDUSTRIES_DATA } from '../data/industries';
import { Button } from './Button';
import { DemoNotice } from './DemoNotice';

export function IndustrySelector() {
  const [selectedId, setSelectedId] = useState(INDUSTRIES_DATA[0].id);
  const current =
    INDUSTRIES_DATA.find((item) => item.id === selectedId) || INDUSTRIES_DATA[0];

  return (
    <div className="space-y-8">
      {/* Industry Selector Pills */}
      <div
        role="tablist"
        aria-label="Industries represented"
        className="flex flex-wrap gap-2.5"
      >
        {INDUSTRIES_DATA.map((ind) => {
          const isSelected = ind.id === selectedId;
          return (
            <button
              key={ind.id}
              role="tab"
              type="button"
              id={`industry-tab-${ind.id}`}
              aria-selected={isSelected}
              aria-controls={`industry-panel-${ind.id}`}
              onClick={() => setSelectedId(ind.id)}
              className={`min-h-[44px] px-4 py-2 rounded-[6px] text-sm font-medium transition-all flex items-center gap-2 ${
                isSelected
                  ? 'bg-midnight text-ivory shadow-sm'
                  : 'bg-pure-white text-graphite border border-ledger-border hover:border-midnight'
              }`}
            >
              <span
                className={`font-mono text-xs ${
                  isSelected ? 'text-brass' : 'text-bronze'
                }`}
              >
                {ind.code}
              </span>
              <span>{ind.name}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Industry Detail Card */}
      <div
        role="tabpanel"
        id={`industry-panel-${current.id}`}
        aria-labelledby={`industry-tab-${current.id}`}
        className="rounded-[12px] border border-ledger-border bg-pure-white overflow-hidden shadow-[0_14px_34px_-20px_rgba(20,38,56,0.16)]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 relative min-h-[250px] lg:min-h-[380px] bg-parchment overflow-hidden editorial-image-zoom">
            <img
              src={current.image}
              alt={current.imageAlt}
              loading="lazy"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-deep-navy/80 to-transparent">
              <p className="font-mono text-xs text-ivory/90">
                Sector {current.code} — {current.name}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div>
                <p className="type-label text-bronze mb-2">
                  Industry Accountancy Overview
                </p>
                <h3 className="type-service text-midnight">{current.name}</h3>
              </div>

              <p className="type-body text-muted-slate">{current.overview}</p>

              <div>
                <h4 className="type-label text-midnight mb-3">
                  Relevant Accounting Concepts
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                  {current.concepts.map((concept) => (
                    <li
                      key={concept}
                      className="flex items-start gap-2 text-[15px] text-graphite"
                    >
                      <Check
                        size={15}
                        strokeWidth={2}
                        aria-hidden="true"
                        className="shrink-0 mt-1 text-deep-green"
                      />
                      <span>{concept}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[8px] bg-ivory border border-ledger-border p-4">
                <p className="type-label text-bronze mb-1">
                  Reporting Considerations
                </p>
                <p className="text-sm text-graphite leading-relaxed">
                  {current.reportingConsiderations}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-ledger-border">
              <DemoNotice>
                Actual professional requirements may differ according to the organisation and applicable rules.
              </DemoNotice>
              <Button href="#contact" variant="primary" className="shrink-0">
                {current.cta}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
