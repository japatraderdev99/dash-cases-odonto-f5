import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Financial calculation utilities
export function calculateNPV(cashFlows: number[], discountRate: number): number {
  return cashFlows.reduce((npv, cashFlow, year) => {
    return npv + cashFlow / Math.pow(1 + discountRate, year)
  }, 0)
}

export function calculateIRR(cashFlows: number[], initialGuess = 0.1): number {
  const tolerance = 0.0001
  const maxIterations = 100
  
  let rate = initialGuess
  
  for (let i = 0; i < maxIterations; i++) {
    const npv = calculateNPV(cashFlows, rate)
    
    if (Math.abs(npv) < tolerance) {
      return rate
    }
    
    // Newton-Raphson method for finding IRR
    let derivative = 0
    for (let j = 1; j < cashFlows.length; j++) {
      derivative -= (j * cashFlows[j]) / Math.pow(1 + rate, j + 1)
    }
    
    if (Math.abs(derivative) < tolerance) {
      break
    }
    
    rate = rate - npv / derivative
  }
  
  return rate
}

export function calculatePaybackPeriod(cashFlows: number[], initialInvestment: number): number {
  let cumulativeCashFlow = -initialInvestment
  let paybackYear = 0
  
  for (let i = 0; i < cashFlows.length; i++) {
    cumulativeCashFlow += cashFlows[i]
    if (cumulativeCashFlow >= 0) {
      // Linear interpolation for partial year
      if (i > 0) {
        const prevCumulative = cumulativeCashFlow - cashFlows[i]
        const fraction = Math.abs(prevCumulative) / cashFlows[i]
        paybackYear = i - 1 + fraction
      } else {
        paybackYear = i
      }
      break
    }
  }
  
  return paybackYear
}

export function calculateEBITDA(
  netProfit: number,
  incomeTax: number,
  depreciation: number,
  financialRevenue: number
): number {
  return netProfit + incomeTax + depreciation - financialRevenue
}

export function calculateProfitabilityMargin(netProfit: number, grossRevenue: number): number {
  return grossRevenue > 0 ? netProfit / grossRevenue : 0
}

export function calculateContributionMargin(grossProfit: number, grossRevenue: number): number {
  return grossRevenue > 0 ? grossProfit / grossRevenue : 0
}

export function calculateBreakEvenPoint(
  fixedCosts: number,
  grossRevenue: number,
  variableCosts: number
): number {
  const contributionMargin = grossRevenue - variableCosts
  return contributionMargin > 0 ? fixedCosts / (contributionMargin / grossRevenue) : 0
}

export function calculateResidualValue(
  lastCashFlow: number,
  discountRate: number,
  growthRate: number
): number {
  if (discountRate <= growthRate) {
    return 0 // Invalid scenario
  }
  return (lastCashFlow * (1 + growthRate)) / (discountRate - growthRate)
}

export function formatCurrency(value: number, currency = 'BRL'): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency,
  }).format(value)
}

export function formatPercentage(value: number, decimals = 2): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'percent',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value / 100)
}

export function formatNumber(value: number, decimals = 2): string {
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)
}

