import React from 'react';
import { CalendarDays } from 'lucide-react';
import { COMPLIANCE_GUIDE_DATA } from '../data/complianceGuide';
import { DemoNotice } from './DemoNotice';

export function ComplianceOverview() {
  return (
    <div className="rounded-[12px] border border-ledger-border bg-pure-white overflow-hidden shadow-[0_14px_34px_-22px_rgba(20,38,56,0.18)]">
      <div className="px-6 py-5 bg-midnight text-ivory flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <CalendarDays size={20} strokeWidth={1.75} aria-hidden="true" className="text-brass" />
          <div>
            <p className="type-label text-brass">Static Annual Planning Board</p>
            <h3 className="font-serif text-lg sm:text-xl">
              Illustrative Compliance Readiness Sequence
            </h3>
          </div>
        </div>
        <span className="font-mono text-xs text-silver-slate border border-silver-slate/25 px-3 py-1 rounded-[4px]">
          Non-Statutory Guide
        </span>
      </div>

      <div className="divide-y divide-ledger-border">
        {COMPLIANCE_GUIDE_DATA.planningBoard.map((row, idx) => (
          <div
            key={row.title}
            className="px-6 py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-center hover:bg-ivory/70 transition-colors"
          >
            <div className="md:col-span-3 flex items-center gap-2.5">
              <span className="font-mono text-xs text-bronze">
                0{idx + 1}
              </span>
              <span className="text-xs font-mono uppercase tracking-wider text-muted-slate">
                {row.phase}
              </span>
            </div>
            <div className="md:col-span-4">
              <p className="font-serif text-base text-midnight">{row.title}</p>
            </div>
            <div className="md:col-span-5">
              <p className="text-sm text-muted-slate">{row.focus}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="px-6 py-4 bg-ivory border-t border-ledger-border">
        <DemoNotice>{COMPLIANCE_GUIDE_DATA.notice}</DemoNotice>
      </div>
    </div>
  );
}
