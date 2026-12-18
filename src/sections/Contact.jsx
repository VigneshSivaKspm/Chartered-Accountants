import React, { useState } from 'react';
import { Clock, LockKeyhole, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { SectionHeading } from '../components/SectionHeading';
import { BrandLogo } from '../components/BrandLogo';
import { Button } from '../components/Button';
import { ProfessionalDisclaimer } from '../components/ProfessionalDisclaimer';

const CLIENT_CATEGORIES = [
  'Individual',
  'Salaried Professional',
  'Self-Employed Professional',
  'Freelancer',
  'Startup',
  'Proprietorship',
  'Partnership',
  'LLP',
  'Company',
  'Other Organisation',
];

const PROFESSIONAL_SERVICES = [
  'Accounting and Bookkeeping',
  'Income Tax Assistance',
  'GST Services',
  'Auditing',
  'Business Registration',
  'Corporate Compliance',
  'Payroll Accounting',
  'Financial Reporting',
  'Startup Accounting',
  'TDS Assistance',
  'Business Advisory',
  'Financial Documentation',
  'General Professional Discussion',
];

const BUSINESS_INDUSTRIES = [
  'Retail and Wholesale',
  'Manufacturing',
  'Information Technology',
  'E-Commerce',
  'Construction and Real Estate',
  'Healthcare',
  'Education',
  'Hospitality and Restaurants',
  'Transportation and Logistics',
  'Professional Services',
  'Agriculture and Related Businesses',
  'Non-Profit Organisations',
  'Individual / Not Applicable',
];

const CONSULTATION_TYPES = [
  'Accounting Discussion',
  'Tax Information Discussion',
  'Business Documentation Discussion',
  'Financial Reporting Discussion',
  'Compliance Information Discussion',
  'General Advisory Discussion',
];

export function Contact() {
  const [clientCategory, setClientCategory] = useState(CLIENT_CATEGORIES[4]);
  const [serviceOption, setServiceOption] = useState(PROFESSIONAL_SERVICES[0]);
  const [industryOption, setIndustryOption] = useState(BUSINESS_INDUSTRIES[2]);
  const [consultationType, setConsultationType] = useState(CONSULTATION_TYPES[0]);
  const [showPreviewSummary, setShowPreviewSummary] = useState(false);

  const handlePreview = (e) => {
    e.preventDefault();
    setShowPreviewSummary(true);
  };

  return (
    <section
      id="contact"
      className="section-shell bg-ivory border-b border-ledger-border"
    >
      <div className="editorial-container space-y-10">
        <SectionHeading
          eyebrow="Consultation Presentation"
          title="Let's Begin With Understanding Your Requirements."
          description="Explore how a professional consultation briefing is structured. No personal or financial details are collected, stored or transmitted on this demonstration site."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Corporate Information Panel + Location Placeholder */}
          <div
            data-aos="fade-up"
            className="lg:col-span-5 rounded-[12px] border border-ledger-border bg-pure-white p-6 sm:p-8 space-y-7"
          >
            <div className="space-y-3 pb-6 border-b border-ledger-border">
              <BrandLogo variant="light" showDescriptor descriptorText={BRAND_CONFIG.descriptor} />
              <p className="font-serif italic text-bronze text-base pt-1">
                {BRAND_CONFIG.tagline}
              </p>
            </div>

            <div className="space-y-4 text-[15px] text-graphite">
              <div className="flex items-start gap-3">
                <MapPin size={18} strokeWidth={1.75} aria-hidden="true" className="text-bronze shrink-0 mt-0.5" />
                <div>
                  <p className="type-label text-muted-slate">Office Location Placeholder</p>
                  <p className="mt-0.5 font-medium text-midnight">
                    {BRAND_CONFIG.contact.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={18} strokeWidth={1.75} aria-hidden="true" className="text-bronze shrink-0 mt-0.5" />
                <div>
                  <p className="type-label text-muted-slate">Phone Placeholder</p>
                  <p className="mt-0.5 font-mono text-sm text-midnight">
                    {BRAND_CONFIG.contact.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail size={18} strokeWidth={1.75} aria-hidden="true" className="text-bronze shrink-0 mt-0.5" />
                <div>
                  <p className="type-label text-muted-slate">Email Placeholder</p>
                  <a
                    href={`mailto:${BRAND_CONFIG.contact.email}`}
                    className="mt-0.5 block font-medium text-executive-blue hover:text-midnight underline underline-offset-4"
                  >
                    {BRAND_CONFIG.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock size={18} strokeWidth={1.75} aria-hidden="true" className="text-bronze shrink-0 mt-0.5" />
                <div>
                  <p className="type-label text-muted-slate">Business Hours (Placeholder)</p>
                  <p className="mt-0.5 text-midnight">{BRAND_CONFIG.contact.hours}</p>
                  <p className="text-xs text-muted-slate mt-0.5">
                    {BRAND_CONFIG.contact.closedNote}
                  </p>
                </div>
              </div>
            </div>

            {/* Original Architectural Map Placeholder SVG (No Google Maps API) */}
            <div className="rounded-[10px] border border-ledger-border bg-ivory p-4 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-mono text-muted-slate">
                <span>Office Location Illustration</span>
                <span>Map Placeholder</span>
              </div>
              <svg
                viewBox="0 0 360 140"
                className="w-full h-auto rounded-[6px] border border-ledger-border bg-pure-white"
                role="img"
                aria-label="Architectural street grid illustration for demonstration office location placeholder"
              >
                <rect width="360" height="140" fill="#F8F6F0" />
                <line x1="0" y1="45" x2="360" y2="45" stroke="#DADFD9" strokeWidth="2" />
                <line x1="0" y1="98" x2="360" y2="98" stroke="#DADFD9" strokeWidth="1.5" />
                <line x1="85" y1="0" x2="85" y2="140" stroke="#DADFD9" strokeWidth="1.5" />
                <line x1="195" y1="0" x2="195" y2="140" stroke="#DADFD9" strokeWidth="2" />
                <line x1="290" y1="0" x2="290" y2="140" stroke="#DADFD9" strokeWidth="1.5" />
                <rect x="206" y="54" width="72" height="34" rx="4" fill="#E9EFF4" stroke="#28445A" strokeWidth="1" />
                <circle cx="195" cy="45" r="7" fill="#142638" stroke="#B49A61" strokeWidth="2.5" />
                <text x="212" y="75" fontSize="9" fontFamily="monospace" fill="#142638">
                  Business Centre
                </text>
              </svg>
              <p className="text-[11px] font-mono text-muted-slate">
                Illustrative placeholder diagram — no real office address is represented.
              </p>
            </div>
          </div>

          {/* Right Column: Demonstration Consultation Interface */}
          <div
            data-aos="fade-up"
            data-aos-delay="90"
            className="lg:col-span-7 rounded-[12px] border border-ledger-border bg-pure-white p-6 sm:p-8 lg:p-10 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-ledger-border">
              <div>
                <p className="type-label text-bronze">Presentation Interface</p>
                <h3 className="font-serif text-xl sm:text-2xl text-midnight mt-0.5">
                  Demonstration consultation form
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-slate bg-parchment/70 px-3 py-1 rounded-[4px]">
                <LockKeyhole size={13} strokeWidth={1.75} aria-hidden="true" />
                Read-Only Personal Fields
              </span>
            </div>

            <ProfessionalDisclaimer
              title="Zero Data Collection"
              text="This is a demonstration website. Consultations, financial records and personal information are not collected or submitted."
            />

            <form onSubmit={handlePreview} className="space-y-5" aria-label="Demonstration consultation form">
              {/* Disabled / Read-only Personal Information Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="demo-full-name" className="block text-sm font-semibold text-midnight">
                    Full Name <span className="font-mono text-xs text-muted-slate">(Disabled in demo)</span>
                  </label>
                  <input
                    id="demo-full-name"
                    type="text"
                    readOnly
                    disabled
                    value="Demonstration Visitor (Sample)"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-[6px] border border-ledger-border bg-ivory text-muted-slate text-sm cursor-not-allowed"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="demo-business-name" className="block text-sm font-semibold text-midnight">
                    Business Name <span className="font-mono text-xs text-muted-slate">(Disabled in demo)</span>
                  </label>
                  <input
                    id="demo-business-name"
                    type="text"
                    readOnly
                    disabled
                    value="Fictional Enterprise (Sample)"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-[6px] border border-ledger-border bg-ivory text-muted-slate text-sm cursor-not-allowed"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="demo-email" className="block text-sm font-semibold text-midnight">
                    Email Address <span className="font-mono text-xs text-muted-slate">(Disabled in demo)</span>
                  </label>
                  <input
                    id="demo-email"
                    type="email"
                    readOnly
                    disabled
                    value="visitor@example.com"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-[6px] border border-ledger-border bg-ivory text-muted-slate text-sm cursor-not-allowed"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="demo-mobile" className="block text-sm font-semibold text-midnight">
                    Mobile Number <span className="font-mono text-xs text-muted-slate">(Disabled in demo)</span>
                  </label>
                  <input
                    id="demo-mobile"
                    type="tel"
                    readOnly
                    disabled
                    value="+91 XXXXX XXXXX"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-[6px] border border-ledger-border bg-ivory text-muted-slate text-sm cursor-not-allowed"
                  />
                </div>
              </div>

              {/* Interactive Non-Personal Presentation Selectors */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-ledger-border">
                <div className="space-y-1.5">
                  <label htmlFor="demo-client-category" className="block text-sm font-semibold text-midnight">
                    Client Category
                  </label>
                  <select
                    id="demo-client-category"
                    value={clientCategory}
                    onChange={(e) => {
                      setClientCategory(e.target.value);
                      setShowPreviewSummary(false);
                    }}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-[6px] border border-ledger-border bg-pure-white text-midnight text-sm focus:border-midnight"
                  >
                    {CLIENT_CATEGORIES.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="demo-service-option" className="block text-sm font-semibold text-midnight">
                    Required Professional Service
                  </label>
                  <select
                    id="demo-service-option"
                    value={serviceOption}
                    onChange={(e) => {
                      setServiceOption(e.target.value);
                      setShowPreviewSummary(false);
                    }}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-[6px] border border-ledger-border bg-pure-white text-midnight text-sm focus:border-midnight"
                  >
                    {PROFESSIONAL_SERVICES.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="demo-industry" className="block text-sm font-semibold text-midnight">
                    Business Industry
                  </label>
                  <select
                    id="demo-industry"
                    value={industryOption}
                    onChange={(e) => {
                      setIndustryOption(e.target.value);
                      setShowPreviewSummary(false);
                    }}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-[6px] border border-ledger-border bg-pure-white text-midnight text-sm focus:border-midnight"
                  >
                    {BUSINESS_INDUSTRIES.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="demo-consultation-type" className="block text-sm font-semibold text-midnight">
                    Preferred Consultation Type
                  </label>
                  <select
                    id="demo-consultation-type"
                    value={consultationType}
                    onChange={(e) => {
                      setConsultationType(e.target.value);
                      setShowPreviewSummary(false);
                    }}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-[6px] border border-ledger-border bg-pure-white text-midnight text-sm focus:border-midnight"
                  >
                    {CONSULTATION_TYPES.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="demo-general-requirements" className="block text-sm font-semibold text-midnight">
                  General Requirements <span className="font-mono text-xs text-muted-slate">(Disabled in demo)</span>
                </label>
                <textarea
                  id="demo-general-requirements"
                  rows={3}
                  readOnly
                  disabled
                  value="Demonstration interface only — do not enter PAN, Aadhaar, GSTIN, financial records or confidential information."
                  className="w-full px-3.5 py-2.5 rounded-[6px] border border-ledger-border bg-ivory text-muted-slate text-sm cursor-not-allowed resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <Button type="submit" variant="primary" icon="up-right">
                  Discuss Your Requirements
                </Button>
                <span className="text-xs font-mono text-muted-slate">
                  Presentation preview only &bull; Nothing is submitted
                </span>
              </div>
            </form>

            {showPreviewSummary && (
              <div
                role="status"
                className="rounded-[8px] border border-ledger-border bg-mist-blue/65 p-5 space-y-2.5"
              >
                <p className="type-label text-bronze">
                  Presentation Selection Summary (Not Submitted)
                </p>
                <p className="text-sm text-midnight leading-relaxed">
                  You selected an illustrative{' '}
                  <strong>{consultationType}</strong> overview for a{' '}
                  <strong>{clientCategory}</strong> in{' '}
                  <strong>{industryOption}</strong> focusing on{' '}
                  <strong>{serviceOption}</strong>. No request was transmitted
                  or stored because LEO Advisory is a frontend demonstration
                  website.
                </p>
                <div className="flex flex-wrap gap-4 pt-1 text-xs font-semibold text-executive-blue">
                  <a href="#services" className="underline underline-offset-4 hover:text-midnight">
                    Review Service Explorer
                  </a>
                  <a href="#document-guide" className="underline underline-offset-4 hover:text-midnight">
                    View Document Preparation Guide
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
