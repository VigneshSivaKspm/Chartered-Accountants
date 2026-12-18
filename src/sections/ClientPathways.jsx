import React from 'react';
import { ClientPathway } from '../components/ClientPathway';

export function ClientPathways() {
  return (
    <section className="section-shell bg-pure-white border-b border-ledger-border">
      <div className="editorial-container space-y-10">
        <ClientPathway
          id="individuals"
          panelNumber="01"
          label="For Individuals"
          theme="light"
          headline="Personal Finances. Professional Clarity."
          description="Explore accounting and taxation service concepts designed around the financial information, documentation and professional requirements of individuals and self-employed professionals."
          categories={[
            'Individual income tax-related assistance',
            'Professional income documentation',
            'Financial record organisation',
            'Tax-related consultation concepts',
            'Personal financial information organisation',
          ]}
          ctaLabel="Explore Individual Services"
          ctaHref="#income-tax"
          imageSrc="/images/individual-consultation.webp"
          imageAlt="One-to-one advisory consultation workspace in warm daylight"
        />

        <ClientPathway
          id="businesses"
          panelNumber="02"
          label="For Businesses"
          theme="dark"
          headline="Your Business Deserves Financial Understanding."
          description="Explore professional accounting, regulatory compliance, financial reporting and business advisory concepts designed around the evolving requirements of organisations."
          categories={[
            'Business accounting',
            'GST-related assistance',
            'Audit and assurance',
            'Corporate compliance',
            'Financial reporting',
            'Business advisory',
          ]}
          ctaLabel="Explore Business Services"
          ctaHref="#services"
          imageSrc="/images/advisory-exec.webp"
          imageAlt="Executive representing structured corporate accounting and business advisory"
        />
      </div>
    </section>
  );
}
