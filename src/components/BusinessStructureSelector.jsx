import React, { useState } from 'react';
import { Building2, Check } from 'lucide-react';
import { BUSINESS_STRUCTURES_DATA } from '../data/businessStructures';
import { DemoNotice } from './DemoNotice';

export function BusinessStructureSelector() {
  const [selectedId, setSelectedId] = useState(
    BUSINESS_STRUCTURES_DATA.structures[0].id
  );

  const selected =
    BUSINESS_STRUCTURES_DATA.structures.find((s) => s.id === selectedId) ||
    BUSINESS_STRUCTURES_DATA.structures[0];

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Business structure categories"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
      >
        {BUSINESS_STRUCTURES_DATA.structures.map((item) => {
          const isSelected = item.id === selectedId;
          return (
            <button
              key={item.id}
              role="tab"
              type="button"
              id={`structure-tab-${item.id}`}
              aria-selected={isSelected}
              aria-controls={`structure-panel-${item.id}`}
              onClick={() => setSelectedId(item.id)}
              className={`min-h-[68px] text-left p-4 rounded-[8px] border transition-all ${
                isSelected
                  ? 'bg-midnight text-ivory border-midnight shadow-sm'
                  : 'bg-pure-white text-graphite border-ledger-border hover:border-midnight/50'
              }`}
            >
              <p
                className={`font-serif text-base ${
                  isSelected ? 'text-ivory' : 'text-midnight'
                }`}
              >
                {item.name}
              </p>
              <p
                className={`text-xs mt-1 leading-snug ${
                  isSelected ? 'text-silver-slate' : 'text-muted-slate'
                }`}
              >
                {item.shortDescription}
              </p>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`structure-panel-${selected.id}`}
        aria-labelledby={`structure-tab-${selected.id}`}
        className="rounded-[10px] border border-ledger-border bg-pure-white p-6 sm:p-8 space-y-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-ledger-border">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-[8px] bg-mist-blue flex items-center justify-center text-midnight shrink-0">
              <Building2 size={21} strokeWidth={1.75} aria-hidden="true" />
            </div>
            <div>
              <p className="type-label text-bronze">Educational Entity Overview</p>
              <h3 className="type-service text-midnight mt-0.5">{selected.name}</h3>
            </div>
          </div>
          <span className="font-mono text-xs px-3 py-1 rounded-[4px] bg-parchment text-muted-slate">
            General Information Only
          </span>
        </div>

        <p className="type-body text-graphite">{selected.overview}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-[8px] bg-ivory border border-ledger-border p-5 space-y-3">
            <h4 className="type-label text-midnight">
              Illustrative Documentation Focus
            </h4>
            <ul className="space-y-2.5">
              {selected.documentationFocus.map((doc) => (
                <li key={doc} className="flex items-start gap-2.5 text-sm text-graphite">
                  <Check
                    size={15}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="shrink-0 mt-0.5 text-deep-green"
                  />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[8px] bg-mist-blue/50 border border-ledger-border p-5 space-y-3">
            <h4 className="type-label text-midnight">Compliance Context</h4>
            <p className="text-sm text-graphite leading-relaxed">
              {selected.complianceContext}
            </p>
          </div>
        </div>

        <DemoNotice>{BUSINESS_STRUCTURES_DATA.educationalDisclaimer}</DemoNotice>
      </div>
    </div>
  );
}
