import React from 'react';
import { ACCOUNTING_LEDGER_DATA } from '../data/accountingLedger';

export function LedgerPreview() {
  const { entries, totals, notice } = ACCOUNTING_LEDGER_DATA;

  return (
    <div className="ledger-surface overflow-hidden">
      <div className="px-5 sm:px-7 py-4 bg-midnight text-ivory flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="type-label text-brass">Journal Entry Illustration</p>
          <p className="font-serif text-lg mt-0.5">General Accounting Ledger</p>
        </div>
        <span className="font-mono text-xs text-silver-slate border border-silver-slate/25 px-2.5 py-1 rounded-[4px]">
          Dr = Cr Balanced
        </span>
      </div>

      {/* Desktop & Tablet Tabular Ledger */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-parchment/55 border-b border-ledger-border text-xs font-mono uppercase tracking-wider text-muted-slate">
              <th scope="col" className="py-3.5 px-6 font-medium">
                Particulars
              </th>
              <th scope="col" className="py-3.5 px-6 text-right font-medium w-36">
                Debit
              </th>
              <th scope="col" className="py-3.5 px-6 text-right font-medium w-36">
                Credit
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ledger-border text-[15px]">
            {entries.map((entry) => (
              <tr key={entry.id} className="hover:bg-ivory/70 transition-colors">
                <td className="py-3.5 px-6 text-graphite">{entry.particulars}</td>
                <td className="py-3.5 px-6 text-right font-mono text-midnight tabular-nums">
                  {entry.debit}
                </td>
                <td className="py-3.5 px-6 text-right font-mono text-midnight tabular-nums">
                  {entry.credit}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="ledger-total-row font-semibold text-midnight">
              <td className="py-4 px-6">{totals.particulars}</td>
              <td className="py-4 px-6 text-right font-mono tabular-nums">
                {totals.debit}
              </td>
              <td className="py-4 px-6 text-right font-mono tabular-nums">
                {totals.credit}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Mobile Stacked Ledger Rows */}
      <div className="sm:hidden divide-y divide-ledger-border">
        {entries.map((entry) => (
          <div key={entry.id} className="p-4 space-y-2">
            <p className="text-[15px] font-medium text-graphite">{entry.particulars}</p>
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-muted-slate">
                Debit: <strong className="text-midnight">{entry.debit}</strong>
              </span>
              <span className="text-muted-slate">
                Credit: <strong className="text-midnight">{entry.credit}</strong>
              </span>
            </div>
          </div>
        ))}
        <div className="p-4 ledger-total-row flex items-center justify-between text-sm font-semibold text-midnight">
          <span>{totals.particulars}</span>
          <span className="font-mono tabular-nums">
            Dr {totals.debit} / Cr {totals.credit}
          </span>
        </div>
      </div>

      <div className="px-5 sm:px-6 py-3 bg-ivory border-t border-ledger-border">
        <p className="text-xs font-mono text-muted-slate">{notice}</p>
      </div>
    </div>
  );
}
