import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { BrandLogo } from './BrandLogo';
import { MobileNavigation } from './MobileNavigation';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = BRAND_CONFIG.navigation.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0.15, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 border-b ${
          isScrolled
            ? 'bg-pure-white/95 backdrop-blur-md border-ledger-border shadow-[0_8px_24px_-16px_rgba(20,38,56,0.18)]'
            : 'bg-ivory/95 backdrop-blur-sm border-ledger-border/80'
        }`}
      >
        <div className="editorial-container flex items-center justify-between h-[72px] md:h-[82px] gap-4">
          <a
            href="#hero"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass rounded-md py-1"
            aria-label={`${BRAND_CONFIG.name} — Return to top`}
          >
            <BrandLogo variant="light" showDescriptor size="header" />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {BRAND_CONFIG.navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  data-active={isActive}
                  aria-current={isActive ? 'location' : undefined}
                  className={`nav-link-underline text-[15px] font-medium py-1.5 transition-colors ${
                    isActive
                      ? 'text-midnight font-semibold'
                      : 'text-graphite/80 hover:text-midnight'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden lg:inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-[6px] bg-executive-blue text-white text-[14px] font-semibold hover:bg-midnight transition-all duration-200 btn-interactive shadow-sm"
            >
              <span>Discuss Your Requirements</span>
              <ArrowUpRight
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
                className="btn-arrow-icon"
              />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className="lg:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[6px] border border-ledger-border bg-pure-white text-midnight hover:border-midnight transition-colors"
            >
              <Menu size={22} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        returnFocusRef={menuButtonRef}
      />
    </>
  );
}
