import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { FAQAccordion } from '../components/FAQAccordion';

export function FAQ() {
  return (
    <section
      id="faq"
      className="section-shell bg-pure-white border-b border-ledger-border"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 space-y-4">
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title="Financial Questions. Clear Professional Information."
              description="Common questions regarding the accounting, taxation, reporting and demonstration scope of LEO Advisory."
            />
          </div>

          <div className="lg:col-span-8">
            <FAQAccordion />
          </div>
        </div>
      </div>
    </section>
  );
}
