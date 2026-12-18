import React from 'react';
import { Check } from 'lucide-react';
import { AccessibleModal } from './AccessibleModal';
import { DemoNotice } from './DemoNotice';
import { CASE_STUDIES_DATA } from '../data/caseStudies';

export function CaseStudyDetails({ scenario, onClose }) {
  return (
    <AccessibleModal
      isOpen={Boolean(scenario)}
      onClose={onClose}
      eyebrow={scenario ? `${scenario.code} • ${scenario.industry}` : ''}
      title={scenario?.title || ''}
    >
      {scenario && (
        <div className="space-y-6">
          <div className="aspect-[16/9] rounded-[10px] overflow-hidden bg-parchment border border-ledger-border">
            <img
              src={scenario.image}
              alt={scenario.imageAlt}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-2">
            <h4 className="type-label text-bronze">Fictional Business Challenge</h4>
            <p className="type-body text-graphite">{scenario.challenge}</p>
          </div>

          <div className="space-y-2">
            <h4 className="type-label text-bronze">Professional Service Concept</h4>
            <p className="type-body text-muted-slate">{scenario.concept}</p>
          </div>

          <div className="rounded-[8px] bg-pure-white border border-ledger-border p-5 space-y-3">
            <h4 className="type-label text-midnight">Illustrative Deliverables</h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {scenario.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-graphite">
                  <Check
                    size={15}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="shrink-0 mt-0.5 text-deep-green"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <DemoNotice>{CASE_STUDIES_DATA.notice}</DemoNotice>
        </div>
      )}
    </AccessibleModal>
  );
}
