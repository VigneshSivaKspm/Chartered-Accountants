import React from 'react';
import { TEAM_DATA } from '../data/team';
import { SectionHeading } from '../components/SectionHeading';
import { ProfessionalProfile } from '../components/ProfessionalProfile';
import { ProfessionalDisclaimer } from '../components/ProfessionalDisclaimer';

export function Team() {
  return (
    <section
      id="team"
      className="section-shell bg-pure-white border-b border-ledger-border"
    >
      <div className="editorial-container space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Illustrative Practice Team"
            title="Thoughtful People Behind Professional Financial Services."
            description="Meet the five fictional demonstration roles representing coordination across advisory, accounting, tax documentation and compliance planning."
          />
        </div>

        <ProfessionalDisclaimer
          title="Fictional Team Notice"
          text={TEAM_DATA.notice}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM_DATA.members.map((member, idx) => (
            <ProfessionalProfile key={member.id} member={member} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
