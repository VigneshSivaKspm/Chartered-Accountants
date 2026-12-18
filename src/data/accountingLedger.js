export const ACCOUNTING_LEDGER_DATA = {
  notice: 'Fictional accounting journal example for visual demonstration.',
  entries: [
    { id: 'j-1', particulars: 'Cash received from sales', debit: '₹50,000', credit: '—', debitValue: 50000, creditValue: 0 },
    { id: 'j-2', particulars: 'Sales revenue', debit: '—', credit: '₹50,000', debitValue: 0, creditValue: 50000 },
    { id: 'j-3', particulars: 'Office expenses', debit: '₹8,000', credit: '—', debitValue: 8000, creditValue: 0 },
    { id: 'j-4', particulars: 'Cash paid for office expenses', debit: '—', credit: '₹8,000', debitValue: 0, creditValue: 8000 },
    { id: 'j-5', particulars: 'Equipment purchased', debit: '₹25,000', credit: '—', debitValue: 25000, creditValue: 0 },
    { id: 'j-6', particulars: 'Cash paid for equipment', debit: '—', credit: '₹25,000', debitValue: 0, creditValue: 25000 },
  ],
  totals: {
    particulars: 'Total',
    debit: '₹83,000',
    credit: '₹83,000',
    debitValue: 83000,
    creditValue: 83000,
  },
  workflow: [
    {
      step: '01',
      title: 'Organise',
      description: 'Bring together transaction information and supporting documents.',
    },
    {
      step: '02',
      title: 'Classify',
      description: 'Present appropriate financial record categories.',
    },
    {
      step: '03',
      title: 'Record',
      description: 'Show how transactions may be organised within a structured accounting system.',
    },
    {
      step: '04',
      title: 'Reconcile',
      description: 'Illustrate the comparison of relevant accounting records.',
    },
    {
      step: '05',
      title: 'Report',
      description: 'Present financial information in understandable statements and summaries.',
    },
  ],
  serviceAreas: [
    'Sales accounting',
    'Purchase accounting',
    'Expense documentation',
    'Bank reconciliation',
    'Receivables and payables',
    'Asset records',
    'Financial statement preparation',
    'Management reporting',
  ],
};
