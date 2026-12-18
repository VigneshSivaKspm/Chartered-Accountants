import React from 'react';
import { AccessibleModal } from './AccessibleModal';
import { DemoNotice } from './DemoNotice';
import { ARTICLES_DATA } from '../data/articles';

export function ArticleDetails({ article, onClose }) {
  return (
    <AccessibleModal
      isOpen={Boolean(article)}
      onClose={onClose}
      eyebrow={article ? `${article.category} • ${article.readTime}` : ''}
      title={article?.title || ''}
    >
      {article && (
        <div className="space-y-6">
          <p className="text-base font-medium text-midnight leading-relaxed border-l-2 border-brass pl-4">
            {article.summary}
          </p>

          <div className="space-y-4">
            {article.body.map((paragraph, idx) => (
              <p key={idx} className="type-body text-graphite leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          <DemoNotice>{ARTICLES_DATA.notice}</DemoNotice>
        </div>
      )}
    </AccessibleModal>
  );
}
