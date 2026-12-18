import React, { useState } from 'react';
import { ARTICLES_DATA } from '../data/articles';
import { SectionHeading } from '../components/SectionHeading';
import { ArticlePreview } from '../components/ArticlePreview';
import { ArticleDetails } from '../components/ArticleDetails';
import { DemoNotice } from '../components/DemoNotice';

export function Insights() {
  const [selectedArticle, setSelectedArticle] = useState(null);

  return (
    <section
      id="insights"
      className="section-shell bg-ivory border-b border-ledger-border"
    >
      <div className="editorial-container space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Financial & Business Insights"
            title="Financial Knowledge, Clearly Explained."
            description="Eight concise educational briefs covering accounting workflows, financial statements, reconciliation and audit preparation."
          />
          <DemoNotice className="self-start lg:self-auto shrink-0">
            {ARTICLES_DATA.notice}
          </DemoNotice>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {ARTICLES_DATA.items.map((article, idx) => (
            <ArticlePreview
              key={article.id}
              article={article}
              index={idx}
              onSelect={setSelectedArticle}
            />
          ))}
        </div>
      </div>

      <ArticleDetails
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />
    </section>
  );
}
