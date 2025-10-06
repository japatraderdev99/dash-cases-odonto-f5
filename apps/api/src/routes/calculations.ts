import { Router } from 'express'
import { prisma } from '@financial-saas/database'
import { CalculationParamsSchema } from '@financial-saas/shared'
import { AuthRequest } from '../middleware/auth'
import { createError } from '../middleware/errorHandler'
import { 
  calculateProjectMetrics, 
  calculateViabilityMetrics,
  calculateDiscountedCashFlow 
} from '../services/financialCalculations'

const router = Router()

// POST /api/v1/calculations/:projectId/viability - Calcular análise de viabilidade completa
router.post('/:projectId/viability', async (req: AuthRequest, res, next) => {
  try {
    const { projectId } = req.params
    const validatedParams = CalculationParamsSchema.parse(req.body)

    // Verificar se o projeto pertence ao usuário
    const project = await prisma.project.findFirst({
      where: { id: projectId, userId: req.userId }
    })

    if (!project) {
      throw createError('Projeto não encontrado', 404)
    }

    // Buscar dados financeiros
    const [dreData, cashFlowData] = await Promise.all([
      prisma.dreData.findMany({
        where: { projectId },
        orderBy: [{ year: 'asc' }]
      }),
      prisma.cashFlowData.findMany({
        where: { projectId },
        orderBy: [{ year: 'asc' }]
      })
    ])

    if (dreData.length === 0 || cashFlowData.length === 0) {
      throw createError('Dados financeiros insuficientes para cálculo', 400)
    }

    // Calcular métricas do projeto
    const projectMetrics = calculateProjectMetrics(dreData, cashFlowData)
    
    // Calcular métricas de viabilidade
    const viabilityMetrics = calculateViabilityMetrics(
      cashFlowData,
      validatedParams.discountRate,
      validatedParams.initialInvestment
    )

    // Calcular fluxo de caixa descontado
    const discountedCashFlow = calculateDiscountedCashFlow(cashFlowData, validatedParams.discountRate)

    // Salvar cálculo no banco
    const calculation = await prisma.calculation.create({
      data: {
        type: 'viability',
        projectId,
        discountRate: validatedParams.discountRate,
        growthRate: validatedParams.growthRate,
        initialInvestment: validatedParams.initialInvestment,
        npv: viabilityMetrics.npv,
        irr: viabilityMetrics.irr,
        paybackPeriod: viabilityMetrics.paybackPeriod,
        residualValue: viabilityMetrics.residualValue,
        firmValue: viabilityMetrics.firmValue,
        calculationData: {
          projectMetrics,
          viabilityMetrics,
          discountedCashFlow,
          dreData: dreData.map(d => ({
            year: d.year,
            grossRevenue: Number(d.grossRevenue),
            netProfit: Number(d.netProfit),
            ebitda: Number(d.ebitda)
          })),
          cashFlowData: cashFlowData.map(c => ({
            year: c.year,
            periodCashResult: Number(c.periodCashResult),
            accumulatedCashFlow: Number(c.accumulatedCashFlow)
          }))
        }
      }
    })

    res.json({
      success: true,
      data: {
        calculation,
        projectMetrics,
        viabilityMetrics,
        discountedCashFlow
      },
      message: 'Análise de viabilidade calculada com sucesso'
    })
  } catch (error) {
    next(error)
  }
})

// POST /api/v1/calculations/:projectId/npv - Calcular NPV
router.post('/:projectId/npv', async (req: AuthRequest, res, next) => {
  try {
    const { projectId } = req.params
    const { discountRate } = req.body

    if (!discountRate || discountRate < 0 || discountRate > 1) {
      throw createError('Taxa de desconto inválida', 400)
    }

    // Verificar se o projeto pertence ao usuário
    const project = await prisma.project.findFirst({
      where: { id: projectId, userId: req.userId }
    })

    if (!project) {
      throw createError('Projeto não encontrado', 404)
    }

    const cashFlowData = await prisma.cashFlowData.findMany({
      where: { projectId },
      orderBy: [{ year: 'asc' }]
    })

    if (cashFlowData.length === 0) {
      throw createError('Dados de fluxo de caixa não encontrados', 400)
    }

    // Calcular NPV
    const cashFlows = cashFlowData.map(data => Number(data.periodCashResult))
    const npv = cashFlows.reduce((sum, cashFlow, index) => {
      return sum + cashFlow / Math.pow(1 + discountRate, index + 1)
    }, 0)

    res.json({
      success: true,
      data: { npv: Number(npv.toFixed(2)) },
      message: 'NPV calculado com sucesso'
    })
  } catch (error) {
    next(error)
  }
})

// POST /api/v1/calculations/:projectId/irr - Calcular IRR
router.post('/:projectId/irr', async (req: AuthRequest, res, next) => {
  try {
    const { projectId } = req.params
    const { initialInvestment } = req.body

    if (!initialInvestment || initialInvestment <= 0) {
      throw createError('Investimento inicial inválido', 400)
    }

    // Verificar se o projeto pertence ao usuário
    const project = await prisma.project.findFirst({
      where: { id: projectId, userId: req.userId }
    })

    if (!project) {
      throw createError('Projeto não encontrado', 404)
    }

    const cashFlowData = await prisma.cashFlowData.findMany({
      where: { projectId },
      orderBy: [{ year: 'asc' }]
    })

    if (cashFlowData.length === 0) {
      throw createError('Dados de fluxo de caixa não encontrados', 400)
    }

    // Calcular IRR
    const cashFlows = [initialInvestment * -1, ...cashFlowData.map(data => Number(data.periodCashResult))]
    
    // Método de Newton-Raphson simplificado para IRR
    let rate = 0.1
    const tolerance = 0.0001
    const maxIterations = 100

    for (let i = 0; i < maxIterations; i++) {
      let npv = 0
      let derivative = 0

      for (let j = 0; j < cashFlows.length; j++) {
        const discountFactor = Math.pow(1 + rate, j)
        npv += cashFlows[j] / discountFactor
        
        if (j > 0) {
          derivative -= (j * cashFlows[j]) / Math.pow(1 + rate, j + 1)
        }
      }

      if (Math.abs(npv) < tolerance) {
        break
      }

      if (Math.abs(derivative) < tolerance) {
        break
      }

      rate = rate - npv / derivative
    }

    const irr = rate * 100 // Converter para porcentagem

    res.json({
      success: true,
      data: { irr: Number(irr.toFixed(2)) },
      message: 'IRR calculado com sucesso'
    })
  } catch (error) {
    next(error)
  }
})

// GET /api/v1/calculations/:projectId - Obter cálculos do projeto
router.get('/:projectId', async (req: AuthRequest, res, next) => {
  try {
    const { projectId } = req.params

    // Verificar se o projeto pertence ao usuário
    const project = await prisma.project.findFirst({
      where: { id: projectId, userId: req.userId }
    })

    if (!project) {
      throw createError('Projeto não encontrado', 404)
    }

    const calculations = await prisma.calculation.findMany({
      where: { projectId },
      orderBy: { createdAt: 'desc' }
    })

    res.json({
      success: true,
      data: calculations
    })
  } catch (error) {
    next(error)
  }
})

export default router

