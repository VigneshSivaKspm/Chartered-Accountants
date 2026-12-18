export const HERO_FINANCIAL_PREVIEW = {
  notice: 'Fictional financial statement example.',
  period: 'Illustrative Annual Summary',
  metrics: [
    { label: 'Revenue', amount: '₹12,00,000', numeric: 1200000, ratio: 100, tone: 'primary' },
    { label: 'Illustrative operating expenses', amount: '₹8,40,000', numeric: 840000, ratio: 70, tone: 'muted' },
    { label: 'Illustrative operating profit', amount: '₹3,60,000', numeric: 360000, ratio: 30, tone: 'positive' },
  ],
  operatingMargin: '30%',
};

export const FINANCIAL_STATEMENTS_DATA = {
  notice:
    'Fictional financial statements — for website demonstration only. These are simplified examples, not actual client financial records or formally prepared financial statements.',
  profitAndLoss: {
    title: 'Profit and Loss Statement',
    subtitle: 'Illustrative Operating Period Summary',
    rows: [
      { label: 'Revenue', amount: '₹24,00,000', numeric: 2400000, type: 'normal' },
      { label: 'Cost of Goods Sold', amount: '₹12,00,000', numeric: 1200000, type: 'deduction' },
      { label: 'Gross Profit', amount: '₹12,00,000', numeric: 1200000, type: 'subtotal' },
      { label: 'Operating Expenses', amount: '₹7,20,000', numeric: 720000, type: 'deduction' },
      { label: 'Operating Profit', amount: '₹4,80,000', numeric: 480000, type: 'total' },
    ],
    highlightLabel: 'Illustrative Operating Margin',
    highlightValue: '20%',
    explanation:
      'In this simplified illustration, Revenue of ₹24,00,000 less Cost of Goods Sold of ₹12,00,000 yields ₹12,00,000 Gross Profit (50%). Deducting ₹7,20,000 in Operating Expenses leaves ₹4,80,000 Operating Profit (20% margin). This operating profit figure excludes any additional interest, tax or other items not listed in the example.',
  },
  balanceSheet: {
    title: 'Balance Sheet',
    subtitle: 'Illustrative Position at Reporting Date',
    assets: [
      { label: 'Cash and Bank', amount: '₹3,00,000', numeric: 300000 },
      { label: 'Receivables', amount: '₹2,00,000', numeric: 200000 },
      { label: 'Inventory', amount: '₹3,50,000', numeric: 350000 },
      { label: 'Equipment and Other Assets', amount: '₹6,50,000', numeric: 650000 },
    ],
    totalAssets: { label: 'Total Assets', amount: '₹15,00,000', numeric: 1500000 },
    liabilitiesAndEquity: [
      { label: 'Trade Payables', amount: '₹2,50,000', numeric: 250000 },
      { label: 'Outstanding Borrowings', amount: '₹4,00,000', numeric: 400000 },
      { label: "Owner's Equity", amount: '₹8,50,000', numeric: 850000 },
    ],
    totalLiabilitiesAndEquity: {
      label: 'Total Liabilities and Equity',
      amount: '₹15,00,000',
      numeric: 1500000,
    },
    explanation:
      'A balanced position statement demonstrates how resources controlled by the business (₹15,00,000 in Total Assets) correspond exactly to external obligations (₹6,50,000) and Owner’s Equity (₹8,50,000).',
  },
  cashFlow: {
    title: 'Cash Flow Statement',
    subtitle: 'Illustrative Movement of Cash Balances',
    rows: [
      { label: 'Opening Cash', amount: '₹2,00,000', numeric: 200000, type: 'normal' },
      { label: 'Net Operating Cash Flow', amount: '₹2,50,000', numeric: 250000, type: 'positive' },
      { label: 'Net Investing Cash Flow', amount: '-₹1,00,000', numeric: -100000, type: 'negative' },
      { label: 'Net Financing Cash Flow', amount: '-₹50,000', numeric: -50000, type: 'negative' },
      { label: 'Closing Cash', amount: '₹3,00,000', numeric: 300000, type: 'total' },
    ],
    explanation:
      'Starting with ₹2,00,000 Opening Cash, net operating inflows (+₹2,50,000) offset investing (-₹1,00,000) and financing (-₹50,000) outflows, resulting in ₹3,00,000 Closing Cash—reconciling directly to Cash and Bank on the Balance Sheet.',
  },
  overview: {
    title: 'Financial Overview',
    subtitle: 'Cross-Statement Relationship Summary',
    cards: [
      { label: 'Gross Margin (Illustrative)', value: '50%', note: '₹12,00,000 Gross Profit on ₹24,00,000 Revenue' },
      { label: 'Operating Margin (Illustrative)', value: '20%', note: '₹4,80,000 Operating Profit before interest & tax' },
      { label: 'Balance Sheet Equilibrium', value: '₹15,00,000', note: 'Assets equal Trade Payables, Borrowings & Equity' },
      { label: 'Net Cash Change', value: '+₹1,00,000', note: 'Opening ₹2,00,000 to Closing ₹3,00,000' },
    ],
    explanation:
      'Reading the Profit and Loss Statement, Balance Sheet and Cash Flow Statement together helps business owners distinguish operating profitability from liquidity and capital structure.',
  },
};
