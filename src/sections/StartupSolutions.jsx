import React from 'react';
import { Check } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { Button } from '../components/Button';

const STARTUP_CATEGORIES = [
  {
    title: 'Initial Accounting Setup',
    description: 'Present how businesses may establish organised financial record systems.',
  },
  {
    title: 'Business Expense Organisation',
    description: 'Explain the value of structured transaction and expense information.',
  },
  {
    title: 'Financial Reporting Concepts',
    description: 'Showcase understandable reporting for founders and business managers.',
  },
  {
    title: 'Compliance Preparation',
    description: 'Present general documentation and professional coordination considerations.',
  },
  {
    title: 'Cash Flow Awareness',
    description: 'Explain the importance of understanding money received and money spent.',
  },
  {
    title: 'Business Growth Documentation',
    description: 'Present financial information organisation as businesses expand.',
  },
];

const SME_CATEGORIES = [
  'Retail accounting',
  'Service-business accounting',
  'Manufacturing accounting',
  'E-commerce transaction organisation',
  'Expense documentation',
  'Receivables and payables information',
  'Financial reporting',
  'Business compliance organisation',
];

const GROWTH_JOURNEY = [
  'Starting a Business',
  'Organising Financial Records',
  'Establishing Reporting',
  'Managing Business Operations',
  'Planning for Expansion',
  'Maintaining Professional Support',
];

export function StartupSolutions() {
  return (
    <section
      id="startup-solutions"
      className="section-shell bg-pure-white border-b border-ledger-border"
    >
      <div className="editorial-container space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6" data-aos="fade-up">
            <SectionHeading
              eyebrow="Startup & Small Business Solutions"
              title="Build Your Business on Better Financial Foundations."
              description="Early-stage ventures and small businesses thrive when financial records, expense classification and management reporting are structured from the outset."
            />

            <div className="rounded-[10px] border border-ledger-border bg-ivory p-6 space-y-4">
              <h3 className="type-label text-bronze">
                Small Business Accounting Categories
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5">
                {SME_CATEGORIES.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-graphite">
                    <Check
                      size={15}
                      strokeWidth={2}
                      aria-hidden="true"
                      className="shrink-0 mt-0.5 text-deep-green"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button href="#contact" variant="primary">
              Explore Startup and SME Services
            </Button>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="lg:col-span-6 rounded-[12px] overflow-hidden border border-ledger-border aspect-[4/3] bg-parchment editorial-image-zoom"
          >
            <img
              src="/images/startup-workspace.webp"
              alt="Founders collaborating in a contemporary office workspace"
              loading="lazy"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        {/* 6 Startup Support Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {STARTUP_CATEGORIES.map((cat, idx) => (
            <article
              key={cat.title}
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 55}
              className="rounded-[10px] border border-ledger-border bg-ivory/60 p-6 space-y-2"
            >
              <span className="font-mono text-xs text-bronze">0{idx + 1}</span>
              <h3 className="font-serif text-lg text-midnight">{cat.title}</h3>
              <p className="text-sm text-muted-slate leading-relaxed">
                {cat.description}
              </p>
            </article>
          ))}
        </div>

        {/* Business Growth Journey Editorial Timeline */}
        <div className="rounded-[12px] border border-ledger-border bg-mist-blue/50 p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="type-label text-bronze">Business Growth Journey</p>
            <span className="font-mono text-xs text-muted-slate">
              6 Illustrative Milestones
            </span>
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {GROWTH_JOURNEY.map((stage, idx) => (
              <li
                key={stage}
                className="rounded-[8px] border border-ledger-border bg-pure-white p-4 space-y-2"
              >
                <span className="font-mono text-xs text-bronze">
                  Phase 0{idx + 1}
                </span>
                <p className="font-serif text-[15px] text-midnight leading-snug">
                  {stage}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
