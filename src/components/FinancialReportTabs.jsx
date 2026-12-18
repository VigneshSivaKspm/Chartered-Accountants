import React, { useState } from 'react';
import { FINANCIAL_STATEMENTS_DATA } from '../data/financialStatements';
import { FinancialStatement } from './FinancialStatement';
import { DemoNotice } from './DemoNotice';

const TABS = [
  { id: 'pnl', label: 'Profit and Loss' },
  { id: 'balance-sheet', label: 'Balance Sheet' },
  { id: 'cash-flow', label: 'Cash Flow' },
  { id: 'overview', label: 'Financial Overview' },
];

export function FinancialReportTabs() {
  const [activeTab, setActiveTab] = useState('pnl');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-ledger-border pb-4">
        <div
          role="tablist"
          aria-label="Illustrative Financial Statements"
          className="flex flex-wrap gap-2"
        >
          {TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                id={`report-tab-${tab.id}`}
                aria-selected={isSelected}
                aria-controls={`report-panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[44px] px-4 sm:px-5 py-2.5 rounded-[6px] text-sm font-semibold transition-all ${
                  isSelected
                    ? 'bg-midnight text-ivory shadow-sm'
                    : 'bg-pure-white text-graphite border border-ledger-border hover:border-midnight'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <DemoNotice variant="green">
          Simplified Fictional Statement Data
        </DemoNotice>
      </div>

      <div
        role="tabpanel"
        id={`report-panel-${activeTab}`}
        aria-labelledby={`report-tab-${activeTab}`}
      >
        <FinancialStatement activeTab={activeTab} />
      </div>

      <p className="text-xs font-mono text-muted-slate pt-1">
        {FINANCIAL_STATEMENTS_DATA.notice}
      </p>
    </div>
  );
}
