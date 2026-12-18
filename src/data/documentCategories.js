export const DOCUMENT_CATEGORIES_DATA = {
  privacyWarning:
    'Do not upload or share PAN, Aadhaar, bank statements, tax returns, passwords or confidential business documents through this demonstration website.',
  categories: [
    {
      id: 'individual-financial',
      title: 'Individual Financial Information',
      folderCode: 'DOC-01',
      items: [
        'Income-related records',
        'Expense-related documentation where applicable',
        'Relevant financial statements',
        'Previous tax-related information',
      ],
      samplePreview: {
        header: 'Illustrative Individual Record Folder',
        lines: [
          'Category: Annual Income Summary (Sample)',
          'Supporting Ref: Employer / Practice Income Records',
          'Status: Organised for Demonstration Review',
        ],
      },
    },
    {
      id: 'business-accounting',
      title: 'Business Accounting Documents',
      folderCode: 'DOC-02',
      items: [
        'Sales records',
        'Purchase records',
        'Expense documentation',
        'Bank transaction records',
        'Asset information',
      ],
      samplePreview: {
        header: 'Illustrative Business Voucher Index',
        lines: [
          'Category: Monthly Transaction Ledger (Sample)',
          'Supporting Ref: Sales, Purchase & Expense Vouchers',
          'Status: Classified by Account Head',
        ],
      },
    },
    {
      id: 'gst-documents',
      title: 'GST-Related Documents',
      folderCode: 'DOC-03',
      items: [
        'Relevant invoice information',
        'Sales and purchase records',
        'Reconciliation records',
        'Registration-related information where applicable',
      ],
      samplePreview: {
        header: 'Illustrative Indirect Tax Folder',
        lines: [
          'Category: Invoice & Register Summary (Sample)',
          'Supporting Ref: Outward & Inward Supply Records',
          'Status: Structured for Reconciliation',
        ],
      },
    },
    {
      id: 'corporate-documentation',
      title: 'Corporate Documentation',
      folderCode: 'DOC-04',
      items: [
        'Business constitution information',
        'Financial records',
        'Relevant company documentation',
        'Previous reporting information',
      ],
      samplePreview: {
        header: 'Illustrative Corporate File',
        lines: [
          'Category: Entity Governance & Annual Records (Sample)',
          'Supporting Ref: Charter Documents & Prior Statements',
          'Status: Indexed for Engagement Review',
        ],
      },
    },
    {
      id: 'payroll-information',
      title: 'Payroll Information',
      folderCode: 'DOC-05',
      items: [
        'Employee compensation records',
        'Payroll summaries',
        'Relevant deduction information',
        'Expense reimbursement records',
      ],
      samplePreview: {
        header: 'Illustrative Payroll Summary File',
        lines: [
          'Category: Monthly Compensation Register (Sample)',
          'Supporting Ref: Fictional Payroll Totals & Reimbursements',
          'Status: Ready for Accounting Entry',
        ],
      },
    },
  ],
};
