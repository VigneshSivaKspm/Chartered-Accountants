import React from 'react';

export function FinancialChart({ type = 'pnl', data }) {
  if (type === 'hero') {
    return (
      <div className="space-y-3" aria-label="Illustrative financial bar comparison">
        {data.map((item) => (
          <div key={item.label} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-slate font-medium">{item.label}</span>
              <span className="font-mono font-medium text-midnight tabular-nums">
                {item.amount}
              </span>
            </div>
            <div className="h-2 w-full rounded-[3px] bg-parchment overflow-hidden">
              <div
                className={`h-full rounded-[3px] transition-all duration-500 ${
                  item.tone === 'positive'
                    ? 'bg-deep-green'
                    : item.tone === 'muted'
                      ? 'bg-executive-blue/65'
                      : 'bg-midnight'
                }`}
                style={{ width: `${item.ratio}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'pnl') {
    const items = [
      { label: 'Revenue', amount: '₹24,00,000', pct: 100, color: '#142638' },
      { label: 'COGS', amount: '₹12,00,000', pct: 50, color: '#5B6670' },
      { label: 'Gross Profit', amount: '₹12,00,000', pct: 50, color: '#28445A' },
      { label: 'Operating Exp.', amount: '₹7,20,000', pct: 30, color: '#806536' },
      { label: 'Operating Profit', amount: '₹4,80,000', pct: 20, color: '#315F4D' },
    ];

    return (
      <div className="space-y-3.5" role="region" aria-label="Illustrative Profit and Loss proportion chart">
        <p className="type-label text-bronze">Proportion to Revenue (100% = ₹24,00,000)</p>
        {items.map((item) => (
          <div key={item.label} className="space-y-1">
            <div className="flex items-center justify-between text-xs sm:text-[13px]">
              <span className="font-medium text-graphite">{item.label}</span>
              <span className="font-mono text-midnight tabular-nums">
                {item.amount} <span className="text-muted-slate">({item.pct}%)</span>
              </span>
            </div>
            <div className="h-2.5 w-full rounded-[3px] bg-parchment/80 overflow-hidden">
              <div
                className="h-full rounded-[3px]"
                style={{ width: `${item.pct}%`, backgroundColor: item.color }}
              />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'balance-sheet') {
    return (
      <div className="space-y-4" role="region" aria-label="Illustrative Balance Sheet equilibrium visual">
        <p className="type-label text-bronze">Structural Balance: ₹15,00,000 = ₹15,00,000</p>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="font-semibold text-midnight">Assets Composition</span>
              <span className="font-mono text-midnight tabular-nums">₹15,00,000</span>
            </div>
            <div className="flex h-4 w-full rounded-[4px] overflow-hidden border border-ledger-border">
              <div style={{ width: '20%' }} className="bg-deep-green" title="Cash and Bank: ₹3,00,000" />
              <div style={{ width: '13.33%' }} className="bg-executive-blue" title="Receivables: ₹2,00,000" />
              <div style={{ width: '23.33%' }} className="bg-brass" title="Inventory: ₹3,50,000" />
              <div style={{ width: '43.34%' }} className="bg-midnight" title="Equipment & Other: ₹6,50,000" />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="font-semibold text-midnight">Liabilities &amp; Owner&apos;s Equity</span>
              <span className="font-mono text-midnight tabular-nums">₹15,00,000</span>
            </div>
            <div className="flex h-4 w-full rounded-[4px] overflow-hidden border border-ledger-border">
              <div style={{ width: '16.67%' }} className="bg-muted-slate" title="Trade Payables: ₹2,50,000" />
              <div style={{ width: '26.67%' }} className="bg-executive-blue/75" title="Borrowings: ₹4,00,000" />
              <div style={{ width: '56.66%' }} className="bg-deep-green" title="Owner's Equity: ₹8,50,000" />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 text-[11px] text-muted-slate pt-1">
          <span>Cash 20% • Receivables 13%</span>
          <span>Inventory 23% • Equipment 43%</span>
          <span>Payables 17% • Borrowings 27%</span>
          <span>Owner&apos;s Equity 57% (rounded)</span>
        </div>
      </div>
    );
  }

  if (type === 'cash-flow') {
    const flows = [
      { label: 'Opening Cash', val: '₹2,00,000', width: 50, color: '#28445A' },
      { label: 'Operating (+)', val: '+₹2,50,000', width: 62.5, color: '#315F4D' },
      { label: 'Investing (-)', val: '-₹1,00,000', width: 25, color: '#806536' },
      { label: 'Financing (-)', val: '-₹50,000', width: 12.5, color: '#5B6670' },
      { label: 'Closing Cash', val: '₹3,00,000', width: 75, color: '#142638' },
    ];
    return (
      <div className="space-y-3" role="region" aria-label="Illustrative Cash Flow bridge">
        <p className="type-label text-bronze">Cash Movement Summary</p>
        {flows.map((f) => (
          <div key={f.label} className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-graphite font-medium">{f.label}</span>
              <span className="font-mono text-midnight tabular-nums">{f.val}</span>
            </div>
            <div className="h-2 w-full rounded-[3px] bg-parchment">
              <div
                className="h-full rounded-[3px]"
                style={{ width: `${f.width}%`, backgroundColor: f.color }}
              />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // GST Reconciliation proportion visual
  return (
    <div className="space-y-3" role="region" aria-label="Illustrative GST invoice reconciliation ratio">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-graphite">Invoice Matching Ratio</span>
        <span className="font-mono text-midnight tabular-nums">115 / 120 Matched (5 for Review)</span>
      </div>
      <div className="flex h-3.5 w-full rounded-[4px] overflow-hidden border border-ledger-border bg-parchment">
        <div
          style={{ width: '95.83%' }}
          className="bg-deep-green"
          title="Matched Sales Invoices: 115"
        />
        <div
          style={{ width: '4.17%' }}
          className="bg-brass"
          title="Records Requiring Review: 5"
        />
      </div>
      <div className="flex items-center justify-between text-xs text-muted-slate">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-deep-green" /> Matched: 115
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-brass" /> Requiring Review: 5
        </span>
      </div>
    </div>
  );
}
