import React from 'react';
import { Check } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

const CORE_VALUES = [
  'Professional integrity',
  'Confidentiality',
  'Accuracy',
  'Transparency',
  'Responsibility',
  'Structured communication',
  'Financial understanding',
  'Continuous professional development',
];

export function About() {
  return (
    <section
      id="about"
      className="section-shell bg-ivory border-b border-ledger-border"
    >
      <div className="editorial-container space-y-14">
        {/* Top Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-6" data-aos="fade-up">
            <SectionHeading
              eyebrow="About LEO Advisory"
              title="Professional Understanding. Meaningful Financial Clarity."
            />

            <div className="space-y-4 type-body text-graphite ledger-margin-guide pl-5">
              <p>
                LEO Advisory is a demonstration professional financial services
                brand built around the principles of accounting clarity,
                structured documentation, responsible communication and business
                understanding.
              </p>
              <p>
                Our concept brings together accounting, taxation, auditing,
                compliance, financial reporting and business advisory within one
                professionally organised service experience.
              </p>
              <p>
                We believe meaningful financial communication begins with
                understanding the circumstances, information and requirements of
                the individuals and organisations involved.
              </p>
              <p className="text-muted-slate">
                From everyday accounting information to complex business
                documentation concepts, LEO Advisory demonstrates how a
                professional services firm can communicate financial information
                clearly and responsibly.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-5" data-aos="fade-up" data-aos-delay="100">
            <div className="sm:col-span-8 rounded-[12px] overflow-hidden border border-ledger-border aspect-[4/3] bg-parchment editorial-image-zoom">
              <img
                src="/images/business-meeting.webp"
                alt="Sophisticated contemporary advisory office corridor in midnight navy and oak"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="sm:col-span-4 rounded-[12px] overflow-hidden border border-ledger-border aspect-[4/3] sm:aspect-auto bg-parchment editorial-image-zoom">
              <img
                src="/images/about-office.webp"
                alt="Contemporary corporate architecture representing institutional continuity"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="sm:col-span-6 rounded-[10px] border border-ledger-border bg-pure-white p-6 space-y-2">
              <p className="type-label text-bronze">Mission</p>
              <p className="text-[15px] text-graphite leading-relaxed">
                To represent a professional financial services approach that
                prioritises organised information, clear communication and
                responsible business understanding.
              </p>
            </div>

            <div className="sm:col-span-6 rounded-[10px] border border-ledger-border bg-pure-white p-6 space-y-2">
              <p className="type-label text-bronze">Vision</p>
              <p className="text-[15px] text-graphite leading-relaxed">
                To demonstrate a modern accountancy and advisory experience
                where financial clarity, professional integrity and thoughtful
                client communication work together.
              </p>
            </div>
          </div>
        </div>

        {/* Oversized Editorial Philosophy Composition */}
        <div
          data-aos="fade-up"
          className="rounded-[12px] border border-ledger-border bg-pure-white p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-7 space-y-3">
            <p className="type-label text-bronze">Professional Philosophy</p>
            <blockquote className="type-editorial text-midnight">
              &ldquo;Financial information becomes valuable when it is understood.&rdquo;
            </blockquote>
          </div>

          <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-ledger-border pt-6 lg:pt-0 lg:pl-8 space-y-4">
            <p className="type-label text-bronze">Core Values</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
              {CORE_VALUES.map((val) => (
                <li key={val} className="flex items-start gap-2 text-sm text-graphite">
                  <Check
                    size={15}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="shrink-0 mt-0.5 text-deep-green"
                  />
                  <span>{val}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
