// Cenários de análise financeira: Otimista, Realista e Pessimista

export const scenarios = {
  optimistic: {
    name: 'Cenário Otimista',
    description: 'Crescimento acelerado com expansão de mercado',
    color: 'text-green-500',
    dreData: [
      { year: 2024, grossRevenue: 6000000, netRevenue: 5460000, netProfit: 1200000, ebitda: 1500000 },
      { year: 2025, grossRevenue: 8500000, netRevenue: 7735000, netProfit: 1850000, ebitda: 2400000 },
      { year: 2026, grossRevenue: 12000000, netRevenue: 10920000, netProfit: 3200000, ebitda: 3900000 },
      { year: 2027, grossRevenue: 16000000, netRevenue: 14560000, netProfit: 4800000, ebitda: 5600000 },
      { year: 2028, grossRevenue: 21000000, netRevenue: 19110000, netProfit: 6800000, ebitda: 7800000 },
    ],
    metrics: {
      npv: 15800000,
      irr: 0.52,
      paybackPeriod: 1.8,
      recommendation: 'Investimento altamente recomendado com potencial de retorno excepcional'
    }
  },
  realistic: {
    name: 'Cenário Realista',
    description: 'Crescimento sustentável e controlado',
    color: 'text-blue-500',
    dreData: [
      { year: 2024, grossRevenue: 5000000, netRevenue: 4550000, netProfit: 693000, ebitda: 1150000 },
      { year: 2025, grossRevenue: 6500000, netRevenue: 5915000, netProfit: 1197900, ebitda: 1915000 },
      { year: 2026, grossRevenue: 8500000, netRevenue: 7735000, netProfit: 1884300, ebitda: 2935000 },
      { year: 2027, grossRevenue: 11000000, netRevenue: 10010000, netProfit: 2719200, ebitda: 4160000 },
      { year: 2028, grossRevenue: 14000000, netRevenue: 12740000, netProfit: 3788400, ebitda: 5740000 },
    ],
    metrics: {
      npv: 8500000,
      irr: 0.38,
      paybackPeriod: 2.5,
      recommendation: 'Projeto viável com retorno atrativo dentro das expectativas'
    }
  },
  pessimistic: {
    name: 'Cenário Pessimista',
    description: 'Crescimento conservador com desafios de mercado',
    color: 'text-orange-500',
    dreData: [
      { year: 2024, grossRevenue: 4200000, netRevenue: 3822000, netProfit: 420000, ebitda: 850000 },
      { year: 2025, grossRevenue: 5000000, netRevenue: 4550000, netProfit: 650000, ebitda: 1200000 },
      { year: 2026, grossRevenue: 6000000, netRevenue: 5460000, netProfit: 980000, ebitda: 1650000 },
      { year: 2027, grossRevenue: 7200000, netRevenue: 6552000, netProfit: 1350000, ebitda: 2100000 },
      { year: 2028, grossRevenue: 8500000, netRevenue: 7735000, netProfit: 1800000, ebitda: 2650000 },
    ],
    metrics: {
      npv: 3200000,
      irr: 0.22,
      paybackPeriod: 3.8,
      recommendation: 'Projeto viável mas com retorno moderado. Requer monitoramento constante'
    }
  }
}

export type ScenarioType = keyof typeof scenarios
