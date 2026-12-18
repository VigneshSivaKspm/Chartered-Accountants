import React from 'react';
import { SectionHeading } from '../components/SectionHeading';

const DIFFERENTIATORS = [
  {
    code: '01',
    title: 'Clarity Before Complexity',
    description:
      'Present financial information in a way that individuals and business owners can understand.',
  },
  {
    code: '02',
    title: 'Structured Financial Records',
    description:
      'Recognise the importance of accurate and organised accounting information.',
  },
  {
    code: '03',
    title: 'Individualised Understanding',
    description:
      'Consider that different individuals and organisations have different professional requirements.',
  },
  {
    code: '04',
    title: 'Confidential Communication',
    description:
      'Respect the sensitivity of financial and business information.',
  },
  {
    code: '05',
    title: 'Responsible Service Presentation',
    description:
      'Clearly distinguish professional information from unsupported financial promises.',
  },
  {
    code: '06',
    title: 'Business-Oriented Reporting',
    description:
      'Present meaningful financial summaries around relevant organisational information.',
  },
  {
    code: '07',
    title: 'Regulatory Awareness',
    description:
      'Recognise that accounting, taxation and compliance requirements may depend on applicable rules and circumstances.',
  },
  {
    code: '08',
    title: 'Long-Term Financial Organisation',
    description:
      "Demonstrate the value of maintaining organised information throughout a business's lifecycle.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="section-shell bg-ivory border-b border-ledger-border">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-7" data-aos="fade-up">
            <SectionHeading
              eyebrow="Why LEO Advisory"
              title="Professional Services Begin With Professional Principles."
              description="Eight foundational commitments shaping how financial communication, documentation and client conversations are presented."
            />

            <div className="rounded-[12px] overflow-hidden border border-ledger-border aspect-[4/3] bg-parchment editorial-image-zoom">
              <img
                src="/images/corp-office-2.webp"
                alt="Architectural meeting space embodying structured professional principles"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Right Editorial Numbered Ledger List (Avoids 8 identical icon cards) */}
          <div className="lg:col-span-7 divide-y divide-ledger-border border-y border-ledger-border">
            {DIFFERENTIATORS.map((item, idx) => (
              <article
                key={item.code}
                data-aos="fade-up"
                data-aos-delay={(idx % 4) * 50}
                className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
              >
                <div className="sm:col-span-2">
                  <span className="font-mono text-sm font-medium text-bronze">
                    {item.code}
                  </span>
                </div>
                <div className="sm:col-span-10 space-y-1.5">
                  <h3 className="font-serif text-xl sm:text-[22px] text-midnight">
                    {item.title}
                  </h3>
                  <p className="type-body text-muted-slate">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
