import React from 'react';
import { BRAND_CONFIG } from '../config/brand';

export function BrandLogo({
  variant = 'light',
  showDescriptor = false,
  descriptorText = BRAND_CONFIG.headerDescriptor,
  size = 'header',
  className = '',
}) {
  const isDarkSurface = variant === 'dark';
  const heightClasses =
    size === 'footer'
      ? 'h-9 sm:h-11 w-auto'
      : size === 'drawer'
        ? 'h-[34px] w-auto'
        : 'h-[34px] md:h-[44px] w-auto';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div
        className={`flex items-center justify-center rounded-md px-1.5 py-1 transition-colors ${
          isDarkSurface
            ? 'bg-midnight/70 border border-silver-slate/15'
            : 'bg-pure-white/90 border border-ledger-border/70'
        }`}
      >
        <img
          src={BRAND_CONFIG.localLogoSrc || BRAND_CONFIG.officialLogoUrl}
          alt={`${BRAND_CONFIG.name} official logo`}
          className={`${heightClasses} object-contain shrink-0`}
          decoding="async"
        />
      </div>
      <div className="flex flex-col leading-tight">
        <span
          className={`font-serif text-lg md:text-[21px] font-bold tracking-tight ${
            isDarkSurface ? 'text-ivory' : 'text-midnight'
          }`}
        >
          {BRAND_CONFIG.name}
        </span>
        {showDescriptor && (
          <span
            className={`text-[11px] sm:text-xs font-medium tracking-wide ${
              isDarkSurface ? 'text-silver-slate' : 'text-muted-slate'
            }`}
          >
            {descriptorText}
          </span>
        )}
      </div>
    </div>
  );
}
