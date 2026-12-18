import React from 'react';
import { FolderOpen, FileText } from 'lucide-react';

export function DocumentPreview({ category }) {
  if (!category) return null;

  return (
    <div className="rounded-[10px] border border-ledger-border bg-pure-white p-6 sm:p-7 space-y-5 shadow-[0_12px_28px_-18px_rgba(20,38,56,0.16)]">
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-ledger-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-[6px] bg-mist-blue flex items-center justify-center text-midnight">
            <FolderOpen size={20} strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div>
            <p className="type-label text-bronze">{category.folderCode}</p>
            <h4 className="font-serif text-lg text-midnight">
              {category.samplePreview.header}
            </h4>
          </div>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-[4px] bg-parchment text-muted-slate">
          Illustrative Only
        </span>
      </div>

      {/* Original SVG Document Schematic */}
      <div className="rounded-[8px] border border-ledger-border bg-ivory p-4 space-y-2.5">
        {category.samplePreview.lines.map((line) => (
          <div key={line} className="flex items-center gap-2.5 text-sm text-graphite">
            <FileText size={14} strokeWidth={1.75} aria-hidden="true" className="text-bronze shrink-0" />
            <span className="font-mono text-[12.5px]">{line}</span>
          </div>
        ))}
      </div>

      <p className="text-xs text-muted-slate">
        Fictional document folder structure — no files are uploaded or stored.
      </p>
    </div>
  );
}
