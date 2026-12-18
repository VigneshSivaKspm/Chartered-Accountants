import React, { useState } from 'react';
import { Check, LockKeyhole } from 'lucide-react';
import { DOCUMENT_CATEGORIES_DATA } from '../data/documentCategories';
import { SectionHeading } from '../components/SectionHeading';
import { DocumentPreview } from '../components/DocumentPreview';
import { Button } from '../components/Button';

export function DocumentGuide() {
  const [selectedId, setSelectedId] = useState(
    DOCUMENT_CATEGORIES_DATA.categories[0].id
  );

  const activeCategory =
    DOCUMENT_CATEGORIES_DATA.categories.find((c) => c.id === selectedId) ||
    DOCUMENT_CATEGORIES_DATA.categories[0];

  return (
    <section
      id="document-guide"
      className="section-shell bg-mist-blue/55 border-b border-ledger-border"
    >
      <div className="editorial-container space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Professional Document Preparation Guide"
            title="Better Documentation Makes Better Conversations Possible."
            description="Review how individuals and businesses typically group financial records before accounting, tax or corporate discussions."
          />
          <Button href="#insights" variant="secondary" className="self-start lg:self-auto shrink-0">
            Explore Documentation Resources
          </Button>
        </div>

        {/* Prominent Privacy Notice — Zero upload controls */}
        <div
          role="alert"
          className="rounded-[10px] border border-bronze/40 bg-pure-white p-5 flex items-start gap-3.5 shadow-sm"
        >
          <LockKeyhole
            size={20}
            strokeWidth={1.75}
            aria-hidden="true"
            className="text-bronze shrink-0 mt-0.5"
          />
          <div className="space-y-1">
            <p className="type-label text-bronze">Confidentiality &amp; Privacy Notice</p>
            <p className="text-[15px] font-semibold text-midnight">
              {DOCUMENT_CATEGORIES_DATA.privacyWarning}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Category Selector + Checklist */}
          <div className="lg:col-span-6 space-y-4">
            <div
              role="tablist"
              aria-label="Document categories"
              className="flex flex-wrap gap-2"
            >
              {DOCUMENT_CATEGORIES_DATA.categories.map((cat) => {
                const isSelected = cat.id === selectedId;
                return (
                  <button
                    key={cat.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(cat.id)}
                    className={`min-h-[44px] px-4 py-2 rounded-[6px] text-sm font-medium transition-all ${
                      isSelected
                        ? 'bg-midnight text-ivory'
                        : 'bg-pure-white text-graphite border border-ledger-border hover:border-midnight'
                    }`}
                  >
                    {cat.title}
                  </button>
                );
              })}
            </div>

            <div className="rounded-[10px] border border-ledger-border bg-pure-white p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-ledger-border pb-3">
                <h3 className="font-serif text-xl text-midnight">
                  {activeCategory.title}
                </h3>
                <span className="font-mono text-xs text-bronze">
                  {activeCategory.folderCode}
                </span>
              </div>
              <ul className="space-y-2.5">
                {activeCategory.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[15px] text-graphite">
                    <Check
                      size={16}
                      strokeWidth={2}
                      aria-hidden="true"
                      className="shrink-0 mt-1 text-deep-green"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Illustrated Non-Sensitive Folder Preview */}
          <div className="lg:col-span-6" data-aos="fade-up">
            <DocumentPreview category={activeCategory} />
          </div>
        </div>
      </div>
    </section>
  );
}
