import React from 'react';
import { BRAND_CONFIG } from '../config/brand';

export function DeveloperCredit() {
  const { prefix, brand, url } = BRAND_CONFIG.developerAttribution;

  return (
    <div className="border-t border-silver-slate/15 bg-deep-navy pt-5 pb-6 px-4">
      <p className="text-center text-[13px] sm:text-sm tracking-wide whitespace-nowrap">
        <span className="text-silver-slate">{prefix} </span>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="legendary-one-link"
        >
          {brand}
        </a>
      </p>
    </div>
  );
}
