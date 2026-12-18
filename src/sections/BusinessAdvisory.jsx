import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { ProfessionalDisclaimer } from '../components/ProfessionalDisclaimer';
import { Button } from '../components/Button';

const ADVISORY_CATEGORIES = [
  {
    title: 'Cash Flow Understanding',
    description: 'Present concepts that help explain incoming and outgoing business funds.',
  },
  {
    title: 'Expense Review',
    description: 'Showcase structured financial information that may support business expense discussions.',
  },
  {
    title: 'Management Reporting',
    description: 'Present meaningful business information through organised reporting concepts.',
  },
  {
    title: 'Financial Planning Concepts',
    description: 'Explore general approaches to understanding business financial requirements.',
  },
  {
    title: 'Business Performance Analysis',
    description: 'Demonstrate how financial statements can be used to communicate business information.',
  },
  {
    title: 'Working Capital Awareness',
    description: 'Explain the general relationship between business operating assets and obligations.',
  },
  {
    title: 'Business Expansion Considerations',
    description: 'Present financial information that may be relevant when organisations explore expansion.',
  },
  {
    title: 'Financial Documentation Support',
    description: 'Showcase organised record preparation for professional business discussions.',
  },
];

export function BusinessAdvisory() {
  return (
    <section
      id="business-advisory"
      className="section-shell bg-parchment/60 border-b border-ledger-border"
    >
      <div className="editorial-container space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div
            data-aos="fade-up"
            className="lg:col-span-5 rounded-[12px] overflow-hidden border border-ledger-border aspect-[4/3] bg-pure-white editorial-image-zoom"
          >
            <img
              src="/images/corp-office-2.webp"
              alt="Contemporary executive boardroom designed for financial advisory discussions"
              loading="lazy"
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="lg:col-span-7 space-y-6" data-aos="fade-up" data-aos-delay="80">
            <SectionHeading
              eyebrow="Corporate Finance & Business Advisory"
              title="Financial Understanding Supports Better Business Conversations."
              description="Thoughtful advisory begins with clear management reporting, cash flow awareness and disciplined documentation—giving founders and finance leaders reliable information for operational decisions."
            />

            <ProfessionalDisclaimer
              title="Advisory Scope Note"
              text="Demonstrates professional business advisory communication only. No investment strategies, financial product recommendations, valuations or return guarantees are provided."
            />

            <Button href="#contact" variant="primary">
              Discuss Business Advisory Concepts
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ADVISORY_CATEGORIES.map((item, idx) => (
            <article
              key={item.title}
              data-aos="fade-up"
              data-aos-delay={(idx % 4) * 55}
              className="rounded-[10px] border border-ledger-border bg-pure-white p-6 space-y-2.5"
            >
              <span className="font-mono text-xs text-bronze">0{idx + 1}</span>
              <h3 className="font-serif text-[17px] text-midnight leading-snug">
                {item.title}
              </h3>
              <p className="text-sm text-muted-slate leading-relaxed">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
