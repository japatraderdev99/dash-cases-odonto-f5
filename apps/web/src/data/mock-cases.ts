// Dados simulados para o sistema de cases da F5 Estratégia de Odontologia

export const mockCase = {
  id: 'case-001',
  title: 'Transformação Clínica Odontológica - 3 Meses',
  description: 'Case de sucesso de uma clínica odontológica que transformou seus resultados em 3 meses com estratégia F5',
  clinicName: 'Clínica Sorriso Perfeito',
  dentistName: 'Dr. João Silva',
  status: 'COMPLETED' as const,
  createdAt: new Date('2024-01-15'),
  updatedAt: new Date('2024-04-15'),
  _count: {
    metrics: 3,
    copyReferences: 5,
    generatedCopies: 8
  }
}

export const mockCaseMetrics = [
  {
    id: 'metric-001',
    period: 'Mês 1 - Abril',
    month: 4,
    year: 2024,
    leadsGenerated: 82,
    costPerLead: 85.70,
    appointments: 18,
    attendances: 12,
    closures: 4,
    totalRevenue: 78700.00,
    averageTicket: 19675.00,
    investment: 7027.00,
    netProfit: 71673.00,
    roi: 1021.00,
    attendanceRate: 67.00,
    conversionRate: 33.33,
    growthRate: 0.00,
    notes: 'Primeiro mês de implementação da estratégia. Foco na estruturação e qualificação de leads.'
  },
  {
    id: 'metric-002',
    period: 'Mês 2 - Maio',
    month: 5,
    year: 2024,
    leadsGenerated: 72,
    costPerLead: 84.71,
    appointments: 18,
    attendances: 8,
    closures: 5,
    totalRevenue: 94465.00,
    averageTicket: 18893.00,
    investment: 6099.00,
    netProfit: 88366.00,
    roi: 1449.00,
    attendanceRate: 44.44,
    conversionRate: 62.50,
    growthRate: 20.00,
    notes: 'Melhoria na qualificação de leads resultou em maior conversão e faturamento, mesmo com menos comparecimentos.'
  },
  {
    id: 'metric-003',
    period: 'Mês 3 - Junho',
    month: 6,
    year: 2024,
    leadsGenerated: 54,
    costPerLead: 128.27,
    appointments: 10,
    attendances: 8,
    closures: 3,
    totalRevenue: 80840.00,
    averageTicket: 26947.00,
    investment: 6927.00,
    netProfit: 73913.00,
    roi: 1067.00,
    attendanceRate: 80.00,
    conversionRate: 37.50,
    growthRate: -14.40,
    notes: 'Foco na qualidade dos leads e aumento do ticket médio. Excelente taxa de comparecimento.'
  }
]

export const mockCopyReferences = [
  {
    id: 'ref-001',
    title: 'Post de Transformação - R$254 mil',
    type: 'STATIC_POST' as const,
    content: `DA IMPREVISIBILIDADE PARA R$254 MIL EM 90 DIAS

A transformação de uma clínica odontológica que começou a escalar com estratégia.

ARRASTE E VEJA A JORNADA COMPLETA >`,
    description: 'Post principal destacando a transformação e resultado financeiro',
    targetAudience: 'Executivos dentistas donos de clínicas',
    tone: 'Transformacional, com foco em resultados',
    keyElements: {
      storytelling: 'Narrativa de transformação (antes/depois)',
      metrics: 'R$254 mil em 90 dias',
      urgency: 'Call to action para ver jornada completa',
      credibility: 'Foco em estratégia e escalabilidade'
    }
  },
  {
    id: 'ref-002',
    title: 'Carrossel - Relatório de Performance',
    type: 'CAROUSEL' as const,
    content: `MÊS 2 e 3 – MAIO/JUNHO | ACELERAÇÃO

Relatório de Desempenho – Maio
✅ Leads Gerados: 72
💲 Custo Médio por Lead: R$84,71
🗓️ Agendamentos: 18
👤 Comparecimentos: 8
❌ Fechamentos: 5
💰 Faturamento Total: R$94.465,00

Resumo Geral: Em maio, tivemos uma leve queda na geração de leads, mas a qualificação melhorou, resultando em mais fechamentos e maior faturamento.

Destaque: crescimento de quase 20% no faturamento em relação a abril.`,
    description: 'Carrossel com relatório detalhado de performance mensal',
    targetAudience: 'Executivos dentistas donos de clínicas',
    tone: 'Profissional, com dados concretos',
    keyElements: {
      metrics: 'Dados detalhados de performance',
      storytelling: 'Evolução mês a mês',
      credibility: 'Números específicos e precisos',
      insights: 'Análise dos resultados'
    }
  },
  {
    id: 'ref-003',
    title: 'Resultado Final - 3 Meses',
    type: 'STATIC_POST' as const,
    content: `RESULTADO APÓS 3 MESES

✅ R$254.000 faturados
✅ ROI de 1.167% (12x)
✅ Ticket médio: +37%
✅ Taxa comparecimento: 80%

INVESTIMENTO: R$20.053
LUCRO LÍQUIDO: R$233.952

ESSA É UMA TRANSFORMAÇÃO QUE APENAS UM ECOSSISTEMA ESPECIALISTA EM CLÍNICAS ODONTOLÓGICAS PODE ENTREGAR.

VAI FICAR DE FORA?`,
    description: 'Post de resultado final com métricas impressionantes',
    targetAudience: 'Executivos dentistas donos de clínicas',
    tone: 'Impactante, com foco em exclusividade',
    keyElements: {
      metrics: 'ROI 1.167%, R$254k faturados',
      storytelling: 'Transformação completa',
      urgency: 'Vai ficar de fora?',
      exclusivity: 'Apenas um ecossistema especialista'
    }
  },
  {
    id: 'ref-004',
    title: 'Problema Inicial - Antes da Estratégia',
    type: 'STATIC_POST' as const,
    content: `ESSA ERA A REALIDADE DE UMA CLÍNICA ODONTOLÓGICA QUE NOS PROCUROU HÁ 5 MESES:

❌ Marketing sem retorno claro
❌ Leads desqualificados
❌ Faturamento imprevisível
❌ CAC alto e ROI baixo
❌ Sem controle de dados

ARRASTE E VEJA O QUE FOI FEITO >`,
    description: 'Post mostrando a situação inicial/problema',
    targetAudience: 'Executivos dentistas donos de clínicas',
    tone: 'Identificatório, mostrando dor',
    keyElements: {
      storytelling: 'Situação inicial problemática',
      relatability: 'Problemas comuns do setor',
      curiosity: 'Call to action para ver solução',
      painPoints: 'Marketing ineficiente, leads ruins'
    }
  },
  {
    id: 'ref-005',
    title: 'Roteiro de Vídeo - Case de Sucesso',
    type: 'VIDEO_SCRIPT' as const,
    content: `ROTEIRO DE VÍDEO - CASE DE SUCESSO F5

[0-5s] HOOK: "Há 3 meses, essa clínica faturava R$78k. Hoje, R$254k em 90 dias."

[5-15s] PROBLEMA: "Marketing sem retorno, leads desqualificados, faturamento imprevisível."

[15-30s] PROCESSO: "Definição de cliente ideal, reestruturação de campanhas, integração de CRM."

[30-45s] RESULTADOS: "ROI de 1.167%, ticket médio +37%, taxa de comparecimento 80%."

[45-60s] CTA: "Essa transformação só é possível com um ecossistema especialista em clínicas odontológicas. Vai ficar de fora?"`,
    description: 'Roteiro estruturado para vídeo de case de sucesso',
    targetAudience: 'Executivos dentistas donos de clínicas',
    tone: 'Dinâmico, storytelling visual',
    keyElements: {
      storytelling: 'Estrutura narrativa clara',
      timing: 'Timing específico para cada seção',
      metrics: 'Números impactantes',
      cta: 'Call to action final forte'
    }
  }
]

export const mockGeneratedCopies = [
  {
    id: 'gen-001',
    type: 'STATIC_POST' as const,
    title: 'Post Gerado - Transformação Clínica',
    content: `DA IMPREVISIBILIDADE PARA R$180 MIL EM 60 DIAS

A revolução de uma clínica odontológica que descobriu o poder da estratégia digital.

ARRASTE E VEJA A TRANSFORMAÇÃO COMPLETA >`,
    prompt: 'Gere um post estático baseado nas referências fornecidas, adaptando para um novo case com R$180k em 60 dias',
    referenceIds: ['ref-001', 'ref-003'],
    aiModel: 'GPT-4',
    confidence: 0.92,
    status: 'APPROVED' as const,
    feedback: 'Excelente adaptação, mantém o tom e estrutura das referências',
    approved: true
  },
  {
    id: 'gen-002',
    type: 'CAROUSEL' as const,
    title: 'Carrossel Gerado - Performance Mensal',
    content: `MÊS 1 e 2 – JULHO/AGOSTO | ESTRUTURAÇÃO

Relatório de Desempenho – Julho
✅ Leads Gerados: 65
💲 Custo Médio por Lead: R$92,30
🗓️ Agendamentos: 15
👤 Comparecimentos: 12
❌ Fechamentos: 6
💰 Faturamento Total: R$89.200,00

Resumo Geral: Primeiro mês de implementação mostra sinais positivos de qualificação e conversão.

Destaque: taxa de comparecimento de 80% indica boa qualificação inicial.`,
    prompt: 'Gere um carrossel de relatório mensal baseado no template de referência, com dados de julho',
    referenceIds: ['ref-002'],
    aiModel: 'GPT-4',
    confidence: 0.88,
    status: 'REVIEW' as const,
    feedback: null,
    approved: false
  }
]

// Dados para visualização no dashboard
export const mockDashboardData = {
  totalCases: 12,
  totalRevenue: 2540000,
  averageROI: 1156.7,
  totalLeads: 1248,
  topPerformingCase: mockCase,
  recentCases: [mockCase],
  monthlyGrowth: [
    { month: 'Jan', revenue: 120000, leads: 180 },
    { month: 'Fev', revenue: 145000, leads: 195 },
    { month: 'Mar', revenue: 178000, leads: 220 },
    { month: 'Abr', revenue: 210000, leads: 245 },
    { month: 'Mai', revenue: 254000, leads: 280 }
  ]
}
