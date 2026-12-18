import React, { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { SERVICES_DATA } from '../data/services';
import { Button } from './Button';
import { DemoNotice } from './DemoNotice';

export function ServiceExplorer() {
  const [selectedId, setSelectedId] = useState(SERVICES_DATA[0].id);
  const [mobileOpenId, setMobileOpenId] = useState(SERVICES_DATA[0].id);

  const selectedService =
    SERVICES_DATA.find((item) => item.id === selectedId) || SERVICES_DATA[0];

  return (
    <div>
      {/* Desktop Explorer */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Vertical Navigation */}
        <div
          role="tablist"
          aria-label="Chartered Accountancy Service Categories"
          aria-orientation="vertical"
          className="lg:col-span-4 rounded-[10px] border border-ledger-border bg-pure-white p-2.5 divide-y divide-ledger-border/60"
        >
          {SERVICES_DATA.map((service) => {
            const isSelected = service.id === selectedId;
            return (
              <button
                key={service.id}
                role="tab"
                type="button"
                id={`service-tab-${service.id}`}
                aria-selected={isSelected}
                aria-controls={`service-panel-${service.id}`}
                onClick={() => setSelectedId(service.id)}
                className={`w-full text-left px-4 py-3.5 rounded-[6px] transition-all flex items-center justify-between gap-3 ${
                  isSelected
                    ? 'bg-midnight text-ivory shadow-sm'
                    : 'text-graphite hover:bg-parchment/50'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`font-mono text-xs shrink-0 ${
                      isSelected ? 'text-brass' : 'text-bronze'
                    }`}
                  >
                    {service.code}
                  </span>
                  <span className="font-semibold text-[15px] truncate">
                    {service.title}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full shrink-0 transition-opacity ${
                    isSelected ? 'bg-brass opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Right Selected Service Panel */}
        <div
          role="tabpanel"
          id={`service-panel-${selectedService.id}`}
          aria-labelledby={`service-tab-${selectedService.id}`}
          className="lg:col-span-8 rounded-[12px] border border-ledger-border bg-pure-white overflow-hidden shadow-[0_14px_34px_-20px_rgba(20,38,56,0.18)]"
        >
          <div className="grid grid-cols-12">
            <div className="col-span-12 xl:col-span-7 p-8 xl:p-10 space-y-6">
              <div className="flex items-center justify-between gap-4 border-b border-ledger-border pb-4">
                <span className="type-label text-bronze">
                  Service {selectedService.code} — Illustrative Scope
                </span>
                <span className="font-mono text-xs text-muted-slate">
                  12 Practice Areas
                </span>
              </div>

              <h3 className="type-service text-midnight">
                {selectedService.title}
              </h3>

              <p className="type-body text-muted-slate">
                {selectedService.description}
              </p>

              <div>
                <h4 className="type-label text-midnight mb-3.5">
                  Scope Highlights
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5">
                  {selectedService.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2 text-[14.5px] text-graphite">
                      <Check
                        size={15}
                        strokeWidth={2}
                        aria-hidden="true"
                        className="shrink-0 mt-1 text-deep-green"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <DemoNotice>{selectedService.educationalNote}</DemoNotice>

              <div className="pt-1">
                <Button href={selectedService.targetSection} variant="primary">
                  {selectedService.cta}
                </Button>
              </div>
            </div>

            <div className="col-span-12 xl:col-span-5 relative min-h-[280px] bg-parchment editorial-image-zoom overflow-hidden">
              <img
                src={selectedService.image}
                alt={selectedService.imageAlt}
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-deep-navy/85 via-deep-navy/40 to-transparent">
                <p className="text-xs font-mono text-ivory/90">
                  Illustrative Visual — {selectedService.shortTitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Accessible Accordion */}
      <div className="lg:hidden space-y-3">
        {SERVICES_DATA.map((service) => {
          const isOpen = mobileOpenId === service.id;
          return (
            <div
              key={service.id}
              className="rounded-[10px] border border-ledger-border bg-pure-white overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`mobile-service-panel-${service.id}`}
                onClick={() => setMobileOpenId(isOpen ? '' : service.id)}
                className={`w-full min-h-[56px] px-4 sm:px-5 py-4 flex items-center justify-between gap-3 text-left transition-colors ${
                  isOpen ? 'bg-midnight text-ivory' : 'bg-pure-white text-midnight'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className={`font-mono text-xs ${isOpen ? 'text-brass' : 'text-bronze'}`}>
                    {service.code}
                  </span>
                  <span className="font-serif text-[17px] font-normal truncate">
                    {service.title}
                  </span>
                </div>
                <ChevronDown
                  size={18}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className={`shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-brass' : 'text-muted-slate'
                  }`}
                />
              </button>

              {isOpen && (
                <div
                  id={`mobile-service-panel-${service.id}`}
                  className="p-5 sm:p-6 space-y-5 border-t border-ledger-border"
                >
                  <div className="aspect-[16/9] rounded-[8px] overflow-hidden bg-parchment">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="type-body text-muted-slate">{service.description}</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {service.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2 text-sm text-graphite">
                        <Check
                          size={15}
                          strokeWidth={2}
                          aria-hidden="true"
                          className="shrink-0 mt-0.5 text-deep-green"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                  <DemoNotice>{service.educationalNote}</DemoNotice>
                  <Button href={service.targetSection} variant="primary" className="w-full sm:w-auto">
                    {service.cta}
                  </Button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
