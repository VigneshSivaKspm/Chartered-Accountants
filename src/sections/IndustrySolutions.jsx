import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { IndustrySelector } from '../components/IndustrySelector';

export function IndustrySolutions() {
  return (
    <section
      id="industries"
      className="section-shell bg-pure-white border-b border-ledger-border"
    >
      <div className="editorial-container space-y-10">
        <SectionHeading
          eyebrow="Industry-Specific Accountancy Solutions"
          title="Different Businesses. Different Financial Requirements."
          description="Select an industry sector below to view illustrative accounting concepts, reporting focus areas and documentation considerations tailored to that operating model."
        />

        <div data-aos="fade-up">
          <IndustrySelector />
        </div>
      </div>
    </section>
  );
}
