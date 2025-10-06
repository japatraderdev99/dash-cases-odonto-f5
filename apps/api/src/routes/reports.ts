import { Router } from 'express'
import { prisma } from '@financial-saas/database'
import { AuthRequest } from '../middleware/auth'
import { createError } from '../middleware/errorHandler'

const router = Router()

// GET /api/v1/reports/:projectId/summary - Relatório resumo do projeto
router.get('/:projectId/summary', async (req: AuthRequest, res, next) => {
  try {
    const { projectId } = req.params

    // Verificar se o projeto pertence ao usuário
    const project = await prisma.project.findFirst({
      where: { id: projectId, userId: req.userId },
      include: {
        dreData: {
          orderBy: [{ year: 'asc' }]
        },
        cashFlowData: {
          orderBy: [{ year: 'asc' }]
        },
        calculations: {
          where: { type: 'viability' },
          orderBy: { createdAt: 'desc' },
          take: 1
        }
      }
    })

    if (!project) {
      throw createError('Projeto não encontrado', 404)
    }

    // Calcular métricas resumidas
    const summary = {
      project: {
        id: project.id,
        name: project.name,
        companyName: project.companyName,
        description: project.description
      },
      financialOverview: {
        totalYears: project.dreData.length,
        lastYear: project.dreData[project.dreData.length - 1]?.year,
        totalGrossRevenue: project.dreData.reduce((sum, data) => sum + Number(data.grossRevenue), 0),
        totalNetProfit: project.dreData.reduce((sum, data) => sum + Number(data.netProfit), 0),
        totalEBITDA: project.dreData.reduce((sum, data) => sum + Number(data.ebitda), 0),
        finalCashFlow: project.cashFlowData[project.cashFlowData.length - 1]?.accumulatedCashFlow || 0
      },
      latestCalculation: project.calculations[0] || null,
      dataCompleteness: {
        dreDataCount: project.dreData.length,
        cashFlowDataCount: project.cashFlowData.length,
        hasCalculations: project.calculations.length > 0
      }
    }

    res.json({
      success: true,
      data: summary
    })
  } catch (error) {
    next(error)
  }
})

// GET /api/v1/reports/:projectId/dre - Relatório DRE
router.get('/:projectId/dre', async (req: AuthRequest, res, next) => {
  try {
    const { projectId } = req.params

    // Verificar se o projeto pertence ao usuário
    const project = await prisma.project.findFirst({
      where: { id: projectId, userId: req.userId }
    })

    if (!project) {
      throw createError('Projeto não encontrado', 404)
    }

    const dreData = await prisma.dreData.findMany({
      where: { projectId },
      orderBy: [{ year: 'asc' }, { month: 'asc' }]
    })

    // Calcular totais e médias
    const totals = {
      grossRevenue: dreData.reduce((sum, data) => sum + Number(data.grossRevenue), 0),
      netRevenue: dreData.reduce((sum, data) => sum + Number(data.netRevenue), 0),
      costOfGoodsSold: dreData.reduce((sum, data) => sum + Number(data.costOfGoodsSold), 0),
      grossProfit: dreData.reduce((sum, data) => sum + Number(data.grossProfit), 0),
      administrativeExpenses: dreData.reduce((sum, data) => sum + Number(data.administrativeExpenses), 0),
      operatingExpenses: dreData.reduce((sum, data) => sum + Number(data.operatingExpenses), 0),
      fixedCosts: dreData.reduce((sum, data) => sum + Number(data.fixedCosts), 0),
      operatingProfit: dreData.reduce((sum, data) => sum + Number(data.operatingProfit), 0),
      incomeTax: dreData.reduce((sum, data) => sum + Number(data.incomeTax), 0),
      netProfit: dreData.reduce((sum, data) => sum + Number(data.netProfit), 0),
      ebitda: dreData.reduce((sum, data) => sum + Number(data.ebitda), 0)
    }

    const averages = Object.keys(totals).reduce((acc, key) => {
      acc[key] = dreData.length > 0 ? totals[key as keyof typeof totals] / dreData.length : 0
      return acc
    }, {} as Record<string, number>)

    res.json({
      success: true,
      data: {
        project: {
          id: project.id,
          name: project.name,
          companyName: project.companyName
        },
        dreData,
        totals,
        averages,
        years: dreData.map(data => data.year).sort()
      }
    })
  } catch (error) {
    next(error)
  }
})

// GET /api/v1/reports/:projectId/cashflow - Relatório Fluxo de Caixa
router.get('/:projectId/cashflow', async (req: AuthRequest, res, next) => {
  try {
    const { projectId } = req.params

    // Verificar se o projeto pertence ao usuário
    const project = await prisma.project.findFirst({
      where: { id: projectId, userId: req.userId }
    })

    if (!project) {
      throw createError('Projeto não encontrado', 404)
    }

    const cashFlowData = await prisma.cashFlowData.findMany({
      where: { projectId },
      orderBy: [{ year: 'asc' }, { month: 'asc' }]
    })

    // Calcular totais
    const totals = {
      initialAvailability: cashFlowData.reduce((sum, data) => sum + Number(data.initialAvailability), 0),
      operationalInflows: cashFlowData.reduce((sum, data) => sum + Number(data.operationalInflows), 0),
      operationalOutflows: cashFlowData.reduce((sum, data) => sum + Number(data.operationalOutflows), 0),
      financialResult: cashFlowData.reduce((sum, data) => sum + Number(data.financialResult), 0),
      incomeTax: cashFlowData.reduce((sum, data) => sum + Number(data.incomeTax), 0),
      netCashFlow: cashFlowData.reduce((sum, data) => sum + Number(data.netCashFlow), 0),
      investments: cashFlowData.reduce((sum, data) => sum + Number(data.investments), 0),
      periodCashResult: cashFlowData.reduce((sum, data) => sum + Number(data.periodCashResult), 0),
      accumulatedCashFlow: cashFlowData[cashFlowData.length - 1]?.accumulatedCashFlow || 0
    }

    res.json({
      success: true,
      data: {
        project: {
          id: project.id,
          name: project.name,
          companyName: project.companyName
        },
        cashFlowData,
        totals,
        years: cashFlowData.map(data => data.year).sort()
      }
    })
  } catch (error) {
    next(error)
  }
})

// GET /api/v1/reports/:projectId/viability - Relatório de Viabilidade
router.get('/:projectId/viability', async (req: AuthRequest, res, next) => {
  try {
    const { projectId } = req.params

    // Verificar se o projeto pertence ao usuário
    const project = await prisma.project.findFirst({
      where: { id: projectId, userId: req.userId }
    })

    if (!project) {
      throw createError('Projeto não encontrado', 404)
    }

    const calculation = await prisma.calculation.findFirst({
      where: { 
        projectId,
        type: 'viability'
      },
      orderBy: { createdAt: 'desc' }
    })

    if (!calculation) {
      throw createError('Análise de viabilidade não encontrada', 404)
    }

    const viabilityReport = {
      project: {
        id: project.id,
        name: project.name,
        companyName: project.companyName
      },
      calculation: {
        id: calculation.id,
        discountRate: Number(calculation.discountRate * 100).toFixed(2),
        growthRate: Number(calculation.growthRate * 100).toFixed(2),
        initialInvestment: Number(calculation.initialInvestment),
        npv: calculation.npv,
        irr: calculation.irr,
        paybackPeriod: calculation.paybackPeriod,
        residualValue: calculation.residualValue,
        firmValue: calculation.firmValue,
        createdAt: calculation.createdAt
      },
      metrics: calculation.calculationData as any,
      recommendations: generateRecommendations(calculation)
    }

    res.json({
      success: true,
      data: viabilityReport
    })
  } catch (error) {
    next(error)
  }
})

function generateRecommendations(calculation: any) {
  const recommendations = []

  // Análise do NPV
  if (calculation.npv && calculation.npv > 0) {
    recommendations.push({
      type: 'positive',
      metric: 'NPV',
      message: `NPV positivo (R$ ${Number(calculation.npv).toLocaleString('pt-BR')}) indica viabilidade do projeto.`
    })
  } else if (calculation.npv && calculation.npv < 0) {
    recommendations.push({
      type: 'negative',
      metric: 'NPV',
      message: `NPV negativo (R$ ${Number(calculation.npv).toLocaleString('pt-BR')}) indica que o projeto pode não ser viável.`
    })
  }

  // Análise do IRR
  if (calculation.irr && calculation.irr > 20) {
    recommendations.push({
      type: 'positive',
      metric: 'IRR',
      message: `IRR alto (${Number(calculation.irr).toFixed(2)}%) indica excelente retorno sobre o investimento.`
    })
  } else if (calculation.irr && calculation.irr < 10) {
    recommendations.push({
      type: 'warning',
      metric: 'IRR',
      message: `IRR baixo (${Number(calculation.irr).toFixed(2)}%) pode indicar baixo retorno.`
    })
  }

  // Análise do Payback
  if (calculation.paybackPeriod && calculation.paybackPeriod < 2) {
    recommendations.push({
      type: 'positive',
      metric: 'Payback',
      message: `Payback rápido (${Number(calculation.paybackPeriod).toFixed(2)} anos) indica recuperação rápida do investimento.`
    })
  } else if (calculation.paybackPeriod && calculation.paybackPeriod > 5) {
    recommendations.push({
      type: 'warning',
      metric: 'Payback',
      message: `Payback longo (${Number(calculation.paybackPeriod).toFixed(2)} anos) pode indicar maior risco.`
    })
  }

  return recommendations
}

export default router

