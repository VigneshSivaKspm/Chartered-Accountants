import React from 'react';

export function ProfessionalProfile({ member, index }) {
  return (
    <article
      data-aos="fade-up"
      data-aos-delay={index * 60}
      className="rounded-[10px] border border-ledger-border bg-pure-white p-6 flex flex-col justify-between gap-5"
    >
      <div className="space-y-5">
        {/* Bespoke Illustrative Portrait Medallion (Non-stock editorial SVG) */}
        <div className="flex items-center gap-4">
          <div
            className="w-16 h-16 rounded-[10px] bg-midnight flex items-center justify-center shrink-0 relative border border-brass/35"
            aria-label={`Illustrative monogram portrait for ${member.name}`}
          >
            <svg
              viewBox="0 0 64 64"
              className="w-full h-full"
              aria-hidden="true"
            >
              <rect x="4" y="4" width="56" height="56" rx="7" fill="none" stroke="#B49A61" strokeOpacity="0.45" strokeWidth="1" />
              <line x1="10" y1="50" x2="54" y2="50" stroke="#B49A61" strokeOpacity="0.4" strokeWidth="1" />
            </svg>
            <span className="absolute font-serif text-lg font-bold text-ivory tracking-wider">
              {member.initials}
            </span>
          </div>

          <div className="min-w-0">
            <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-bronze bg-parchment/70 px-2 py-0.5 rounded-[4px] mb-1">
              {member.badge}
            </span>
            <h3 className="font-serif text-lg text-midnight leading-snug">
              {member.name}
            </h3>
            <p className="text-sm font-semibold text-executive-blue">
              {member.role}
            </p>
          </div>
        </div>

        <p className="text-[15px] text-muted-slate leading-relaxed">
          {member.description}
        </p>
      </div>

      <div className="pt-4 border-t border-ledger-border flex items-center justify-between gap-2 text-xs font-mono text-muted-slate">
        <span>{member.focusArea}</span>
      </div>
    </article>
  );
}
