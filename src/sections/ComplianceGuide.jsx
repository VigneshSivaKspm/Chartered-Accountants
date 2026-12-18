import React from 'react';
import { Check } from 'lucide-react';
import { COMPLIANCE_GUIDE_DATA } from '../data/complianceGuide';
import { SectionHeading } from '../components/SectionHeading';
import { ComplianceOverview } from '../components/ComplianceOverview';

export function ComplianceGuide() {
  return (
    <section
      id="compliance-guide"
      className="section-shell bg-ivory border-b border-ledger-border"
    >
      <div className="editorial-container space-y-12">
        <SectionHeading
          eyebrow="Financial Compliance Planning Guide"
          title="Be Organised Before Important Obligations Arrive."
          description="Maintaining ongoing transaction discipline and periodic reconciliations makes engagement-specific statutory preparation calmer and far more predictable."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {COMPLIANCE_GUIDE_DATA.categories.map((cat, idx) => (
            <article
              key={cat.id}
              data-aos="fade-up"
              data-aos-delay={idx * 60}
              className="rounded-[10px] border border-ledger-border bg-pure-white p-6 space-y-4"
            >
              <span className="font-mono text-xs text-bronze">0{idx + 1}</span>
              <h3 className="font-serif text-lg text-midnight leading-snug">
                {cat.title}
              </h3>
              <ul className="space-y-2">
                {cat.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-muted-slate">
                    <Check
                      size={14}
                      strokeWidth={2}
                      aria-hidden="true"
                      className="shrink-0 mt-1 text-deep-green"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div data-aos="fade-up">
          <ComplianceOverview />
        </div>
      </div>
    </section>
  );
}
