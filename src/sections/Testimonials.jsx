import React from 'react';
import { TESTIMONIALS_DATA } from '../data/testimonials';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';

export function Testimonials() {
  return (
    <section className="section-shell bg-parchment/60 border-b border-ledger-border">
      <div className="editorial-container space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Illustrative Presentation Feedback"
            title="The Value of Clear Professional Communication."
            description="Demonstration examples showing how clear financial communication supports better conversations."
          />
          <DemoNotice className="self-start lg:self-auto shrink-0">
            {TESTIMONIALS_DATA.notice}
          </DemoNotice>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS_DATA.items.map((item, idx) => (
            <figure
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={idx * 70}
              className="rounded-[10px] border border-ledger-border bg-pure-white p-7 flex flex-col justify-between gap-6 ledger-margin-guide pl-8"
            >
              <blockquote className="font-serif text-lg text-midnight leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="pt-4 border-t border-ledger-border space-y-1">
                <p className="text-sm font-semibold text-graphite">
                  {item.attribution}
                </p>
                <p className="text-xs font-mono text-bronze">{item.context}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
