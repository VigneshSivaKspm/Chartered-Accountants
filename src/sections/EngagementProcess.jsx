import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { EngagementTimeline } from '../components/EngagementTimeline';
import { LedgerLine } from '../components/LedgerLine';

export function EngagementProcess() {
  return (
    <section
      id="engagement-process"
      className="section-shell bg-pure-white border-b border-ledger-border"
    >
      <div className="editorial-container space-y-10">
        <SectionHeading
          eyebrow="Structured Advisory Cadence"
          title="A Structured Approach to Every Professional Engagement."
          description="Seven illustrative chapters outlining how client requirements, financial records, review checkpoints and ongoing communication fit together."
        />

        <LedgerLine label="07 Engagement Chapters" />

        <EngagementTimeline />
      </div>
    </section>
  );
}
