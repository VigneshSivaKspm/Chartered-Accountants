import React from 'react';
import { AUDIT_SERVICES_DATA } from '../data/auditServices';
import { SectionHeading } from '../components/SectionHeading';
import { ProfessionalDisclaimer } from '../components/ProfessionalDisclaimer';
import { Button } from '../components/Button';

export function AuditAndAssurance() {
  return (
    <section
      id="audit"
      className="section-shell bg-midnight text-ivory border-b border-silver-slate/15"
    >
      <div className="editorial-container space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6" data-aos="fade-up">
            <SectionHeading
              eyebrow="Audit & Assurance Framework"
              title="Confidence Begins With Careful Examination."
              description={AUDIT_SERVICES_DATA.lead}
              theme="dark"
            />

            <ProfessionalDisclaimer
              title="Audit Integrity Note"
              text={AUDIT_SERVICES_DATA.integrityNote}
              variant="dark"
            />

            <Button href="#contact" variant="brass-dark">
              Explore Audit and Assurance
            </Button>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="lg:col-span-5 relative rounded-[12px] overflow-hidden border border-silver-slate/20 aspect-[4/3] bg-deep-navy editorial-image-zoom"
          >
            <img
              src="/images/corp-desk-1.webp"
              alt="Structured financial document review and annotation on an executive desk"
              loading="lazy"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-deep-navy/90 via-deep-navy/40 to-transparent">
              <p className="text-xs font-mono text-brass">
                Structured Examination &bull; Working Paper Readiness
              </p>
            </div>
          </div>
        </div>

        {/* 6 Audit Service Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {AUDIT_SERVICES_DATA.categories.map((cat, idx) => (
            <article
              key={cat.id}
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 60}
              className="rounded-[10px] border border-silver-slate/15 bg-deep-navy/65 p-6 space-y-2.5"
            >
              <span className="font-mono text-xs text-brass">0{idx + 1}</span>
              <h3 className="font-serif text-lg text-ivory">{cat.title}</h3>
              <p className="text-sm text-silver-slate leading-relaxed">
                {cat.description}
              </p>
            </article>
          ))}
        </div>

        {/* 6-Step Illustrative Audit Process */}
        <div className="pt-4 space-y-6">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-brass" aria-hidden="true" />
            <h3 className="type-label text-brass">Illustrative Audit Process</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {AUDIT_SERVICES_DATA.process.map((step) => (
              <div
                key={step.step}
                className="rounded-[8px] border border-silver-slate/15 bg-deep-navy/40 p-4 space-y-2"
              >
                <span className="font-mono text-xs text-brass">Step {step.step}</span>
                <p className="font-serif text-base text-ivory leading-snug">
                  {step.title}
                </p>
                <p className="text-xs text-silver-slate leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
