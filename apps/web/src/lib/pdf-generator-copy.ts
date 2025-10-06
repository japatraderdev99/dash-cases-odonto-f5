import { jsPDF } from 'jspdf'
import autoTable from 'jspdf-autotable'

interface CaseMetrics {
  period: string
  leadsGenerated: number
  costPerLead: number
  appointments: number
  attendances: number
  closures: number
  totalRevenue: number
  averageTicket: number
  investment: number
  netProfit: number
  roi: number
  attendanceRate: number
  conversionRate: number
  growthRate: number
  notes: string
}

interface CopyReference {
  title: string
  type: 'STATIC_POST' | 'CAROUSEL' | 'VIDEO_SCRIPT' | 'STORY' | 'REEL'
  content: string
  description: string
  targetAudience: string
  tone: string
}

interface GeneratedCopy {
  type: 'STATIC_POST' | 'CAROUSEL' | 'VIDEO_SCRIPT' | 'STORY' | 'REEL'
  title: string
  content: string
  confidence?: number
}

interface CopyReportData {
  caseTitle: string
  clinicName: string
  dentistName?: string
  metrics: CaseMetrics[]
  copyReferences: CopyReference[]
  generatedCopies: GeneratedCopy[]
  totalRevenue: number
  totalInvestment: number
  averageROI: number
}

export function generateCopyPDFReport(data: CopyReportData) {
  const doc = new jsPDF()

  // ========== PÁGINA 1: CAPA E SUMÁRIO ==========
  // Cabeçalho F5 Estratégia
  doc.setFillColor(249, 115, 22) // Orange-500
  doc.rect(0, 0, 210, 50, 'F')

  doc.setTextColor(255, 255, 255)
  doc.setFontSize(32)
  doc.setFont('helvetica', 'bold')
  doc.text('F5 ESTRATÉGIA', 105, 22, { align: 'center' })

  doc.setFontSize(14)
  doc.setFont('helvetica', 'normal')
  doc.text('Relatório de Copys Geradas - Case de Sucesso', 105, 32, { align: 'center' })

  doc.setFontSize(10)
  doc.text(`${data.clinicName} | ${new Date().toLocaleDateString('pt-BR', { year: 'numeric', month: 'long', day: 'numeric' })}`, 105, 42, { align: 'center' })

  // Linha decorativa
  doc.setDrawColor(249, 115, 22)
  doc.setLineWidth(0.5)
  doc.line(20, 55, 190, 55)

  // Título do Case
  doc.setTextColor(0, 0, 0)
  doc.setFontSize(20)
  doc.setFont('helvetica', 'bold')
  doc.text(data.caseTitle, 20, 70)

  if (data.dentistName) {
    doc.setFontSize(14)
    doc.setFont('helvetica', 'normal')
    doc.text(`Dr(a). ${data.dentistName}`, 20, 80)
  }

  // Resumo Executivo
  doc.setFontSize(16)
  doc.setFont('helvetica', 'bold')
  doc.text('RESUMO EXECUTIVO', 20, 95)

  doc.setFontSize(11)
  doc.setFont('helvetica', 'normal')

  const executiveSummary = `Este relatório apresenta as copys geradas para o case de sucesso da ${data.clinicName}.
Baseado em ${data.metrics.length} períodos de métricas e ${data.copyReferences.length} referências de copy,
foram geradas ${data.generatedCopies.length} copys personalizadas para diferentes formatos de marketing.
O case demonstra um ROI médio de ${data.averageROI.toFixed(1)}% com faturamento total de R$ ${(data.totalRevenue / 1000).toFixed(0)}k.`

  const summaryLines = doc.splitTextToSize(executiveSummary, 170)
  doc.text(summaryLines, 20, 103)

  // KPIs Principais
  doc.setFillColor(254, 243, 199) // Orange-100
  doc.rect(15, 125, 180, 40, 'F')

  doc.setFontSize(14)
  doc.setFont('helvetica', 'bold')
  doc.text('PRINCIPAIS MÉTRICAS DO CASE', 20, 135)

  doc.setFontSize(12)
  doc.setFont('helvetica', 'normal')

  // Faturamento Total
  doc.setFont('helvetica', 'bold')
  doc.text('Faturamento Total:', 25, 145)
  doc.setFont('helvetica', 'normal')
  doc.text(`R$ ${(data.totalRevenue / 1000).toFixed(0)}k`, 95, 145)

  // ROI Médio
  doc.setFont('helvetica', 'bold')
  doc.text('ROI Médio:', 25, 155)
  doc.setFont('helvetica', 'normal')
  doc.text(`${data.averageROI.toFixed(1)}%`, 95, 155)

  // ========== PÁGINA 2: MÉTRICAS DETALHADAS ==========
  doc.addPage()

  doc.setFillColor(249, 115, 22)
  doc.rect(0, 0, 210, 30, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(18)
  doc.setFont('helvetica', 'bold')
  doc.text('MÉTRICAS DE PERFORMANCE', 105, 18, { align: 'center' })

  doc.setTextColor(0, 0, 0)

  // Tabela de métricas
  const metricsTableData = data.metrics.map(metric => [
    metric.period,
    metric.leadsGenerated.toString(),
    `R$ ${metric.costPerLead.toFixed(2)}`,
    metric.appointments.toString(),
    metric.attendances.toString(),
    metric.closures.toString(),
    `R$ ${(metric.totalRevenue / 1000).toFixed(0)}k`,
    `R$ ${(metric.averageTicket / 1000).toFixed(1)}k`,
    `${metric.roi.toFixed(0)}%`
  ])

  autoTable(doc, {
    startY: 40,
    head: [['Período', 'Leads', 'CPL', 'Agend.', 'Comp.', 'Fech.', 'Faturamento', 'Ticket Médio', 'ROI']],
    body: metricsTableData,
    theme: 'grid',
    headStyles: {
      fillColor: [249, 115, 22],
      fontSize: 10,
      fontStyle: 'bold'
    },
    styles: {
      fontSize: 9,
      cellPadding: 2
    },
    margin: { left: 15, right: 15 },
  })

  // ========== PÁGINA 3: REFERÊNCIAS DE COPY ==========
  doc.addPage()

  doc.setFillColor(249, 115, 22)
  doc.rect(0, 0, 210, 30, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(18)
  doc.setFont('helvetica', 'bold')
  doc.text('REFERÊNCIAS DE COPY', 105, 18, { align: 'center' })

  doc.setTextColor(0, 0, 0)

  let yPos = 40
  data.copyReferences.forEach((ref, index) => {
    if (yPos > 250) {
      doc.addPage()
      yPos = 20
    }

    // Título da referência
    doc.setFontSize(14)
    doc.setFont('helvetica', 'bold')
    doc.text(`${index + 1}. ${ref.title}`, 20, yPos)
    yPos += 8

    // Tipo e metadados
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    doc.text(`Tipo: ${ref.type} | Público: ${ref.targetAudience} | Tom: ${ref.tone}`, 20, yPos)
    yPos += 6

    // Conteúdo
    doc.setFontSize(9)
    const contentLines = doc.splitTextToSize(ref.content, 170)
    doc.text(contentLines, 20, yPos)
    yPos += (contentLines.length * 4) + 8

    // Descrição se disponível
    if (ref.description) {
      doc.setFontSize(8)
      doc.setFont('helvetica', 'italic')
      doc.text(`Contexto: ${ref.description}`, 20, yPos)
      yPos += 6
    }

    yPos += 5
  })

  // ========== PÁGINA 4: COPS GERADAS ==========
  doc.addPage()

  doc.setFillColor(249, 115, 22)
  doc.rect(0, 0, 210, 30, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(18)
  doc.setFont('helvetica', 'bold')
  doc.text('COPS GERADAS PELA IA', 105, 18, { align: 'center' })

  doc.setTextColor(0, 0, 0)

  yPos = 40
  data.generatedCopies.forEach((copy, index) => {
    if (yPos > 250) {
      doc.addPage()
      yPos = 20
    }

    // Título da copy gerada
    doc.setFontSize(14)
    doc.setFont('helvetica', 'bold')
    doc.text(`${index + 1}. ${copy.title}`, 20, yPos)
    yPos += 8

    // Tipo e confiança
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    const confidenceText = copy.confidence ? ` | Confiança: ${(copy.confidence * 100).toFixed(0)}%` : ''
    doc.text(`Tipo: ${copy.type}${confidenceText}`, 20, yPos)
    yPos += 6

    // Conteúdo gerado
    doc.setFontSize(9)
    const contentLines = doc.splitTextToSize(copy.content, 170)
    doc.text(contentLines, 20, yPos)
    yPos += (contentLines.length * 4) + 10
  })

  // ========== PÁGINA 5: TEMPLATES PARA ARTE ==========
  doc.addPage()

  doc.setFillColor(249, 115, 22)
  doc.rect(0, 0, 210, 30, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(18)
  doc.setFont('helvetica', 'bold')
  doc.text('TEMPLATES PARA CRIAÇÃO DE ARTE', 105, 18, { align: 'center' })

  doc.setTextColor(0, 0, 0)

  // Instruções para criação de arte
  doc.setFontSize(14)
  doc.setFont('helvetica', 'bold')
  doc.text('INSTRUÇÕES PARA DESIGN', 20, 40)

  doc.setFontSize(11)
  doc.setFont('helvetica', 'normal')

  const designInstructions = [
    '1. POST ESTÁTICO:',
    '   • Fundo escuro (gradiente marrom/laranja)',
    '   • Texto branco em destaque',
    '   • Números em laranja vibrante',
    '   • Call-to-action em botão laranja',
    '',
    '2. CARROSSEL:',
    '   • Mesma paleta de cores',
    '   • Dados organizados em cards',
    '   • Ícones para cada métrica',
    '   • Navegação com pontos na parte inferior',
    '',
    '3. ROTEIRO DE VÍDEO:',
    '   • Timing específico para cada seção',
    '   • Hook nos primeiros 5 segundos',
    '   • Storytelling estruturado',
    '   • CTA forte no final',
    '',
    '4. ELEMENTOS VISUAIS:',
    '   • Logo F5 no canto inferior direito',
    '   • Cores: Laranja (#F97316), Branco, Preto',
    '   • Fonte: Sans-serif, bold para títulos',
    '   • Espaçamento generoso entre elementos'
  ]

  doc.text(designInstructions, 20, 50)

  // ========== RODAPÉ EM TODAS AS PÁGINAS ==========
  const pageCount = doc.getNumberOfPages()
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i)
    doc.setFontSize(8)
    doc.setTextColor(128, 128, 128)
    doc.text(
      `F5 Estratégia - Relatório de Copys | Página ${i} de ${pageCount}`,
      105,
      doc.internal.pageSize.height - 10,
      { align: 'center' }
    )
  }

  // Download
  const fileName = `copys_geradas_${data.clinicName.toLowerCase().replace(/\s/g, '_')}_${new Date().getTime()}.pdf`
  doc.save(fileName)
}

// Função auxiliar para calcular métricas agregadas
export function calculateCaseMetrics(metrics: CaseMetrics[]) {
  const totalRevenue = metrics.reduce((sum, m) => sum + m.totalRevenue, 0)
  const totalInvestment = metrics.reduce((sum, m) => sum + m.investment, 0)
  const averageROI = metrics.length > 0 ? metrics.reduce((sum, m) => sum + m.roi, 0) / metrics.length : 0

  return {
    totalRevenue,
    totalInvestment,
    averageROI
  }
}
