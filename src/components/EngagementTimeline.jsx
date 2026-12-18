import React from 'react';
import { ENGAGEMENT_PROCESS_DATA } from '../data/engagementProcess';

export function EngagementTimeline() {
  return (
    <div className="space-y-8">
      {/* Desktop Multi-Column Editorial Chapter Flow */}
      <div className="hidden lg:grid lg:grid-cols-7 gap-4">
        {ENGAGEMENT_PROCESS_DATA.map((item, idx) => (
          <article
            key={item.stage}
            data-aos="fade-up"
            data-aos-delay={idx * 60}
            className={`rounded-[10px] border border-ledger-border bg-pure-white p-5 flex flex-col justify-between gap-5 ${
              idx % 2 === 1 ? 'lg:mt-6' : ''
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-ledger-border pb-3">
                <span className="font-mono text-xs text-bronze">
                  Stage {item.stage}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-brass" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl text-midnight">{item.title}</h3>
            </div>
            <p className="text-sm text-muted-slate leading-relaxed">
              {item.description}
            </p>
          </article>
        ))}
      </div>

      {/* Mobile & Tablet Accessible Vertical Timeline */}
      <ol className="lg:hidden relative border-l-2 border-ledger-border ml-3 pl-6 space-y-6">
        {ENGAGEMENT_PROCESS_DATA.map((item) => (
          <li key={item.stage} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-midnight border-2 border-ivory ring-1 ring-brass"
            />
            <div className="rounded-[10px] border border-ledger-border bg-pure-white p-5 space-y-2">
              <span className="type-label text-bronze">Stage {item.stage}</span>
              <h3 className="font-serif text-xl text-midnight">{item.title}</h3>
              <p className="text-[15px] text-muted-slate leading-relaxed">
                {item.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
