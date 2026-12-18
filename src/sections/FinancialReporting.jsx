import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { FinancialReportTabs } from '../components/FinancialReportTabs';
import { LedgerLine } from '../components/LedgerLine';

export function FinancialReporting() {
  return (
    <section
      id="financial-reporting"
      className="section-shell bg-ivory border-b border-ledger-border"
    >
      <div className="editorial-container space-y-10">
        <SectionHeading
          eyebrow="Financial Reporting Demonstration"
          title="Understand Your Business Through Its Numbers."
          description="Explore simplified, internally balanced Profit and Loss, Balance Sheet and Cash Flow schedules designed to show how clear financial communication supports business insight."
        />

        <LedgerLine label="Interactive Statement Preview" />

        <div data-aos="fade-up">
          <FinancialReportTabs />
        </div>
      </div>
    </section>
  );
}
