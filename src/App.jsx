import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import { Header } from './components/Header';
import { Footer } from './components/Footer';

import { Hero } from './sections/Hero';
import { ClientPathways } from './sections/ClientPathways';
import { ProfessionalPrinciples } from './sections/ProfessionalPrinciples';
import { Services } from './sections/Services';
import { Accounting } from './sections/Accounting';
import { IncomeTax } from './sections/IncomeTax';
import { GSTServices } from './sections/GSTServices';
import { AuditAndAssurance } from './sections/AuditAndAssurance';
import { BusinessRegistration } from './sections/BusinessRegistration';
import { StartupSolutions } from './sections/StartupSolutions';
import { FinancialReporting } from './sections/FinancialReporting';
import { BusinessAdvisory } from './sections/BusinessAdvisory';
import { IndustrySolutions } from './sections/IndustrySolutions';
import { ComplianceGuide } from './sections/ComplianceGuide';
import { DocumentGuide } from './sections/DocumentGuide';
import { EngagementProcess } from './sections/EngagementProcess';
import { About } from './sections/About';
import { Statistics } from './sections/Statistics';
import { CaseStudies } from './sections/CaseStudies';
import { WhyChooseUs } from './sections/WhyChooseUs';
import { Team } from './sections/Team';
import { Insights } from './sections/Insights';
import { Testimonials } from './sections/Testimonials';
import { FAQ } from './sections/FAQ';
import { ConversionBanner } from './sections/ConversionBanner';
import { Contact } from './sections/Contact';

export function App() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
      mirror: false,
      disable: () =>
        window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-graphite">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        <Hero />
        <ClientPathways />
        <ProfessionalPrinciples />
        <Services />
        <Accounting />
        <IncomeTax />
        <GSTServices />
        <AuditAndAssurance />
        <BusinessRegistration />
        <StartupSolutions />
        <FinancialReporting />
        <BusinessAdvisory />
        <IndustrySolutions />
        <ComplianceGuide />
        <DocumentGuide />
        <EngagementProcess />
        <About />
        <Statistics />
        <CaseStudies />
        <WhyChooseUs />
        <Team />
        <Insights />
        <Testimonials />
        <FAQ />
        <ConversionBanner />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
