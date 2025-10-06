import { Router } from 'express'
import { prisma } from '@financial-saas/database'
import { CreateDreDataSchema, CreateCashFlowDataSchema } from '@financial-saas/shared'
import { AuthRequest } from '../middleware/auth'
import { createError } from '../middleware/errorHandler'
import { 
  calculateEBITDAValue, 
  calculateProfitabilityMargin, 
  calculateContributionMargin,
  calculateBreakEvenPoint
} from '../services/financialCalculations'

const router = Router()

// GET /api/v1/financial/:projectId - Obter dados financeiros do projeto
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

    const [dreData, cashFlowData] = await Promise.all([
      prisma.dreData.findMany({
        where: { projectId },
        orderBy: [{ year: 'asc' }, { month: 'asc' }]
      }),
      prisma.cashFlowData.findMany({
        where: { projectId },
        orderBy: [{ year: 'asc' }, { month: 'asc' }]
      })
    ])

    res.json({
      success: true,
      data: {
        project,
        dreData,
        cashFlowData
      }
    })
  } catch (error) {
    next(error)
  }
})

// POST /api/v1/financial/:projectId/dre - Inserir dados DRE
router.post('/:projectId/dre', async (req: AuthRequest, res, next) => {
  try {
    const { projectId } = req.params
    const validatedData = CreateDreDataSchema.parse(req.body)

    // Verificar se o projeto pertence ao usuário
    const project = await prisma.project.findFirst({
      where: { id: projectId, userId: req.userId }
    })

    if (!project) {
      throw createError('Projeto não encontrado', 404)
    }

    // Calcular campos derivados
    const grossProfit = validatedData.netRevenue - validatedData.costOfGoodsSold
    const operatingProfit = grossProfit - 
      validatedData.administrativeExpenses - 
      validatedData.operatingExpenses - 
      validatedData.fixedCosts
    
    const profitBeforeTax = operatingProfit + validatedData.financialRevenue
    const netProfit = profitBeforeTax - validatedData.incomeTax

    // Calcular resultado acumulado
    const previousAccumulated = await prisma.dreData.findFirst({
      where: { 
        projectId,
        OR: [
          { year: { lt: validatedData.year } },
          { 
            year: validatedData.year,
            month: { lt: validatedData.month || 0 }
          }
        ]
      },
      orderBy: [{ year: 'desc' }, { month: 'desc' }]
    })

    const accumulatedResult = (previousAccumulated?.accumulatedResult || 0) + netProfit

    // Calcular EBITDA
    const ebitda = calculateEBITDAValue(
      netProfit,
      validatedData.incomeTax,
      validatedData.depreciation,
      validatedData.financialRevenue
    )

    const dreData = await prisma.dreData.upsert({
      where: {
        projectId_year_month: {
          projectId,
          year: validatedData.year,
          month: validatedData.month || 0
        }
      },
      create: {
        ...validatedData,
        projectId,
        grossProfit,
        operatingProfit,
        profitBeforeTax,
        netProfit,
        accumulatedResult,
        ebitda
      },
      update: {
        ...validatedData,
        grossProfit,
        operatingProfit,
        profitBeforeTax,
        netProfit,
        accumulatedResult,
        ebitda
      }
    })

    res.status(201).json({
      success: true,
      data: dreData,
      message: 'Dados DRE inseridos com sucesso'
    })
  } catch (error) {
    next(error)
  }
})

// POST /api/v1/financial/:projectId/cashflow - Inserir dados Fluxo de Caixa
router.post('/:projectId/cashflow', async (req: AuthRequest, res, next) => {
  try {
    const { projectId } = req.params
    const validatedData = CreateCashFlowDataSchema.parse(req.body)

    // Verificar se o projeto pertence ao usuário
    const project = await prisma.project.findFirst({
      where: { id: projectId, userId: req.userId }
    })

    if (!project) {
      throw createError('Projeto não encontrado', 404)
    }

    // Calcular campos derivados
    const netCashFlow = validatedData.operationalInflows - validatedData.operationalOutflows + validatedData.financialResult
    const periodCashResult = netCashFlow - validatedData.investments

    // Calcular fluxo de caixa acumulado
    const previousAccumulated = await prisma.cashFlowData.findFirst({
      where: { 
        projectId,
        OR: [
          { year: { lt: validatedData.year } },
          { 
            year: validatedData.year,
            month: { lt: validatedData.month || 0 }
          }
        ]
      },
      orderBy: [{ year: 'desc' }, { month: 'desc' }]
    })

    const accumulatedCashFlow = (previousAccumulated?.accumulatedCashFlow || 0) + periodCashResult

    const cashFlowData = await prisma.cashFlowData.upsert({
      where: {
        projectId_year_month: {
          projectId,
          year: validatedData.year,
          month: validatedData.month || 0
        }
      },
      create: {
        ...validatedData,
        projectId,
        netCashFlow,
        periodCashResult,
        accumulatedCashFlow
      },
      update: {
        ...validatedData,
        netCashFlow,
        periodCashResult,
        accumulatedCashFlow
      }
    })

    res.status(201).json({
      success: true,
      data: cashFlowData,
      message: 'Dados de Fluxo de Caixa inseridos com sucesso'
    })
  } catch (error) {
    next(error)
  }
})

// PUT /api/v1/financial/:projectId/dre/:id - Atualizar dados DRE
router.put('/:projectId/dre/:id', async (req: AuthRequest, res, next) => {
  try {
    const { projectId, id } = req.params
    const validatedData = CreateDreDataSchema.parse(req.body)

    // Verificar se o projeto pertence ao usuário
    const project = await prisma.project.findFirst({
      where: { id: projectId, userId: req.userId }
    })

    if (!project) {
      throw createError('Projeto não encontrado', 404)
    }

    // Verificar se o registro DRE existe
    const existingDre = await prisma.dreData.findFirst({
      where: { id, projectId }
    })

    if (!existingDre) {
      throw createError('Registro DRE não encontrado', 404)
    }

    // Recalcular campos derivados (mesmo processo do POST)
    const grossProfit = validatedData.netRevenue - validatedData.costOfGoodsSold
    const operatingProfit = grossProfit - 
      validatedData.administrativeExpenses - 
      validatedData.operatingExpenses - 
      validatedData.fixedCosts
    
    const profitBeforeTax = operatingProfit + validatedData.financialRevenue
    const netProfit = profitBeforeTax - validatedData.incomeTax

    const ebitda = calculateEBITDAValue(
      netProfit,
      validatedData.incomeTax,
      validatedData.depreciation,
      validatedData.financialRevenue
    )

    const updatedDre = await prisma.dreData.update({
      where: { id },
      data: {
        ...validatedData,
        grossProfit,
        operatingProfit,
        profitBeforeTax,
        netProfit,
        ebitda
      }
    })

    res.json({
      success: true,
      data: updatedDre,
      message: 'Dados DRE atualizados com sucesso'
    })
  } catch (error) {
    next(error)
  }
})

// DELETE /api/v1/financial/:projectId/dre/:id - Deletar dados DRE
router.delete('/:projectId/dre/:id', async (req: AuthRequest, res, next) => {
  try {
    const { projectId, id } = req.params

    // Verificar se o projeto pertence ao usuário
    const project = await prisma.project.findFirst({
      where: { id: projectId, userId: req.userId }
    })

    if (!project) {
      throw createError('Projeto não encontrado', 404)
    }

    await prisma.dreData.delete({
      where: { id }
    })

    res.json({
      success: true,
      message: 'Dados DRE deletados com sucesso'
    })
  } catch (error) {
    next(error)
  }
})

export default router
