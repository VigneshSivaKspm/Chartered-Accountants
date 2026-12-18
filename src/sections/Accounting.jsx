import React from 'react';
import { Check } from 'lucide-react';
import { ACCOUNTING_LEDGER_DATA } from '../data/accountingLedger';
import { SectionHeading } from '../components/SectionHeading';
import { LedgerPreview } from '../components/LedgerPreview';
import { Button } from '../components/Button';

export function Accounting() {
  return (
    <section
      id="accounting"
      className="section-shell bg-parchment/75 border-b border-ledger-border"
    >
      <div className="editorial-container space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6" data-aos="fade-up">
            <SectionHeading
              eyebrow="Accounting & Bookkeeping"
              title="Every Transaction. A Clearer Financial Picture."
              description="Organised accounting transforms raw transaction records into structured balances so individuals and business owners can review performance with clarity."
            />

            <div className="rounded-[10px] border border-ledger-border bg-pure-white p-6 space-y-4">
              <h3 className="type-label text-bronze">Key Accounting Service Areas</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
                {ACCOUNTING_LEDGER_DATA.serviceAreas.map((area) => (
                  <li key={area} className="flex items-start gap-2 text-sm text-graphite">
                    <Check
                      size={15}
                      strokeWidth={2}
                      aria-hidden="true"
                      className="shrink-0 mt-0.5 text-deep-green"
                    />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button href="#contact" variant="primary">
              Discover Accounting Support
            </Button>
          </div>

          <div className="lg:col-span-7" data-aos="fade-up" data-aos-delay="100">
            <LedgerPreview />
          </div>
        </div>

        {/* 5-Stage Accounting Workflow */}
        <div className="pt-4">
          <p className="type-label text-bronze mb-5">Illustrative Accounting Workflow</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {ACCOUNTING_LEDGER_DATA.workflow.map((item, idx) => (
              <div
                key={item.step}
                data-aos="fade-up"
                data-aos-delay={idx * 55}
                className="rounded-[8px] border border-ledger-border bg-pure-white p-5 space-y-2.5"
              >
                <span className="font-mono text-xs text-bronze">
                  {item.step} — {item.title}
                </span>
                <h3 className="font-serif text-lg text-midnight">{item.title}</h3>
                <p className="text-sm text-muted-slate leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
