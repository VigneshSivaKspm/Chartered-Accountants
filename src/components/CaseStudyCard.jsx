import React from 'react';
import { ArrowRight } from 'lucide-react';

export function CaseStudyCard({ scenario, onSelect, index }) {
  return (
    <article
      data-aos="fade-up"
      data-aos-delay={(index % 3) * 70}
      className="rounded-[12px] border border-ledger-border bg-pure-white overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-[0_14px_34px_-20px_rgba(20,38,56,0.22)] editorial-image-zoom"
    >
      <div>
        <div className="aspect-[16/10] bg-parchment overflow-hidden relative">
          <img
            src={scenario.image}
            alt={scenario.imageAlt}
            loading="lazy"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-[4px] bg-midnight/90 text-ivory text-[11px] font-mono tracking-wider uppercase">
            {scenario.industry}
          </div>
        </div>

        <div className="p-6 space-y-3">
          <p className="type-label text-bronze">{scenario.code} — Fictional</p>
          <h3 className="font-serif text-xl text-midnight leading-snug">
            {scenario.title}
          </h3>
          <p className="text-[15px] text-muted-slate leading-relaxed">
            {scenario.challenge}
          </p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-ledger-border/70">
        <button
          type="button"
          onClick={() => onSelect(scenario)}
          className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-executive-blue hover:text-midnight transition-colors btn-interactive-right"
        >
          <span>View Illustrative Scenario</span>
          <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" className="btn-arrow-icon" />
        </button>
      </div>
    </article>
  );
}
