import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceExplorer } from '../components/ServiceExplorer';
import { LedgerLine } from '../components/LedgerLine';

export function Services() {
  return (
    <section
      id="services"
      className="section-shell bg-ivory border-b border-ledger-border"
    >
      <div className="editorial-container space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Practice Directory"
            title="Professional Financial Services for Every Stage of Growth."
            description="Select any of the twelve illustrative service areas below to review scope highlights, documentation concepts and related financial communication."
          />
          <p className="font-mono text-xs text-muted-slate shrink-0">
            12 Illustrative Service Categories
          </p>
        </div>

        <LedgerLine />

        <div data-aos="fade-up">
          <ServiceExplorer />
        </div>
      </div>
    </section>
  );
}
