import React from 'react';
import {
  Scale,
  LockKeyhole,
  FolderOpen,
  BriefcaseBusiness,
  Landmark,
} from 'lucide-react';

const PRINCIPLES = [
  {
    title: 'Professional Integrity',
    description: 'Clear and responsible communication',
    Icon: Scale,
  },
  {
    title: 'Financial Confidentiality',
    description: 'Respect for sensitive financial information',
    Icon: LockKeyhole,
  },
  {
    title: 'Structured Documentation',
    description: 'Organised financial records and information',
    Icon: FolderOpen,
  },
  {
    title: 'Business Understanding',
    description: 'Service concepts aligned with individual requirements',
    Icon: BriefcaseBusiness,
  },
  {
    title: 'Regulatory Awareness',
    description: 'Recognition of relevant professional and compliance considerations',
    Icon: Landmark,
  },
];

export function ProfessionalPrinciples() {
  return (
    <section
      aria-label="Professional service principles"
      className="bg-ivory border-b border-ledger-border py-12 md:py-16"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-ledger-border gap-y-6 lg:gap-y-0">
          {PRINCIPLES.map((item, idx) => {
            const Icon = item.Icon;
            return (
              <div
                key={item.title}
                data-aos="fade-up"
                data-aos-delay={idx * 55}
                className="pt-5 sm:pt-0 lg:px-6 first:lg:pl-0 last:lg:pr-0 space-y-2.5"
              >
                <div className="flex items-center gap-2.5 text-midnight">
                  <Icon
                    size={18}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="text-bronze shrink-0"
                  />
                  <h2 className="font-serif text-[17px] text-midnight">
                    {item.title}
                  </h2>
                </div>
                <p className="text-sm text-muted-slate leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
