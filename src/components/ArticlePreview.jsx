import React from 'react';
import { BookOpen, ArrowRight } from 'lucide-react';

export function ArticlePreview({ article, onSelect, index }) {
  return (
    <article
      data-aos="fade-up"
      data-aos-delay={(index % 4) * 55}
      className="rounded-[10px] border border-ledger-border bg-pure-white p-6 flex flex-col justify-between gap-5 transition-all hover:border-midnight/40 hover:shadow-[0_12px_28px_-20px_rgba(20,38,56,0.2)]"
    >
      <div className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="type-label text-bronze">{article.category}</span>
          <span className="font-mono text-xs text-muted-slate">
            {article.number}
          </span>
        </div>

        <h3 className="font-serif text-lg sm:text-[19px] text-midnight leading-snug">
          {article.title}
        </h3>

        <p className="text-[14.5px] text-muted-slate leading-relaxed">
          {article.summary}
        </p>
      </div>

      <div className="pt-4 border-t border-ledger-border/75 flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-slate">
          <BookOpen size={13} strokeWidth={1.75} aria-hidden="true" />
          {article.readTime}
        </span>

        <button
          type="button"
          onClick={() => onSelect(article)}
          className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-executive-blue hover:text-midnight transition-colors btn-interactive-right"
        >
          <span>Read Brief</span>
          <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" className="btn-arrow-icon" />
        </button>
      </div>
    </article>
  );
}
