import React from 'react';
import { FileCheck, Receipt } from 'lucide-react';
import { GST_EXAMPLES_DATA } from '../data/gstExamples';
import { SectionHeading } from '../components/SectionHeading';
import { FinancialChart } from '../components/FinancialChart';
import { DemoNotice } from '../components/DemoNotice';
import { Button } from '../components/Button';

export function GSTServices() {
  const {
    serviceCategories,
    reconciliationSummary,
    fictionalInvoicePreview,
    fictionalRegisters,
    notice,
    reviewClarification,
  } = GST_EXAMPLES_DATA;

  return (
    <section
      id="gst"
      className="section-shell bg-pure-white border-b border-ledger-border"
    >
      <div className="editorial-container space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="GST & Indirect Tax Concepts"
            title="Organised Transactions. Structured Compliance."
            description="Consistent invoice documentation and regular comparison of sales and purchase registers simplify indirect tax administration."
          />
          <Button href="#contact" variant="primary" className="self-start lg:self-auto shrink-0">
            Explore GST Assistance
          </Button>
        </div>

        {/* Visual Composition: Invoice, Sales/Purchase Registers & Reconciliation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Reconciliation Summary & Visualisation */}
          <div
            data-aos="fade-up"
            className="lg:col-span-6 ledger-surface p-6 sm:p-8 space-y-6"
          >
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-ledger-border">
              <div className="flex items-center gap-2.5">
                <FileCheck size={19} strokeWidth={1.75} aria-hidden="true" className="text-bronze" />
                <h3 className="font-serif text-xl text-midnight">
                  Fictional Reconciliation Example
                </h3>
              </div>
              <span className="font-mono text-xs text-muted-slate">Illustrative</span>
            </div>

            <div className="divide-y divide-ledger-border border border-ledger-border rounded-[8px] overflow-hidden">
              {reconciliationSummary.map((row) => (
                <div
                  key={row.category}
                  className="px-4 py-3.5 flex items-center justify-between gap-4 bg-ivory/40"
                >
                  <span className="text-[15px] text-graphite">{row.category}</span>
                  <span
                    className={`font-mono text-base font-semibold tabular-nums px-2.5 py-0.5 rounded-[4px] ${
                      row.tone === 'positive'
                        ? 'bg-soft-green text-deep-green'
                        : row.tone === 'attention'
                          ? 'bg-parchment text-bronze'
                          : 'text-midnight'
                    }`}
                  >
                    {row.value}
                  </span>
                </div>
              ))}
            </div>

            <FinancialChart type="gst" />

            <div className="space-y-2.5">
              <DemoNotice className="w-full">{notice}</DemoNotice>
              <p className="text-xs text-muted-slate leading-relaxed">
                {reviewClarification}
              </p>
            </div>
          </div>

          {/* Right: Original Fictional Invoice & Register Previews */}
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="lg:col-span-6 space-y-5"
          >
            <div className="rounded-[10px] border border-ledger-border bg-ivory p-6 space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-ledger-border">
                <div className="flex items-center gap-2.5">
                  <Receipt size={18} strokeWidth={1.75} aria-hidden="true" className="text-bronze" />
                  <h3 className="font-serif text-lg text-midnight">
                    Original Fictional Invoice Layout
                  </h3>
                </div>
                <span className="font-mono text-xs text-bronze">
                  {fictionalInvoicePreview.documentNumber}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="rounded-[6px] bg-pure-white border border-ledger-border p-3">
                  <p className="type-label text-muted-slate">Supplier (Fictional)</p>
                  <p className="font-medium text-midnight mt-1">
                    {fictionalInvoicePreview.issuer}
                  </p>
                </div>
                <div className="rounded-[6px] bg-pure-white border border-ledger-border p-3">
                  <p className="type-label text-muted-slate">Recipient (Fictional)</p>
                  <p className="font-medium text-midnight mt-1">
                    {fictionalInvoicePreview.recipient}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-[6px] bg-pure-white border border-ledger-border px-4 py-3 text-sm">
                <span className="text-muted-slate">Illustrative Taxable Value</span>
                <span className="font-mono font-semibold text-midnight tabular-nums">
                  {fictionalInvoicePreview.taxableValue}
                </span>
              </div>
              <p className="text-xs font-mono text-muted-slate">
                {fictionalInvoicePreview.illustrativeNote}
              </p>
            </div>

            {/* Compact Fictional Sales & Purchase Register Samples */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-[10px] border border-ledger-border bg-pure-white p-4 space-y-3">
                <p className="type-label text-bronze">Sales Register (Sample)</p>
                <div className="divide-y divide-ledger-border text-xs">
                  {fictionalRegisters.salesRegisterSample.map((row) => (
                    <div key={row.ref} className="py-2 flex items-center justify-between gap-2">
                      <div>
                        <span className="font-mono text-midnight">{row.ref}</span>
                        <p className="text-muted-slate">{row.party}</p>
                      </div>
                      <span className="font-mono text-midnight tabular-nums">{row.amount}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[10px] border border-ledger-border bg-pure-white p-4 space-y-3">
                <p className="type-label text-bronze">Purchase Register (Sample)</p>
                <div className="divide-y divide-ledger-border text-xs">
                  {fictionalRegisters.purchaseRegisterSample.map((row) => (
                    <div key={row.ref} className="py-2 flex items-center justify-between gap-2">
                      <div>
                        <span className="font-mono text-midnight">{row.ref}</span>
                        <p className="text-muted-slate">{row.supplier}</p>
                      </div>
                      <span className="font-mono text-midnight tabular-nums">{row.amount}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 6 GST Service Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {serviceCategories.map((item, idx) => (
            <article
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 60}
              className="rounded-[10px] border border-ledger-border bg-ivory/65 p-6 space-y-2.5"
            >
              <span className="font-mono text-xs text-bronze">0{idx + 1}</span>
              <h3 className="font-serif text-lg text-midnight">{item.title}</h3>
              <p className="text-sm text-muted-slate leading-relaxed">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
