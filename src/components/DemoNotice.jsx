import React from 'react';
import { Info } from 'lucide-react';

export function DemoNotice({
  children,
  variant = 'light',
  className = '',
}) {
  const styles =
    variant === 'dark'
      ? 'bg-deep-navy/70 border-silver-slate/20 text-silver-slate'
      : variant === 'green'
        ? 'bg-soft-green/70 border-deep-green/20 text-deep-green'
        : 'bg-parchment/60 border-ledger-border text-muted-slate';

  return (
    <div
      className={`inline-flex items-start gap-2.5 px-3.5 py-2 rounded-[6px] border text-[13px] leading-snug ${styles} ${className}`}
    >
      <Info
        size={15}
        strokeWidth={1.75}
        aria-hidden="true"
        className="shrink-0 mt-0.5 opacity-80"
      />
      <span>{children}</span>
    </div>
  );
}
