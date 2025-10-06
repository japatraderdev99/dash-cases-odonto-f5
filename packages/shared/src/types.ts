import { z } from 'zod'

// Project schemas
export const CreateProjectSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
  description: z.string().optional(),
  companyName: z.string().min(1, 'Nome da empresa é obrigatório'),
})

export const UpdateProjectSchema = CreateProjectSchema.partial()

export type CreateProjectInput = z.infer<typeof CreateProjectSchema>
export type UpdateProjectInput = z.infer<typeof UpdateProjectSchema>

// DRE schemas
export const DreDataSchema = z.object({
  year: z.number().min(2000).max(2100),
  month: z.number().min(1).max(12).optional(),
  
  // Receitas
  grossRevenue: z.number().min(0),
  taxesOnSales: z.number().min(0),
  netRevenue: z.number().min(0),
  
  // Custos
  costOfGoodsSold: z.number().min(0),
  grossProfit: z.number(),
  
  // Despesas
  administrativeExpenses: z.number().min(0),
  depreciation: z.number().min(0),
  operatingExpenses: z.number().min(0),
  fixedCosts: z.number().min(0),
  
  // Resultados
  operatingProfit: z.number(),
  financialRevenue: z.number().min(0),
  profitBeforeTax: z.number(),
  incomeTax: z.number().min(0),
  netProfit: z.number(),
  accumulatedResult: z.number(),
  
  // EBITDA
  ebitda: z.number(),
})

export const CreateDreDataSchema = DreDataSchema.omit({
  // Campos calculados serão gerados automaticamente
  grossProfit: true,
  operatingProfit: true,
  profitBeforeTax: true,
  netProfit: true,
  accumulatedResult: true,
  ebitda: true,
})

export type DreDataInput = z.infer<typeof CreateDreDataSchema>
export type DreData = z.infer<typeof DreDataSchema>

// Cash Flow schemas
export const CashFlowDataSchema = z.object({
  year: z.number().min(2000).max(2100),
  month: z.number().min(1).max(12).optional(),
  
  // Fluxo de Caixa
  initialAvailability: z.number(),
  operationalInflows: z.number().min(0),
  operationalOutflows: z.number().min(0),
  financialResult: z.number(),
  incomeTax: z.number().min(0),
  netCashFlow: z.number(),
  investments: z.number(),
  periodCashResult: z.number(),
  accumulatedCashFlow: z.number(),
})

export const CreateCashFlowDataSchema = CashFlowDataSchema.omit({
  // Campos calculados serão gerados automaticamente
  netCashFlow: true,
  periodCashResult: true,
  accumulatedCashFlow: true,
})

export type CashFlowDataInput = z.infer<typeof CreateCashFlowDataSchema>
export type CashFlowData = z.infer<typeof CashFlowDataSchema>

// Calculation schemas
export const CalculationParamsSchema = z.object({
  discountRate: z.number().min(0).max(1),
  growthRate: z.number().min(0).max(1),
  initialInvestment: z.number(),
})

export const CalculationResultSchema = z.object({
  npv: z.number().optional(),
  irr: z.number().optional(),
  paybackPeriod: z.number().optional(),
  profitability: z.number().optional(),
  contributionMargin: z.number().optional(),
  breakEvenPoint: z.number().optional(),
  residualValue: z.number().optional(),
  firmValue: z.number().optional(),
})

export type CalculationParams = z.infer<typeof CalculationParamsSchema>
export type CalculationResult = z.infer<typeof CalculationResultSchema>

// API Response schemas
export const ApiResponseSchema = z.object({
  success: z.boolean(),
  data: z.any().optional(),
  error: z.string().optional(),
  message: z.string().optional(),
})

export type ApiResponse<T = any> = {
  success: boolean
  data?: T
  error?: string
  message?: string
}

