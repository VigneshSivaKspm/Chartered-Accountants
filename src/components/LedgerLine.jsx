import React from 'react';

export function LedgerLine({
  variant = 'light',
  showBrassNode = true,
  className = '',
  label,
}) {
  const lineColor =
    variant === 'dark' ? 'bg-silver-slate/20' : 'bg-ledger-border';
  const nodeColor =
    variant === 'dark' ? 'bg-brass' : 'bg-bronze';

  return (
    <div
      className={`flex items-center gap-3 w-full ${className}`}
      aria-hidden={!label}
    >
      {showBrassNode && (
        <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${nodeColor}`} />
      )}
      <div className={`h-px flex-1 ${lineColor}`} />
      {label && (
        <span
          className={`type-label shrink-0 ${
            variant === 'dark' ? 'text-brass' : 'text-bronze'
          }`}
        >
          {label}
        </span>
      )}
      <div className={`h-px w-8 sm:w-16 ${lineColor}`} />
    </div>
  );
}
