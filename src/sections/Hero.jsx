import React from 'react';
import { BRAND_CONFIG } from '../config/brand';
import { HERO_FINANCIAL_PREVIEW } from '../data/financialStatements';
import { Button } from '../components/Button';
import { LedgerLine } from '../components/LedgerLine';
import { FinancialChart } from '../components/FinancialChart';

const CAPABILITIES = [
  'Accounting',
  'Taxation',
  'Audit',
  'Compliance',
  'Business Advisory',
];

export function Hero() {
  return (
    <section
      id="hero"
      className="relative bg-ivory overflow-hidden pt-10 pb-14 md:pt-16 md:pb-24 border-b border-ledger-border"
    >
      <div className="editorial-container">
        {/* Top Ledger Rule & Descriptor */}
        <div
          data-aos="fade-up"
          className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 md:mb-12 border-b border-ledger-border"
        >
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-bronze" aria-hidden="true" />
            <span className="type-label text-bronze font-medium">
              {BRAND_CONFIG.descriptor}
            </span>
          </div>
          <span className="font-mono text-xs text-muted-slate">
            {BRAND_CONFIG.tagline} — Illustrative Demonstration
          </span>
        </div>

        {/* Asymmetric Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-7">
            <h1
              data-aos="fade-up"
              className="type-hero text-midnight"
            >
              See beyond the numbers.
              <span className="block mt-2 text-executive-blue">
                Move forward with confidence.
              </span>
            </h1>

            <p
              data-aos="fade-up"
              data-aos-delay="100"
              className="type-body text-muted-slate max-w-2xl"
            >
              LEO Advisory brings accounting, taxation, financial reporting and
              business advisory concepts together to demonstrate a thoughtful,
              structured professional services experience for individuals and
              growing organisations.
            </p>

            {/* Primary & Secondary CTAs */}
            <div
              data-aos="fade-up"
              data-aos-delay="160"
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <Button href="#services" variant="primary" icon="right">
                Explore Our Services
              </Button>
              <Button href="#businesses" variant="secondary" icon="right">
                Discover Business Solutions
              </Button>
            </div>

            {/* Supporting Capabilities Strip */}
            <div
              data-aos="fade-up"
              data-aos-delay="220"
              className="pt-6 space-y-4"
            >
              <LedgerLine label="Core Practice Areas" />
              <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-midnight">
                {CAPABILITIES.map((cap, idx) => (
                  <React.Fragment key={cap}>
                    <li>{cap}</li>
                    {idx < CAPABILITIES.length - 1 && (
                      <li aria-hidden="true" className="text-bronze">
                        &bull;
                      </li>
                    )}
                  </React.Fragment>
                ))}
              </ul>
            </div>

            {/* Demonstration Identity Note */}
            <p className="text-xs font-mono text-muted-slate pt-1">
              {BRAND_CONFIG.demonstrationNotice}
            </p>
          </div>

          {/* Right Consultation Photo + Integrated Financial Report Preview */}
          <div className="lg:col-span-5 space-y-5">
            <div
              data-aos="fade-up"
              data-aos-delay="120"
              className="relative rounded-[14px] overflow-hidden border border-ledger-border bg-parchment aspect-[4/3] shadow-[0_18px_40px_-24px_rgba(20,38,56,0.28)]"
            >
              <img
                src="/images/hero-consultation.webp"
                alt="Advisors reviewing financial statements and business plans in a contemporary office"
                fetchPriority="high"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 px-4 py-3 bg-gradient-to-t from-deep-navy/85 via-deep-navy/40 to-transparent">
                <p className="text-xs font-mono text-ivory/95">
                  Structured Financial Clarity &bull; Professional Advisory Experience
                </p>
              </div>
            </div>

            {/* Integrated Hero Financial Report Preview */}
            <aside
              data-aos="fade-up"
              data-aos-delay="200"
              aria-label="Fictional financial statement example"
              className="ledger-surface p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-ledger-border">
                <div>
                  <p className="type-label text-bronze">
                    {HERO_FINANCIAL_PREVIEW.period}
                  </p>
                  <p className="font-serif text-base text-midnight mt-0.5">
                    Operating Summary Preview
                  </p>
                </div>
                <div className="px-3 py-1.5 rounded-[6px] bg-soft-green border border-deep-green/20 text-right">
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-deep-green">
                    Operating Margin
                  </span>
                  <span className="font-mono text-base font-semibold text-deep-green tabular-nums">
                    {HERO_FINANCIAL_PREVIEW.operatingMargin}
                  </span>
                </div>
              </div>

              <FinancialChart
                type="hero"
                data={HERO_FINANCIAL_PREVIEW.metrics}
              />

              <div className="pt-2 border-t border-ledger-border flex items-center justify-between gap-2">
                <p className="text-xs font-mono text-muted-slate">
                  {HERO_FINANCIAL_PREVIEW.notice}
                </p>
                <a
                  href="#financial-reporting"
                  className="text-xs font-semibold text-executive-blue hover:text-midnight underline underline-offset-4 shrink-0"
                >
                  Full Statements
                </a>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
