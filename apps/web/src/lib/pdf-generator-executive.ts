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

export function generateExecutivePDFReport(data: ReportData) {
  const doc = new jsPDF()

  // ========== PÁGINA 1: SUMÁRIO EXECUTIVO ==========
  // Cabeçalho Premium
  doc.setFillColor(16, 185, 129)
  doc.rect(0, 0, 210, 50, 'F')

  doc.setTextColor(255, 255, 255)
  doc.setFontSize(32)
  doc.setFont('helvetica', 'bold')
  doc.text('VACINA SA', 105, 22, { align: 'center' })

  doc.setFontSize(14)
  doc.setFont('helvetica', 'normal')
  doc.text('Relatório Executivo de Viabilidade Financeira', 105, 32, { align: 'center' })

  doc.setFontSize(10)
  doc.text(`${data.scenario} | ${new Date().toLocaleDateString('pt-BR', { year: 'numeric', month: 'long', day: 'numeric' })}`, 105, 42, { align: 'center' })

  // Linha decorativa
  doc.setDrawColor(16, 185, 129)
  doc.setLineWidth(0.5)
  doc.line(20, 55, 190, 55)

  // Sumário Executivo
  doc.setTextColor(0, 0, 0)
  doc.setFontSize(18)
  doc.setFont('helvetica', 'bold')
  doc.text('SUMÁRIO EXECUTIVO', 20, 67)

  doc.setFontSize(11)
  doc.setFont('helvetica', 'normal')

  const executiveSummary = `Este relatório apresenta uma análise detalhada da viabilidade econômico-financeira do projeto ${data.projectName},
utilizando metodologias consagradas de avaliação de investimentos. A análise contempla um horizonte de ${data.dreData.length} anos
e considera o ${data.scenario.toLowerCase()}, proporcionando uma visão estratégica para tomada de decisão.`

  const summaryLines = doc.splitTextToSize(executiveSummary, 170)
  doc.text(summaryLines, 20, 75)

  // KPIs Principais em destaque
  doc.setFillColor(240, 253, 244)
  doc.rect(15, 95, 180, 50, 'F')

  doc.setFontSize(14)
  doc.setFont('helvetica', 'bold')
  doc.text('INDICADORES-CHAVE DE PERFORMANCE (KPIs)', 20, 105)

  doc.setFontSize(12)
  doc.setFont('helvetica', 'normal')

  // NPV
  doc.setFont('helvetica', 'bold')
  doc.text('NPV (Valor Presente Líquido):', 25, 115)
  doc.setFont('helvetica', 'normal')
  doc.text(`R$ ${(data.metrics.npv / 1000000).toFixed(2)} milhões`, 95, 115)

  // IRR
  doc.setFont('helvetica', 'bold')
  doc.text('IRR (Taxa Interna de Retorno):', 25, 125)
  doc.setFont('helvetica', 'normal')
  doc.text(`${(data.metrics.irr * 100).toFixed(1)}% ao ano`, 95, 125)

  // Payback
  doc.setFont('helvetica', 'bold')
  doc.text('Período de Payback:', 25, 135)
  doc.setFont('helvetica', 'normal')
  doc.text(`${data.metrics.paybackPeriod.toFixed(1)} anos`, 95, 135)

  // ========== ANÁLISE ESTRATÉGICA ==========
  doc.setFontSize(16)
  doc.setFont('helvetica', 'bold')
  doc.text('ANÁLISE ESTRATÉGICA', 20, 157)

  doc.setFontSize(11)
  doc.setFont('helvetica', 'normal')

  // Análise do NPV
  let yPos = 167
  doc.setFont('helvetica', 'bold')
  doc.text('1. Análise do Valor Presente Líquido (NPV)', 20, yPos)
  yPos += 7

  doc.setFont('helvetica', 'normal')
  const npvAnalysis = data.metrics.npv > 0
    ? `O NPV positivo de R$ ${(data.metrics.npv / 1000000).toFixed(2)}M indica que o projeto gerará valor para os acionistas.
Segundo a teoria de finanças corporativas de Brealey & Myers, todo projeto com NPV > 0 deve ser aceito, pois cria valor
econômico. Este resultado demonstra que os fluxos de caixa futuros, quando trazidos a valor presente, superam o
investimento inicial, validando a atratividade do projeto.`
    : `O NPV negativo de R$ ${(data.metrics.npv / 1000000).toFixed(2)}M sugere cautela. O projeto, neste cenário,
não gera valor suficiente para compensar o custo de capital. Recomenda-se revisão de premissas operacionais ou
busca por eficiências que possam melhorar a rentabilidade.`

  const npvLines = doc.splitTextToSize(npvAnalysis, 170)
  doc.text(npvLines, 20, yPos)
  yPos += (npvLines.length * 5) + 5

  // Análise da TIR
  doc.setFont('helvetica', 'bold')
  doc.text('2. Taxa Interna de Retorno (IRR)', 20, yPos)
  yPos += 7

  doc.setFont('helvetica', 'normal')
  const irrAnalysis = `A TIR de ${(data.metrics.irr * 100).toFixed(1)}% representa a taxa de desconto que torna o NPV igual a zero.
Comparando com o custo médio ponderado de capital (WACC) típico do setor de saúde/vacinas (8-12%),
${data.metrics.irr > 0.12 ? 'este projeto apresenta retorno superior, indicando alta atratividade' :
'o retorno está ${data.metrics.irr > 0.08 ? "dentro da expectativa" : "abaixo do desejado"}'}.
Segundo o modelo CAPM, a TIR deve exceder o retorno ajustado ao risco para justificar o investimento.`

  const irrLines = doc.splitTextToSize(irrAnalysis, 170)
  doc.text(irrLines, 20, yPos)

  // ========== PÁGINA 2: ANÁLISE DETALHADA ==========
  doc.addPage()

  // Cabeçalho da página 2
  doc.setFillColor(16, 185, 129)
  doc.rect(0, 0, 210, 35, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(20)
  doc.setFont('helvetica', 'bold')
  doc.text('ANÁLISE FINANCEIRA DETALHADA', 105, 20, { align: 'center' })

  doc.setTextColor(0, 0, 0)
  doc.setFontSize(16)
  doc.text('ANÁLISE DE RENTABILIDADE', 20, 50)

  // Cálculos adicionais
  const firstYear = data.dreData[0]
  const lastYear = data.dreData[data.dreData.length - 1]
  const cagr = (Math.pow(lastYear.grossRevenue / firstYear.grossRevenue, 1 / (data.dreData.length - 1)) - 1) * 100
  const avgMargin = (data.dreData.reduce((sum, d) => sum + (d.netProfit / d.grossRevenue), 0) / data.dreData.length) * 100
  const ebitdaMarginLast = (lastYear.ebitda / lastYear.grossRevenue) * 100

  doc.setFontSize(11)
  doc.setFont('helvetica', 'normal')

  yPos = 60
  doc.setFont('helvetica', 'bold')
  doc.text('3. Crescimento e Escalabilidade', 20, yPos)
  yPos += 7

  doc.setFont('helvetica', 'normal')
  const growthAnalysis = `O projeto demonstra CAGR (Taxa de Crescimento Anual Composta) de ${cagr.toFixed(1)}% no período analisado.
Este crescimento ${cagr > 25 ? 'acelerado' : cagr > 15 ? 'robusto' : 'moderado'} reflete ${cagr > 20 ? 'forte potencial de expansão de mercado e capacidade de captura de market share' :
'crescimento orgânico sustentável'}. A análise de Porter indica que empresas com crescimento superior à média do setor
tendem a construir vantagens competitivas duradouras.`

  const growthLines = doc.splitTextToSize(growthAnalysis, 170)
  doc.text(growthLines, 20, yPos)
  yPos += (growthLines.length * 5) + 5

  doc.setFont('helvetica', 'bold')
  doc.text('4. Margens Operacionais e Eficiência', 20, yPos)
  yPos += 7

  doc.setFont('helvetica', 'normal')
  const marginAnalysis = `A margem líquida média de ${avgMargin.toFixed(1)}% e margem EBITDA de ${ebitdaMarginLast.toFixed(1)}% no último ano
demonstram ${avgMargin > 20 ? 'excelente' : avgMargin > 15 ? 'boa' : 'moderada'} eficiência operacional.
Segundo o framework de Michael Porter, margens elevadas indicam poder de precificação e/ou vantagens de custo.
O EBITDA, como proxy de geração de caixa operacional, é fundamental para avaliar a capacidade de financiar
crescimento futuro e honrar obrigações financeiras.`

  const marginLines = doc.splitTextToSize(marginAnalysis, 170)
  doc.text(marginLines, 20, yPos)
  yPos += (marginLines.length * 5) + 5

  doc.setFont('helvetica', 'bold')
  doc.text('5. Análise de Risco e Payback', 20, yPos)
  yPos += 7

  doc.setFont('helvetica', 'normal')
  const riskAnalysis = `O payback de ${data.metrics.paybackPeriod.toFixed(1)} anos está ${data.metrics.paybackPeriod < 3 ? 'dentro' : 'acima'}
do padrão da indústria. Este indicador, embora não considere o valor do dinheiro no tempo, é crucial para
avaliar liquidez e risco do investimento. ${data.metrics.paybackPeriod < 3 ? 'O retorno rápido do capital reduz exposição a riscos de mercado' :
'O período estendido exige maior confiança nas projeções de longo prazo'}. A análise de sensibilidade
recomenda stress testing das variáveis críticas: crescimento de receita, margem operacional e CAPEX.`

  const riskLines = doc.splitTextToSize(riskAnalysis, 170)
  doc.text(riskLines, 20, yPos)

  // ========== TABELA DRE ==========
  doc.addPage()

  doc.setFillColor(16, 185, 129)
  doc.rect(0, 0, 210, 30, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(18)
  doc.text('DEMONSTRAÇÃO DO RESULTADO DO EXERCÍCIO', 105, 18, { align: 'center' })

  doc.setTextColor(0, 0, 0)

  const dreTableData = data.dreData.map(item => [
    item.year.toString(),
    `R$ ${(item.grossRevenue / 1000000).toFixed(2)}M`,
    `R$ ${(item.netRevenue / 1000000).toFixed(2)}M`,
    `R$ ${(item.netProfit / 1000000).toFixed(2)}M`,
    `${((item.netProfit / item.grossRevenue) * 100).toFixed(1)}%`,
    `R$ ${(item.ebitda / 1000000).toFixed(2)}M`,
  ])

  autoTable(doc, {
    startY: 40,
    head: [['Ano', 'Receita Bruta', 'Receita Líquida', 'Lucro Líquido', 'Margem %', 'EBITDA']],
    body: dreTableData,
    theme: 'grid',
    headStyles: {
      fillColor: [16, 185, 129],
      fontSize: 10,
      fontStyle: 'bold'
    },
    styles: {
      fontSize: 10,
      cellPadding: 3
    },
    margin: { left: 15, right: 15 },
  })

  // ========== RECOMENDAÇÃO FINAL ==========
  const finalY = (doc as any).lastAutoTable.finalY || 120

  doc.setFillColor(240, 253, 244)
  doc.rect(15, finalY + 10, 180, 60, 'F')

  doc.setFontSize(16)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(16, 185, 129)
  doc.text('RECOMENDAÇÃO ESTRATÉGICA', 20, finalY + 22)

  doc.setFontSize(11)
  doc.setFont('helvetica', 'normal')
  doc.setTextColor(0, 0, 0)

  const recommendation = doc.splitTextToSize(data.metrics.recommendation, 170)
  doc.text(recommendation, 20, finalY + 32)

  // Assinatura e disclaimer
  doc.setFontSize(9)
  doc.setFont('helvetica', 'italic')
  doc.setTextColor(128, 128, 128)
  doc.text('Análise baseada em metodologias de Harvard Business School e frameworks consagrados de finanças corporativas.', 20, finalY + 55)
  doc.text('As projeções e análises apresentadas devem ser complementadas com due diligence operacional e jurídica.', 20, finalY + 60)

  // ========== RODAPÉ EM TODAS AS PÁGINAS ==========
  const pageCount = doc.getNumberOfPages()
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i)
    doc.setFontSize(8)
    doc.setTextColor(128, 128, 128)
    doc.text(
      `Vacina SA - Relatório Confidencial | Página ${i} de ${pageCount}`,
      105,
      doc.internal.pageSize.height - 10,
      { align: 'center' }
    )
  }

  // Download
  const fileName = `relatorio_executivo_${data.companyName.toLowerCase().replace(/\s/g, '_')}_${data.scenario.toLowerCase().replace(/\s/g, '_')}_${new Date().getTime()}.pdf`
  doc.save(fileName)
}
