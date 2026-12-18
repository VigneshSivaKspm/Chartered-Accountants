export const GST_EXAMPLES_DATA = {
  notice: 'Static fictional reconciliation example — no GST account is connected.',
  reviewClarification:
    'The five records requiring review do not automatically indicate non-compliance.',
  serviceCategories: [
    {
      id: 'registration',
      title: 'Registration Assistance Concepts',
      description:
        'Present general professional support for understanding applicable registration documentation.',
    },
    {
      id: 'return-support',
      title: 'Return Preparation Support',
      description:
        'Showcase the organisation of transaction information relevant to return preparation.',
    },
    {
      id: 'invoice-org',
      title: 'Invoice Record Organisation',
      description:
        'Explain the value of maintaining complete and accurate transaction documentation.',
    },
    {
      id: 'itc-review',
      title: 'Input Tax Credit Review Concepts',
      description:
        'Present the concept of reviewing records relevant to eligible credits.',
    },
    {
      id: 'reconciliation',
      title: 'GST Reconciliation',
      description:
        'Showcase the importance of comparing relevant financial and transaction records.',
    },
    {
      id: 'communication',
      title: 'Compliance Communication',
      description:
        'Present professional communication and documentation coordination concepts.',
    },
  ],
  reconciliationSummary: [
    { category: 'Recorded Sales Invoices', value: 120, tone: 'neutral' },
    { category: 'Matched Sales Invoices', value: 115, tone: 'positive' },
    { category: 'Records Requiring Review', value: 5, tone: 'attention' },
  ],
  fictionalInvoicePreview: {
    documentNumber: 'INV-DEMO-2026-041',
    periodLabel: 'Illustrative Period Summary',
    issuer: 'Fictional Trading Enterprise',
    recipient: 'Fictional Commercial Buyer',
    taxableValue: '₹1,00,000',
    illustrativeNote: 'Non-sensitive illustrative invoice layout — not an official tax invoice.',
  },
  fictionalRegisters: {
    salesRegisterSample: [
      { ref: 'SLS-101', party: 'Sample Distributor A', amount: '₹1,20,000', status: 'Matched' },
      { ref: 'SLS-102', party: 'Sample Retailer B', amount: '₹45,000', status: 'Matched' },
      { ref: 'SLS-103', party: 'Sample Commercial C', amount: '₹32,500', status: 'Needs Review' },
    ],
    purchaseRegisterSample: [
      { ref: 'PUR-204', supplier: 'Sample Supplier X', amount: '₹78,000', status: 'Matched' },
      { ref: 'PUR-205', supplier: 'Sample Vendor Y', amount: '₹24,000', status: 'Needs Review' },
    ],
  },
};
