import { Decimal } from '@prisma/client/runtime/library'
import {
  calculateNPV,
  calculateIRR,
  calculatePaybackPeriod,
  calculateEBITDA,
  calculateProfitabilityMargin,
  calculateContributionMargin,
  calculateBreakEvenPoint,
  calculateResidualValue
} from '@financial-saas/shared'

export function calculateEBITDAValue(
  netProfit: number,
  incomeTax: number,
  depreciation: number,
  financialRevenue: number
): number {
  return calculateEBITDA(netProfit, incomeTax, depreciation, financialRevenue)
}

export function calculateProjectMetrics(dreData: any[], cashFlowData: any[]) {
  const metrics = []

  for (let i = 0; i < dreData.length; i++) {
    const dre = dreData[i]
    const cashFlow = cashFlowData[i]

    if (!dre || !cashFlow) continue

    const grossRevenue = Number(dre.grossRevenue)
    const netProfit = Number(dre.netProfit)
    const grossProfit = Number(dre.grossProfit)
    const fixedCosts = Number(dre.fixedCosts)
    const costOfGoodsSold = Number(dre.costOfGoodsSold)

    const profitability = calculateProfitabilityMargin(netProfit, grossRevenue)
    const contributionMargin = calculateContributionMargin(grossProfit, grossRevenue)
    const breakEvenPoint = calculateBreakEvenPoint(
      fixedCosts,
      grossRevenue,
      costOfGoodsSold
    )

    metrics.push({
      year: dre.year,
      profitability: Number(profitability.toFixed(4)),
      contributionMargin: Number(contributionMargin.toFixed(4)),
      breakEvenPoint: Number(breakEvenPoint.toFixed(2)),
      ebitda: Number(dre.ebitda),
      netProfit: Number(dre.netProfit),
      grossRevenue: Number(dre.grossRevenue)
    })
  }

  return metrics
}

export function calculateViabilityMetrics(
  cashFlowData: any[],
  discountRate: number,
  initialInvestment: number
) {
  // Extrair fluxos de caixa
  const cashFlows = [initialInvestment * -1] // Investimento inicial negativo
  cashFlowData.forEach(data => {
    cashFlows.push(Number(data.periodCashResult))
  })

  // Calcular métricas
  const npv = calculateNPV(cashFlows, discountRate)
  const irr = calculateIRR(cashFlows)
  const paybackPeriod = calculatePaybackPeriod(cashFlows, initialInvestment)

  // Calcular valor residual (usando o último fluxo de caixa)
  const lastCashFlow = cashFlows[cashFlows.length - 1]
  const growthRate = 0 // Taxa de crescimento zero (como no exemplo)
  const residualValue = calculateResidualValue(lastCashFlow, discountRate, growthRate)

  // Valor presente do valor residual
  const years = cashFlows.length - 1
  const presentValueResidual = residualValue / Math.pow(1 + discountRate, years)

  // Valor da empresa
  const firmValue = npv + presentValueResidual

  return {
    npv: Number(npv.toFixed(2)),
    irr: Number((irr * 100).toFixed(2)), // Converter para porcentagem
    paybackPeriod: Number(paybackPeriod.toFixed(2)),
    residualValue: Number(residualValue.toFixed(2)),
    presentValueResidual: Number(presentValueResidual.toFixed(2)),
    firmValue: Number(firmValue.toFixed(2)),
    discountRate: Number((discountRate * 100).toFixed(2)),
    growthRate: 0
  }
}

export function calculateDiscountedCashFlow(cashFlowData: any[], discountRate: number) {
  return cashFlowData.map((data, index) => {
    const year = index + 1
    const cashFlow = Number(data.periodCashResult)
    const discountedCashFlow = cashFlow / Math.pow(1 + discountRate, year)
    
    return {
      year: data.year,
      cashFlow: Number(cashFlow.toFixed(2)),
      discountedCashFlow: Number(discountedCashFlow.toFixed(2)),
      cumulativeDiscounted: 0 // Será calculado depois
    }
  }).map((item, index, array) => {
    // Calcular fluxo descontado acumulado
    const previousCumulative = index > 0 ? array[index - 1].cumulativeDiscounted : 0
    item.cumulativeDiscounted = Number((previousCumulative + item.discountedCashFlow).toFixed(2))
    return item
  })
}
