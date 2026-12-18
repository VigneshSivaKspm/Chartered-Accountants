import React from 'react';
import { Check } from 'lucide-react';
import { BUSINESS_STRUCTURES_DATA } from '../data/businessStructures';
import { SectionHeading } from '../components/SectionHeading';
import { BusinessStructureSelector } from '../components/BusinessStructureSelector';
import { Button } from '../components/Button';

export function BusinessRegistration() {
  return (
    <section
      id="business-registration"
      className="section-shell bg-ivory border-b border-ledger-border"
    >
      <div className="editorial-container space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Business Registration & Compliance"
            title="Every Business Begins With Important Foundations."
            description="Explore general educational descriptions of business entity structures alongside the documentation and compliance concepts associated with establishing an enterprise."
          />
          <Button href="#contact" variant="primary" className="self-start lg:self-auto shrink-0">
            Explore Business Establishment
          </Button>
        </div>

        <div data-aos="fade-up">
          <BusinessStructureSelector />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            data-aos="fade-up"
            className="rounded-[10px] border border-ledger-border bg-pure-white p-6 sm:p-8 space-y-4"
          >
            <p className="type-label text-bronze">Formation Support Concepts</p>
            <h3 className="font-serif text-xl text-midnight">
              Preparing for Entity Establishment
            </h3>
            <ul className="space-y-2.5">
              {BUSINESS_STRUCTURES_DATA.formationSupportConcepts.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[15px] text-graphite">
                  <Check
                    size={16}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="shrink-0 mt-1 text-deep-green"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="80"
            className="rounded-[10px] border border-ledger-border bg-pure-white p-6 sm:p-8 space-y-4"
          >
            <p className="type-label text-bronze">Corporate Compliance Concepts</p>
            <h3 className="font-serif text-xl text-midnight">
              Ongoing Governance &amp; Reporting
            </h3>
            <ul className="space-y-2.5">
              {BUSINESS_STRUCTURES_DATA.corporateComplianceConcepts.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[15px] text-graphite">
                  <Check
                    size={16}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="shrink-0 mt-1 text-deep-green"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
