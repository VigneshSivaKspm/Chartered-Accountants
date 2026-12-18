import React from 'react';

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  as = 'h2',
  className = '',
}) {
  const HeadingTag = as;
  const isDark = theme === 'dark';
  const alignClasses =
    align === 'center' ? 'text-center mx-auto max-w-3xl' : 'text-left max-w-3xl';

  return (
    <div className={`${alignClasses} ${className}`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2.5 mb-3.5 ${
            align === 'center' ? 'justify-center' : ''
          }`}
        >
          <span
            className={`h-px w-6 ${isDark ? 'bg-brass' : 'bg-bronze'}`}
            aria-hidden="true"
          />
          <span
            className={`type-label font-medium ${
              isDark ? 'text-brass' : 'text-bronze'
            }`}
          >
            {eyebrow}
          </span>
        </div>
      )}
      <HeadingTag
        className={`type-section ${isDark ? 'text-ivory' : 'text-midnight'}`}
      >
        {title}
      </HeadingTag>
      {description && (
        <p
          className={`type-body mt-4 leading-relaxed ${
            isDark ? 'text-silver-slate' : 'text-muted-slate'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
