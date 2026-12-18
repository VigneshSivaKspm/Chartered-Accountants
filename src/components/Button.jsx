import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  icon = 'right',
  className = '',
  type = 'button',
  ...props
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 text-[15px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2';

  const variantClasses = {
    primary:
      'rounded-[6px] bg-executive-blue text-white hover:bg-midnight hover:shadow-[0_10px_24px_-12px_rgba(20,38,56,0.45)] hover:-translate-y-0.5 btn-interactive',
    secondary:
      'rounded-[6px] bg-ivory text-midnight border border-midnight/25 hover:border-midnight hover:bg-parchment/70 btn-interactive-right',
    'secondary-dark':
      'rounded-[6px] bg-transparent text-ivory border border-silver-slate/40 hover:border-brass hover:bg-white/5 btn-interactive-right',
    'brass-dark':
      'rounded-[6px] bg-brass text-deep-navy hover:bg-[#c5ac74] hover:shadow-[0_10px_24px_-12px_rgba(180,154,97,0.4)] btn-interactive',
  };

  const IconComponent =
    icon === 'up-right' ? ArrowUpRight : icon === 'right' ? ArrowRight : null;

  const content = (
    <>
      <span>{children}</span>
      {IconComponent && (
        <IconComponent
          size={17}
          strokeWidth={1.75}
          aria-hidden="true"
          className="btn-arrow-icon shrink-0"
        />
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={`${baseClasses} ${variantClasses[variant] || variantClasses.primary} ${className}`}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant] || variantClasses.primary} ${className}`}
      {...props}
    >
      {content}
    </button>
  );
}
