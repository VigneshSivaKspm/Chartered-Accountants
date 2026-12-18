import React from 'react';
import { Check } from 'lucide-react';
import { Button } from './Button';

export function ClientPathway({
  id,
  panelNumber,
  label,
  headline,
  description,
  categories,
  ctaLabel,
  ctaHref,
  imageSrc,
  imageAlt,
  theme = 'light',
}) {
  const isDark = theme === 'dark';

  return (
    <article
      id={id}
      data-aos="fade-up"
      className={`rounded-[12px] overflow-hidden border transition-colors ${
        isDark
          ? 'bg-midnight border-silver-slate/15 text-ivory'
          : 'bg-mist-blue/70 border-ledger-border text-graphite'
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <span
                className={`type-label px-2.5 py-1 rounded-[4px] border ${
                  isDark
                    ? 'border-brass/40 text-brass bg-deep-navy/50'
                    : 'border-bronze/30 text-bronze bg-pure-white/80'
                }`}
              >
                Panel {panelNumber}
              </span>
              <span
                className={`type-label ${
                  isDark ? 'text-silver-slate' : 'text-muted-slate'
                }`}
              >
                {label}
              </span>
            </div>

            <h2
              className={`type-section ${
                isDark ? 'text-ivory' : 'text-midnight'
              }`}
            >
              {headline}
            </h2>

            <p
              className={`type-body max-w-2xl ${
                isDark ? 'text-silver-slate' : 'text-muted-slate'
              }`}
            >
              {description}
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pt-2">
              {categories.map((cat) => (
                <li key={cat} className="flex items-start gap-2.5 text-[15px]">
                  <Check
                    size={16}
                    strokeWidth={2}
                    aria-hidden="true"
                    className={`shrink-0 mt-1 ${
                      isDark ? 'text-brass' : 'text-deep-green'
                    }`}
                  />
                  <span className={isDark ? 'text-ivory/90' : 'text-graphite'}>
                    {cat}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2">
            <Button
              href={ctaHref}
              variant={isDark ? 'brass-dark' : 'primary'}
              icon="right"
            >
              {ctaLabel}
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full editorial-image-zoom overflow-hidden">
          <img
            src={imageSrc}
            alt={imageAlt}
            loading="lazy"
            className="w-full h-full object-cover object-center"
          />
          <div
            className={`absolute inset-0 pointer-events-none ${
              isDark
                ? 'bg-gradient-to-t lg:bg-gradient-to-r from-midnight/60 via-transparent to-transparent'
                : 'bg-gradient-to-t lg:bg-gradient-to-r from-mist-blue/40 via-transparent to-transparent'
            }`}
          />
        </div>
      </div>
    </article>
  );
}
