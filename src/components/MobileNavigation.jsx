import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, Mail, MapPin, Phone, X } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { BrandLogo } from './BrandLogo';

export function MobileNavigation({ isOpen, onClose, returnFocusRef }) {
  const closeBtnRef = useRef(null);
  const firstLinkRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (returnFocusRef?.current) {
        returnFocusRef.current.focus();
      }
    };
  }, [isOpen, onClose, returnFocusRef]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="fixed inset-0 z-50 lg:hidden flex flex-col bg-ivory text-graphite overflow-y-auto"
    >
      <div className="flex items-center justify-between px-4 sm:px-6 h-[72px] border-b border-ledger-border bg-pure-white shrink-0">
        <BrandLogo variant="light" showDescriptor size="drawer" />
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[6px] border border-ledger-border bg-ivory text-midnight hover:border-midnight transition-colors"
        >
          <X size={22} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      <div className="flex-1 flex flex-col justify-between px-5 sm:px-8 py-8 gap-8">
        <nav aria-label="Mobile links" className="flex flex-col divide-y divide-ledger-border">
          {BRAND_CONFIG.navigation.map((item, idx) => (
            <a
              key={item.id}
              ref={idx === 0 ? firstLinkRef : undefined}
              href={item.href}
              onClick={onClose}
              className="py-4 min-h-[52px] flex items-center justify-between font-serif text-xl text-midnight hover:text-executive-blue transition-colors"
            >
              <span>{item.label}</span>
              <span className="type-label text-bronze">0{idx + 1}</span>
            </a>
          ))}
        </nav>

        <div className="space-y-6">
          <a
            href="#contact"
            onClick={onClose}
            className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[6px] bg-executive-blue text-white text-base font-semibold hover:bg-midnight transition-colors"
          >
            <span>Discuss Your Requirements</span>
            <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden="true" />
          </a>

          <div className="rounded-[10px] border border-ledger-border bg-pure-white p-5 space-y-3 text-sm text-muted-slate">
            <p className="type-label text-bronze">Demonstration Contact Info</p>
            <div className="flex items-start gap-2.5">
              <MapPin size={16} strokeWidth={1.75} aria-hidden="true" className="shrink-0 mt-0.5 text-midnight" />
              <span>{BRAND_CONFIG.contact.address}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone size={16} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-midnight" />
              <span className="font-mono text-[13px]">{BRAND_CONFIG.contact.phone}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail size={16} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-midnight" />
              <span>{BRAND_CONFIG.contact.email}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
