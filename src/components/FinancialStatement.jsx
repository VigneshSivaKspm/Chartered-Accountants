import React from 'react';
import { FINANCIAL_STATEMENTS_DATA } from '../data/financialStatements';
import { FinancialChart } from './FinancialChart';

export function FinancialStatement({ activeTab }) {
  const { profitAndLoss, balanceSheet, cashFlow, overview } = FINANCIAL_STATEMENTS_DATA;

  if (activeTab === 'pnl') {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 ledger-surface p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-midnight/20">
            <div>
              <h3 className="font-serif text-xl text-midnight">{profitAndLoss.title}</h3>
              <p className="text-xs font-mono text-muted-slate mt-1">{profitAndLoss.subtitle}</p>
            </div>
            <span className="type-label text-bronze">INR (₹)</span>
          </div>

          <div className="divide-y divide-ledger-border mt-2">
            {profitAndLoss.rows.map((row) => {
              const isTotal = row.type === 'total';
              const isSubtotal = row.type === 'subtotal';
              return (
                <div
                  key={row.label}
                  className={`py-3.5 px-2 flex items-center justify-between gap-4 ${
                    isTotal
                      ? 'ledger-total-row font-semibold text-midnight mt-1'
                      : isSubtotal
                        ? 'bg-parchment/35 font-semibold text-midnight'
                        : 'text-graphite'
                  }`}
                >
                  <span className="text-[15px]">{row.label}</span>
                  <span className="font-mono text-base sm:text-[17px] tabular-nums">
                    {row.amount}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-5 rounded-[8px] bg-soft-green border border-deep-green/20 px-4 py-3.5 flex items-center justify-between">
            <span className="text-sm font-semibold text-deep-green">
              {profitAndLoss.highlightLabel}
            </span>
            <span className="font-mono text-lg font-semibold text-deep-green tabular-nums">
              {profitAndLoss.highlightValue}
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-[10px] border border-ledger-border bg-pure-white p-6">
            <FinancialChart type="pnl" />
          </div>
          <div className="rounded-[10px] border border-ledger-border bg-parchment/45 p-6 space-y-2">
            <p className="type-label text-bronze">Statement Interpretation</p>
            <p className="text-[15px] leading-relaxed text-graphite">
              {profitAndLoss.explanation}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (activeTab === 'balance-sheet') {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 ledger-surface p-6 sm:p-8 space-y-7">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-midnight/20">
            <div>
              <h3 className="font-serif text-xl text-midnight">{balanceSheet.title}</h3>
              <p className="text-xs font-mono text-muted-slate mt-1">{balanceSheet.subtitle}</p>
            </div>
            <span className="type-label text-bronze">INR (₹)</span>
          </div>

          {/* Assets */}
          <div>
            <h4 className="type-label text-midnight mb-2">Assets</h4>
            <div className="divide-y divide-ledger-border border-t border-ledger-border">
              {balanceSheet.assets.map((item) => (
                <div key={item.label} className="py-3 px-2 flex items-center justify-between gap-4">
                  <span className="text-[15px] text-graphite">{item.label}</span>
                  <span className="font-mono text-base text-midnight tabular-nums">{item.amount}</span>
                </div>
              ))}
              <div className="py-3.5 px-2 flex items-center justify-between gap-4 ledger-total-row font-semibold text-midnight">
                <span>{balanceSheet.totalAssets.label}</span>
                <span className="font-mono text-base sm:text-[17px] tabular-nums">
                  {balanceSheet.totalAssets.amount}
                </span>
              </div>
            </div>
          </div>

          {/* Liabilities & Equity */}
          <div>
            <h4 className="type-label text-midnight mb-2">Liabilities and Equity</h4>
            <div className="divide-y divide-ledger-border border-t border-ledger-border">
              {balanceSheet.liabilitiesAndEquity.map((item) => (
                <div key={item.label} className="py-3 px-2 flex items-center justify-between gap-4">
                  <span className="text-[15px] text-graphite">{item.label}</span>
                  <span className="font-mono text-base text-midnight tabular-nums">{item.amount}</span>
                </div>
              ))}
              <div className="py-3.5 px-2 flex items-center justify-between gap-4 ledger-total-row font-semibold text-midnight">
                <span>{balanceSheet.totalLiabilitiesAndEquity.label}</span>
                <span className="font-mono text-base sm:text-[17px] tabular-nums">
                  {balanceSheet.totalLiabilitiesAndEquity.amount}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-[10px] border border-ledger-border bg-pure-white p-6">
            <FinancialChart type="balance-sheet" />
          </div>
          <div className="rounded-[10px] border border-ledger-border bg-parchment/45 p-6 space-y-2">
            <p className="type-label text-bronze">Statement Interpretation</p>
            <p className="text-[15px] leading-relaxed text-graphite">
              {balanceSheet.explanation}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (activeTab === 'cash-flow') {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 ledger-surface p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-midnight/20">
            <div>
              <h3 className="font-serif text-xl text-midnight">{cashFlow.title}</h3>
              <p className="text-xs font-mono text-muted-slate mt-1">{cashFlow.subtitle}</p>
            </div>
            <span className="type-label text-bronze">INR (₹)</span>
          </div>

          <div className="divide-y divide-ledger-border mt-2">
            {cashFlow.rows.map((row) => {
              const isTotal = row.type === 'total';
              return (
                <div
                  key={row.label}
                  className={`py-3.5 px-2 flex items-center justify-between gap-4 ${
                    isTotal ? 'ledger-total-row font-semibold text-midnight mt-1' : 'text-graphite'
                  }`}
                >
                  <span className="text-[15px]">{row.label}</span>
                  <span
                    className={`font-mono text-base sm:text-[17px] tabular-nums ${
                      row.type === 'positive'
                        ? 'text-deep-green font-medium'
                        : row.type === 'negative'
                          ? 'text-bronze'
                          : 'text-midnight'
                    }`}
                  >
                    {row.amount}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-[10px] border border-ledger-border bg-pure-white p-6">
            <FinancialChart type="cash-flow" />
          </div>
          <div className="rounded-[10px] border border-ledger-border bg-parchment/45 p-6 space-y-2">
            <p className="type-label text-bronze">Statement Interpretation</p>
            <p className="text-[15px] leading-relaxed text-graphite">
              {cashFlow.explanation}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {overview.cards.map((card) => (
          <div
            key={card.label}
            className="ledger-surface p-6 flex flex-col justify-between gap-3"
          >
            <p className="type-label text-bronze">{card.label}</p>
            <p className="font-mono text-2xl sm:text-[26px] font-semibold text-midnight tabular-nums">
              {card.value}
            </p>
            <p className="text-sm text-muted-slate leading-relaxed">{card.note}</p>
          </div>
        ))}
      </div>

      <div className="rounded-[10px] border border-ledger-border bg-pure-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="type-label text-bronze">{overview.title}</p>
          <p className="type-body text-graphite">{overview.explanation}</p>
        </div>
        <div className="rounded-[8px] bg-soft-green border border-deep-green/20 px-5 py-4 shrink-0">
          <p className="text-xs font-mono text-deep-green uppercase tracking-wider">
            Reconciled Closing Cash
          </p>
          <p className="font-mono text-xl font-semibold text-deep-green tabular-nums mt-1">
            ₹3,00,000
          </p>
        </div>
      </div>
    </div>
  );
}
