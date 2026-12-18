import React from 'react';
import { Button } from '../components/Button';
import { LedgerLine } from '../components/LedgerLine';

export function ConversionBanner() {
  return (
    <section className="relative bg-midnight text-ivory overflow-hidden py-16 md:py-24 border-b border-silver-slate/15">
      <div className="editorial-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6" data-aos="fade-up">
            <LedgerLine variant="dark" label="Professional Presentation" />

            <h2 className="type-editorial text-ivory">
              A clearer financial picture.
              <span className="block text-brass mt-1">
                A more confident conversation.
              </span>
            </h2>

            <p className="type-body text-silver-slate max-w-2xl">
              Explore accounting, taxation, financial reporting and business
              advisory concepts designed around the professional requirements of
              individuals and organisations.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button href="#contact" variant="brass-dark" icon="right">
                Discuss Your Financial Requirements
              </Button>
              <Button href="#services" variant="secondary-dark" icon="right">
                Explore Our Professional Services
              </Button>
            </div>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="lg:col-span-5 rounded-[12px] overflow-hidden border border-silver-slate/20 aspect-[4/3] bg-deep-navy relative editorial-image-zoom"
          >
            <img
              src="/images/architecture-interior.webp"
              alt="Contemporary corporate architecture reflecting structured financial clarity"
              loading="lazy"
              className="w-full h-full object-cover object-center opacity-90"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-deep-navy/95 via-deep-navy/55 to-transparent">
              <p className="font-mono text-xs text-brass">
                LEO Advisory &bull; Clarity in Numbers. Confidence in Decisions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
