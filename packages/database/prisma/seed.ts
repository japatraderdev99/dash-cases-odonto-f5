import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...')

  // Criar usuário
  const user = await prisma.user.upsert({
    where: { email: 'admin@f5estrategia.com' },
    update: {},
    create: {
      email: 'admin@f5estrategia.com',
      name: 'Admin F5 Estratégia',
    },
  })

  console.log('✅ Usuário criado:', user.name)

  // Criar case de exemplo
  const caseExample = await prisma.case.upsert({
    where: { id: 'case-001' },
    update: {},
    create: {
      id: 'case-001',
      title: 'Transformação Clínica Odontológica - 3 Meses',
      description: 'Case de sucesso de uma clínica odontológica que transformou seus resultados em 3 meses com estratégia F5',
      clinicName: 'Clínica Sorriso Perfeito',
      dentistName: 'Dr. João Silva',
      status: 'COMPLETED',
      userId: user.id,
    },
  })

  console.log('✅ Case criado:', caseExample.title)

  // Criar métricas do case
  const metrics = [
    {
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
      notes: 'Primeiro mês de implementação da estratégia. Foco na estruturação e qualificação de leads.',
    },
    {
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
      notes: 'Melhoria na qualificação de leads resultou em maior conversão e faturamento, mesmo com menos comparecimentos.',
    },
    {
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
      notes: 'Foco na qualidade dos leads e aumento do ticket médio. Excelente taxa de comparecimento.',
    },
  ]

  for (const metric of metrics) {
    await prisma.caseMetrics.upsert({
      where: { 
        caseId_period: {
          caseId: caseExample.id,
          period: metric.period
        }
      },
      update: {},
      create: {
        ...metric,
        caseId: caseExample.id,
      },
    })
  }

  console.log('✅ Métricas criadas:', metrics.length)

  // Criar referências de copy
  const copyReferences = [
    {
      title: 'Post de Transformação - R$254 mil',
      type: 'STATIC_POST',
      content: `DA IMPREVISIBILIDADE PARA R$254 MIL EM 90 DIAS

A transformação de uma clínica odontológica que começou a escalar com estratégia.

ARRASTE E VEJA A JORNADA COMPLETA >`,
      description: 'Post principal destacando a transformação e resultado financeiro',
      targetAudience: 'Executivos dentistas donos de clínicas',
      tone: 'Transformacional, com foco em resultados',
      keyElements: JSON.stringify({
        storytelling: 'Narrativa de transformação (antes/depois)',
        metrics: 'R$254 mil em 90 dias',
        urgency: 'Call to action para ver jornada completa',
        credibility: 'Foco em estratégia e escalabilidade'
      }),
    },
    {
      title: 'Carrossel - Relatório de Performance',
      type: 'CAROUSEL',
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
      keyElements: JSON.stringify({
        metrics: 'Dados detalhados de performance',
        storytelling: 'Evolução mês a mês',
        credibility: 'Números específicos e precisos',
        insights: 'Análise dos resultados'
      }),
    },
    {
      title: 'Resultado Final - 3 Meses',
      type: 'STATIC_POST',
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
      keyElements: JSON.stringify({
        metrics: 'ROI 1.167%, R$254k faturados',
        storytelling: 'Transformação completa',
        urgency: 'Vai ficar de fora?',
        exclusivity: 'Apenas um ecossistema especialista'
      }),
    },
  ]

  for (const ref of copyReferences) {
    await prisma.copyReference.upsert({
      where: { 
        id: `ref-${copyReferences.indexOf(ref) + 1}` 
      },
      update: {},
      create: {
        id: `ref-${copyReferences.indexOf(ref) + 1}`,
        ...ref,
        caseId: caseExample.id,
      },
    })
  }

  console.log('✅ Referências de copy criadas:', copyReferences.length)

  // Criar copys geradas
  const generatedCopies = [
    {
      id: 'gen-001',
      type: 'STATIC_POST',
      title: 'Post Gerado - Transformação Clínica',
      content: `DA IMPREVISIBILIDADE PARA R$180 MIL EM 60 DIAS

A revolução de uma clínica odontológica que descobriu o poder da estratégia digital.

ARRASTE E VEJA A TRANSFORMAÇÃO COMPLETA >`,
      prompt: 'Gere um post estático baseado nas referências fornecidas, adaptando para um novo case com R$180k em 60 dias',
      referenceIds: JSON.stringify(['ref-001', 'ref-003']),
      aiModel: 'GPT-4',
      confidence: 0.92,
      status: 'APPROVED',
      feedback: 'Excelente adaptação, mantém o tom e estrutura das referências',
      approved: true,
    },
  ]

  for (const copy of generatedCopies) {
    await prisma.generatedCopy.upsert({
      where: { id: copy.id },
      update: {},
      create: {
        ...copy,
        caseId: caseExample.id,
      },
    })
  }

  console.log('✅ Copys geradas criadas:', generatedCopies.length)

  console.log('🎉 Seed concluído com sucesso!')
}

main()
  .catch((e) => {
    console.error('❌ Erro no seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })