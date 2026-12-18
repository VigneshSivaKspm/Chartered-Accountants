import React from 'react';
import { ShieldCheck } from 'lucide-react';

export function ProfessionalDisclaimer({
  title = 'Demonstration Notice',
  text,
  variant = 'light',
  className = '',
}) {
  const isDark = variant === 'dark';

  return (
    <aside
      aria-label={title}
      className={`rounded-[8px] border p-4 sm:p-5 flex items-start gap-3 ${
        isDark
          ? 'bg-deep-navy/70 border-silver-slate/20 text-silver-slate'
          : 'bg-white border-ledger-border text-muted-slate'
      } ${className}`}
    >
      <ShieldCheck
        size={18}
        strokeWidth={1.75}
        aria-hidden="true"
        className={`shrink-0 mt-0.5 ${isDark ? 'text-brass' : 'text-bronze'}`}
      />
      <div className="text-sm leading-relaxed">
        <span
          className={`font-semibold mr-1.5 ${
            isDark ? 'text-ivory' : 'text-midnight'
          }`}
        >
          {title}:
        </span>
        <span>{text}</span>
      </div>
    </aside>
  );
}
