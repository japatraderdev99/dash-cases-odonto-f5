import { jsPDF } from 'jspdf'
import autoTable from 'jspdf-autotable'

interface DREData {
  year: number
  grossRevenue: number
  netRevenue: number
  netProfit: number
  ebitda: number
}

interface ReportData {
  projectName: string
  companyName: string
  scenario: string
  dreData: DREData[]
  metrics: {
    npv: number
    irr: number
    paybackPeriod: number
    recommendation: string
  }
}

export function generatePDFReport(data: ReportData) {
  const doc = new jsPDF()

  // Cabeçalho
  doc.setFillColor(16, 185, 129) // Verde tech
  doc.rect(0, 0, 210, 40, 'F')

  doc.setTextColor(255, 255, 255)
  doc.setFontSize(24)
  doc.text('Vacina SA', 20, 20)

  doc.setFontSize(12)
  doc.text('Relatório de Análise Financeira', 20, 30)

  // Informações do Projeto
  doc.setTextColor(0, 0, 0)
  doc.setFontSize(16)
  doc.text('Informações do Projeto', 20, 55)

  doc.setFontSize(11)
  doc.text(`Projeto: ${data.projectName}`, 20, 65)
  doc.text(`Empresa: ${data.companyName}`, 20, 72)
  doc.text(`Cenário: ${data.scenario}`, 20, 79)
  doc.text(`Data: ${new Date().toLocaleDateString('pt-BR')}`, 20, 86)

  // Métricas de Viabilidade
  doc.setFontSize(16)
  doc.text('Indicadores de Viabilidade', 20, 100)

  const metricsData = [
    ['NPV (Valor Presente Líquido)', `R$ ${(data.metrics.npv / 1000000).toFixed(2)}M`],
    ['IRR (Taxa Interna de Retorno)', `${(data.metrics.irr * 100).toFixed(1)}%`],
    ['Payback Period', `${data.metrics.paybackPeriod.toFixed(1)} anos`],
  ]

  autoTable(doc, {
    startY: 105,
    head: [['Indicador', 'Valor']],
    body: metricsData,
    theme: 'grid',
    headStyles: { fillColor: [16, 185, 129] },
    margin: { left: 20, right: 20 },
  })

  // Recomendação
  const finalY = (doc as any).lastAutoTable.finalY || 140
  doc.setFontSize(14)
  doc.text('Recomendação:', 20, finalY + 15)

  doc.setFontSize(10)
  const splitText = doc.splitTextToSize(data.metrics.recommendation, 170)
  doc.text(splitText, 20, finalY + 23)

  // Tabela DRE
  doc.addPage()
  doc.setFontSize(16)
  doc.text('Demonstração do Resultado do Exercício (DRE)', 20, 20)

  const dreTableData = data.dreData.map(item => [
    item.year.toString(),
    `R$ ${(item.grossRevenue / 1000000).toFixed(2)}M`,
    `R$ ${(item.netRevenue / 1000000).toFixed(2)}M`,
    `R$ ${(item.netProfit / 1000000).toFixed(2)}M`,
    `R$ ${(item.ebitda / 1000000).toFixed(2)}M`,
  ])

  autoTable(doc, {
    startY: 30,
    head: [['Ano', 'Receita Bruta', 'Receita Líquida', 'Lucro Líquido', 'EBITDA']],
    body: dreTableData,
    theme: 'striped',
    headStyles: { fillColor: [16, 185, 129] },
    margin: { left: 20, right: 20 },
  })

  // Rodapé
  const pageCount = doc.getNumberOfPages()
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i)
    doc.setFontSize(9)
    doc.setTextColor(128, 128, 128)
    doc.text(
      `Página ${i} de ${pageCount} - Gerado em ${new Date().toLocaleString('pt-BR')}`,
      doc.internal.pageSize.width / 2,
      doc.internal.pageSize.height - 10,
      { align: 'center' }
    )
  }

  // Download
  const fileName = `relatorio_${data.companyName.toLowerCase().replace(/\s/g, '_')}_${data.scenario.toLowerCase()}_${new Date().getTime()}.pdf`
  doc.save(fileName)
}
