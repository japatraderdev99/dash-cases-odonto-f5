// Dados simulados da Vacina SA para demonstração
export const mockProject = {
  id: 'vacina-sa-project',
  name: 'Análise de Viabilidade - Vacina SA',
  description: 'Projeto de análise financeira e viabilidade econômica da Vacina SA - Empresa do setor de saúde especializada em vacinas',
  companyName: 'Vacina SA',
  _count: {
    dreData: 5,
    cashFlowData: 5,
    calculations: 1
  }
}

export const mockDreData = [
  {
    year: 2024,
    grossRevenue: 5000000,
    taxesOnSales: 450000,
    netRevenue: 4550000,
    costOfGoodsSold: 2000000,
    grossProfit: 2550000,
    administrativeExpenses: 800000,
    depreciation: 150000,
    operatingExpenses: 950000,
    fixedCosts: 600000,
    operatingProfit: 1000000,
    financialRevenue: 50000,
    profitBeforeTax: 1050000,
    incomeTax: 357000,
    netProfit: 693000,
    accumulatedResult: 693000,
    ebitda: 1150000
  },
  {
    year: 2025,
    grossRevenue: 6500000,
    taxesOnSales: 585000,
    netRevenue: 5915000,
    costOfGoodsSold: 2400000,
    grossProfit: 3515000,
    administrativeExpenses: 950000,
    depreciation: 180000,
    operatingExpenses: 1130000,
    fixedCosts: 650000,
    operatingProfit: 1735000,
    financialRevenue: 80000,
    profitBeforeTax: 1815000,
    incomeTax: 617100,
    netProfit: 1197900,
    accumulatedResult: 1890900,
    ebitda: 1915000
  },
  {
    year: 2026,
    grossRevenue: 8500000,
    taxesOnSales: 765000,
    netRevenue: 7735000,
    costOfGoodsSold: 3000000,
    grossProfit: 4735000,
    administrativeExpenses: 1100000,
    depreciation: 200000,
    operatingExpenses: 1300000,
    fixedCosts: 700000,
    operatingProfit: 2735000,
    financialRevenue: 120000,
    profitBeforeTax: 2855000,
    incomeTax: 970700,
    netProfit: 1884300,
    accumulatedResult: 3775200,
    ebitda: 2935000
  },
  {
    year: 2027,
    grossRevenue: 11000000,
    taxesOnSales: 990000,
    netRevenue: 10010000,
    costOfGoodsSold: 3800000,
    grossProfit: 6210000,
    administrativeExpenses: 1300000,
    depreciation: 220000,
    operatingExpenses: 1520000,
    fixedCosts: 750000,
    operatingProfit: 3940000,
    financialRevenue: 180000,
    profitBeforeTax: 4120000,
    incomeTax: 1400800,
    netProfit: 2719200,
    accumulatedResult: 6494400,
    ebitda: 4160000
  },
  {
    year: 2028,
    grossRevenue: 14000000,
    taxesOnSales: 1260000,
    netRevenue: 12740000,
    costOfGoodsSold: 4700000,
    grossProfit: 8040000,
    administrativeExpenses: 1500000,
    depreciation: 250000,
    operatingExpenses: 1750000,
    fixedCosts: 800000,
    operatingProfit: 5490000,
    financialRevenue: 250000,
    profitBeforeTax: 5740000,
    incomeTax: 1951600,
    netProfit: 3788400,
    accumulatedResult: 10282800,
    ebitda: 5740000
  }
]

export const mockCashFlowData = [
  {
    year: 2024,
    initialAvailability: 1000000,
    operationalInflows: 4550000,
    operationalOutflows: 3550000,
    financialResult: 50000,
    incomeTax: 357000,
    netCashFlow: 693000,
    investments: 500000,
    periodCashResult: 193000,
    accumulatedCashFlow: 1193000
  },
  {
    year: 2025,
    initialAvailability: 1193000,
    operationalInflows: 5915000,
    operationalOutflows: 4100000,
    financialResult: 80000,
    incomeTax: 617100,
    netCashFlow: 1277900,
    investments: 600000,
    periodCashResult: 677900,
    accumulatedCashFlow: 1870900
  },
  {
    year: 2026,
    initialAvailability: 1870900,
    operationalInflows: 7735000,
    operationalOutflows: 5000000,
    financialResult: 120000,
    incomeTax: 970700,
    netCashFlow: 1884300,
    investments: 800000,
    periodCashResult: 1084300,
    accumulatedCashFlow: 2955200
  },
  {
    year: 2027,
    initialAvailability: 2955200,
    operationalInflows: 10010000,
    operationalOutflows: 6470000,
    financialResult: 180000,
    incomeTax: 1400800,
    netCashFlow: 2719200,
    investments: 1000000,
    periodCashResult: 1719200,
    accumulatedCashFlow: 4674400
  },
  {
    year: 2028,
    initialAvailability: 4674400,
    operationalInflows: 12740000,
    operationalOutflows: 8201600,
    financialResult: 250000,
    incomeTax: 1951600,
    netCashFlow: 3788400,
    investments: 1200000,
    periodCashResult: 2588400,
    accumulatedCashFlow: 7262800
  }
]

export const mockViabilityCalculation = {
  discountRate: 0.12,
  growthRate: 0.05,
  initialInvestment: 1000000,
  npv: 8500000,
  irr: 0.38,
  paybackPeriod: 2.5,
  profitability: 0.27,
  contributionMargin: 0.51,
  breakEvenPoint: 3200000,
  residualValue: 15000000,
  firmValue: 23500000,
  calculationData: {
    assumptions: {
      discountRate: '12%',
      growthRate: '5%',
      initialInvestment: 1000000,
      projectionYears: 5
    },
    cashFlows: [693000, 1197900, 1884300, 2719200, 3788400],
    recommendation: 'Projeto viável com retorno atrativo'
  }
}

export const mockViabilityRecommendations = [
  {
    type: 'positive',
    metric: 'NPV Positivo',
    message: 'O Valor Presente Líquido de R$ 8,5 milhões indica que o projeto gera valor significativo para os investidores.'
  },
  {
    type: 'positive',
    metric: 'TIR Atrativa',
    message: 'Taxa Interna de Retorno de 38% supera amplamente o custo de capital de 12%, demonstrando excelente rentabilidade.'
  },
  {
    type: 'positive',
    metric: 'Payback Aceitável',
    message: 'Período de retorno de 2,5 anos está dentro do esperado para o setor de saúde/vacinas.'
  },
  {
    type: 'warning',
    metric: 'Crescimento Sustentável',
    message: 'O crescimento médio de 30% ao ano deve ser monitorado para garantir sustentabilidade operacional.'
  }
]
