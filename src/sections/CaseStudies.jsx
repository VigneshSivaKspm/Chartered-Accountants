import React, { useState } from 'react';
import { CASE_STUDIES_DATA } from '../data/caseStudies';
import { SectionHeading } from '../components/SectionHeading';
import { CaseStudyCard } from '../components/CaseStudyCard';
import { CaseStudyDetails } from '../components/CaseStudyDetails';
import { DemoNotice } from '../components/DemoNotice';

export function CaseStudies() {
  const [activeScenario, setActiveScenario] = useState(null);

  return (
    <section
      id="case-studies"
      className="section-shell bg-parchment/55 border-b border-ledger-border"
    >
      <div className="editorial-container space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Demonstration Service Scenarios"
            title="Different Financial Requirements. Thoughtful Professional Approaches."
            description="Explore six fictional service scenarios demonstrating how structured accounting, documentation and reporting concepts adapt across industries."
          />
          <DemoNotice className="self-start lg:self-auto shrink-0">
            {CASE_STUDIES_DATA.notice}
          </DemoNotice>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CASE_STUDIES_DATA.items.map((scenario, idx) => (
            <CaseStudyCard
              key={scenario.id}
              scenario={scenario}
              index={idx}
              onSelect={setActiveScenario}
            />
          ))}
        </div>
      </div>

      <CaseStudyDetails
        scenario={activeScenario}
        onClose={() => setActiveScenario(null)}
      />
    </section>
  );
}
