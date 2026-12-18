import React from 'react';
import { STATISTICS_DATA } from '../data/statistics';
import { DemoNotice } from '../components/DemoNotice';

export function Statistics() {
  return (
    <section
      aria-label="Illustrative practice capabilities and statistics"
      className="bg-pure-white border-b border-ledger-border py-16 md:py-20"
    >
      <div className="editorial-container space-y-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-ledger-border">
          <div>
            <p className="type-label text-bronze">Demonstration Overview</p>
            <h2 className="font-serif text-2xl sm:text-3xl text-midnight mt-1">
              Illustrative Practice Dimensions
            </h2>
          </div>
          <DemoNotice>{STATISTICS_DATA.notice}</DemoNotice>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-ledger-border gap-y-8 lg:gap-y-0">
          {STATISTICS_DATA.items.map((stat, idx) => (
            <div
              key={stat.id}
              data-aos="fade-up"
              data-aos-delay={idx * 60}
              className="pt-4 sm:pt-0 lg:px-6 first:lg:pl-0 last:lg:pr-0 space-y-2"
            >
              <p className="type-stat text-midnight">{stat.value}</p>
              <p className="text-sm font-medium text-muted-slate">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <p className="text-xs text-muted-slate border-t border-ledger-border pt-5">
          {STATISTICS_DATA.conductNote}
        </p>
      </div>
    </section>
  );
}
