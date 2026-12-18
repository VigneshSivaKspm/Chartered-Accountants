import React from 'react';
import { TAX_CATEGORIES_DATA } from '../data/taxCategories';
import { SectionHeading } from '../components/SectionHeading';
import { ProfessionalDisclaimer } from '../components/ProfessionalDisclaimer';
import { Button } from '../components/Button';

export function IncomeTax() {
  return (
    <section
      id="income-tax"
      className="section-shell bg-ivory border-b border-ledger-border"
    >
      <div className="editorial-container space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-6" data-aos="fade-up">
            <SectionHeading
              eyebrow="Income Tax Concepts"
              title="Tax Information, Presented With Clarity."
              description="Understanding income categories, supporting records and review checkpoints helps individuals and organisations approach tax discussions systematically."
            />

            <ProfessionalDisclaimer
              title="Educational Note"
              text={TAX_CATEGORIES_DATA.notice}
            />

            <Button href="#contact" variant="primary">
              Explore Tax Assistance
            </Button>
          </div>

          {/* 6-Step Illustrative Tax Consultation Framework */}
          <div
            data-aos="fade-up"
            data-aos-delay="90"
            className="lg:col-span-6 rounded-[12px] border border-ledger-border bg-mist-blue/65 p-6 sm:p-8 space-y-5"
          >
            <div className="pb-3 border-b border-ledger-border flex items-center justify-between gap-2">
              <h3 className="font-serif text-xl text-midnight">
                Illustrative Tax Consultation Framework
              </h3>
              <span className="font-mono text-xs text-bronze">6 Steps</span>
            </div>

            <ol className="space-y-3.5">
              {TAX_CATEGORIES_DATA.frameworkSteps.map((step) => (
                <li
                  key={step.step}
                  className="flex items-start gap-4 rounded-[8px] bg-pure-white border border-ledger-border/80 px-4 py-3.5"
                >
                  <span className="font-mono text-xs font-semibold text-bronze mt-1 shrink-0">
                    {step.step}
                  </span>
                  <span className="text-[15px] text-graphite leading-relaxed">
                    {step.text}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* 5 Customer Categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {TAX_CATEGORIES_DATA.customerCategories.map((cat, idx) => (
            <article
              key={cat.id}
              data-aos="fade-up"
              data-aos-delay={idx * 50}
              className="rounded-[10px] border border-ledger-border bg-pure-white p-5 space-y-2.5 ledger-margin-guide pl-6"
            >
              <h3 className="font-serif text-[17px] text-midnight leading-snug">
                {cat.title}
              </h3>
              <p className="text-sm text-muted-slate leading-relaxed">
                {cat.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
