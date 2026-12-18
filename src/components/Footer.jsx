import React from 'react';
import { Clock, Globe, Linkedin, Mail, MapPin, Phone, ArrowUp } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { BrandLogo } from './BrandLogo';
import { DeveloperCredit } from './DeveloperCredit';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-deep-navy text-ivory border-t border-brass/30">
      <div className="editorial-container py-14 md:py-20">
        {/* Top Footer 5-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1 — Corporate Identity */}
          <div className="lg:col-span-4 space-y-5 pr-0 lg:pr-6">
            <BrandLogo variant="dark" showDescriptor descriptorText={BRAND_CONFIG.descriptor} size="footer" />
            <p className="font-serif italic text-brass text-base">
              {BRAND_CONFIG.tagline}
            </p>
            <p className="text-sm text-silver-slate leading-relaxed max-w-sm">
              Explore accounting, taxation, financial reporting, compliance and business advisory concepts through a professionally designed demonstration website.
            </p>
          </div>

          {/* Column 2 — Accounting and Taxation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="type-label text-brass">Accounting &amp; Tax</h3>
            <ul className="space-y-2.5 text-sm text-silver-slate">
              <li><a href="#accounting" className="hover:text-ivory transition-colors">Accounting and Bookkeeping</a></li>
              <li><a href="#income-tax" className="hover:text-ivory transition-colors">Income Tax Assistance</a></li>
              <li><a href="#gst" className="hover:text-ivory transition-colors">GST Services</a></li>
              <li><a href="#services" className="hover:text-ivory transition-colors">TDS Assistance</a></li>
              <li><a href="#document-guide" className="hover:text-ivory transition-colors">Payroll Accounting</a></li>
              <li><a href="#financial-reporting" className="hover:text-ivory transition-colors">Financial Reporting</a></li>
            </ul>
          </div>

          {/* Column 3 — Business Services */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="type-label text-brass">Business Services</h3>
            <ul className="space-y-2.5 text-sm text-silver-slate">
              <li><a href="#audit" className="hover:text-ivory transition-colors">Audit and Assurance</a></li>
              <li><a href="#business-registration" className="hover:text-ivory transition-colors">Business Registration</a></li>
              <li><a href="#compliance-guide" className="hover:text-ivory transition-colors">Corporate Compliance</a></li>
              <li><a href="#startup-solutions" className="hover:text-ivory transition-colors">Startup Accounting</a></li>
              <li><a href="#services" className="hover:text-ivory transition-colors">Financial Due Diligence</a></li>
              <li><a href="#business-advisory" className="hover:text-ivory transition-colors">Business Advisory</a></li>
            </ul>
          </div>

          {/* Column 4 — Resources */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="type-label text-brass">Resources</h3>
            <ul className="space-y-2.5 text-sm text-silver-slate">
              <li><a href="#individuals" className="hover:text-ivory transition-colors">Individual Services</a></li>
              <li><a href="#businesses" className="hover:text-ivory transition-colors">Business Solutions</a></li>
              <li><a href="#industries" className="hover:text-ivory transition-colors">Industries</a></li>
              <li><a href="#about" className="hover:text-ivory transition-colors">About Us</a></li>
              <li><a href="#insights" className="hover:text-ivory transition-colors">Financial Insights</a></li>
              <li><a href="#faq" className="hover:text-ivory transition-colors">Frequently Asked Questions</a></li>
            </ul>
          </div>

          {/* Column 5 — Contact */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="type-label text-brass">Contact (Demo)</h3>
            <ul className="space-y-3 text-sm text-silver-slate">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} strokeWidth={1.75} aria-hidden="true" className="shrink-0 mt-0.5 text-brass" />
                <span>{BRAND_CONFIG.contact.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-brass" />
                <span className="font-mono text-[13px]">{BRAND_CONFIG.contact.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-brass" />
                <a href={`mailto:${BRAND_CONFIG.contact.email}`} className="hover:text-ivory transition-colors break-all">
                  {BRAND_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock size={16} strokeWidth={1.75} aria-hidden="true" className="shrink-0 mt-0.5 text-brass" />
                <span className="text-xs leading-relaxed">
                  {BRAND_CONFIG.contact.hours}
                  <br />
                  {BRAND_CONFIG.contact.closedNote}
                </span>
              </li>
            </ul>

            <div className="pt-2 flex items-center gap-3" aria-label="Demonstration social profile placeholders">
              <span
                title="Demonstration LinkedIn placeholder"
                className="w-9 h-9 rounded-[6px] border border-silver-slate/25 flex items-center justify-center text-silver-slate/80"
                aria-label="LinkedIn placeholder (non-active demonstration icon)"
              >
                <Linkedin size={16} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span
                title="Demonstration Portal placeholder"
                className="w-9 h-9 rounded-[6px] border border-silver-slate/25 flex items-center justify-center text-silver-slate/80"
                aria-label="Website placeholder (non-active demonstration icon)"
              >
                <Globe size={16} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="ml-auto w-9 h-9 rounded-[6px] border border-silver-slate/25 flex items-center justify-center text-ivory hover:border-brass hover:text-brass transition-colors"
              >
                <ArrowUp size={16} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer Bottom Disclaimers */}
        <div className="mt-14 pt-8 border-t border-silver-slate/15 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-silver-slate">
            <p>Copyright &copy; {BRAND_CONFIG.name} — Demonstration Website.</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a href="#contact" className="hover:text-ivory transition-colors">
                Privacy Policy (Placeholder)
              </a>
              <a href="#contact" className="hover:text-ivory transition-colors">
                Terms &amp; Conditions (Placeholder)
              </a>
              <a href="#faq" className="hover:text-ivory transition-colors">
                Professional Services Disclaimer
              </a>
            </div>
          </div>

          <p className="text-xs text-silver-slate/85 leading-relaxed max-w-5xl">
            {BRAND_CONFIG.footerDisclaimer}
          </p>
        </div>
      </div>

      {/* Mandatory Legendary One Developer Attribution — Absolute Bottom */}
      <DeveloperCredit />
    </footer>
  );
}
