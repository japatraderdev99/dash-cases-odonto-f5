import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { KpiGrid } from "./kpi-card"
import { formatCurrency, formatPercentage } from "@/lib/utils"
import { useState } from "react"

interface ViabilityAnalysisProps {
  projectId: string
  onCalculate: (params: {
    discountRate: number
    growthRate: number
    initialInvestment: number
  }) => void
  calculation?: {
    npv: number
    irr: number
    paybackPeriod: number
    residualValue: number
    firmValue: number
    discountRate: number
    growthRate: number
  }
  isLoading?: boolean
}

export function ViabilityAnalysis({
  projectId,
  onCalculate,
  calculation,
  isLoading
}: ViabilityAnalysisProps) {
  const [params, setParams] = useState({
    discountRate: 22.23, // Taxa padrão do exemplo
    growthRate: 0,
    initialInvestment: 1000000
  })

  const handleCalculate = () => {
    onCalculate({
      discountRate: params.discountRate / 100, // Converter para decimal
      growthRate: params.growthRate / 100,
      initialInvestment: params.initialInvestment
    })
  }

  const kpis = calculation ? [
    {
      title: "NPV",
      value: calculation.npv,
      type: 'currency' as const,
      description: "Valor Presente Líquido"
    },
    {
      title: "IRR",
      value: calculation.irr,
      type: 'percentage' as const,
      description: "Taxa Interna de Retorno"
    },
    {
      title: "Payback",
      value: calculation.paybackPeriod,
      type: 'number' as const,
      description: "Período de Retorno (anos)"
    },
    {
      title: "Valor da Empresa",
      value: calculation.firmValue,
      type: 'currency' as const,
      description: "Valor Total da Empresa"
    }
  ] : []

  return (
    <div className="space-y-6">
      {/* Parâmetros de Cálculo */}
      <Card>
        <CardHeader>
          <CardTitle>Parâmetros para Análise de Viabilidade</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="discountRate">Taxa de Desconto (%)</Label>
              <Input
                id="discountRate"
                type="number"
                step="0.01"
                value={params.discountRate}
                onChange={(e) => setParams({
                  ...params,
                  discountRate: Number(e.target.value)
                })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="growthRate">Taxa de Crescimento (%)</Label>
              <Input
                id="growthRate"
                type="number"
                step="0.01"
                value={params.growthRate}
                onChange={(e) => setParams({
                  ...params,
                  growthRate: Number(e.target.value)
                })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="initialInvestment">Investimento Inicial (R$)</Label>
              <Input
                id="initialInvestment"
                type="number"
                step="0.01"
                value={params.initialInvestment}
                onChange={(e) => setParams({
                  ...params,
                  initialInvestment: Number(e.target.value)
                })}
              />
            </div>
          </div>
          <Button 
            onClick={handleCalculate} 
            disabled={isLoading}
            className="w-full"
          >
            {isLoading ? 'Calculando...' : 'Calcular Análise de Viabilidade'}
          </Button>
        </CardContent>
      </Card>

      {/* Resultados */}
      {calculation && (
        <>
          <KpiGrid kpis={kpis} />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Valor Residual */}
            <Card>
              <CardHeader>
                <CardTitle>Valor Residual</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between">
                  <span>Taxa de Desconto:</span>
                  <span className="font-medium">{formatPercentage(calculation.discountRate)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Taxa de Crescimento:</span>
                  <span className="font-medium">{formatPercentage(calculation.growthRate)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Valor da Perpetuidade:</span>
                  <span className="font-medium">{formatCurrency(calculation.residualValue)}</span>
                </div>
              </CardContent>
            </Card>

            {/* Resumo da Análise */}
            <Card>
              <CardHeader>
                <CardTitle>Resumo da Análise</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between">
                  <span>NPV do Fluxo de Caixa:</span>
                  <span className="font-medium">{formatCurrency(calculation.npv)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Valor Residual:</span>
                  <span className="font-medium">{formatCurrency(calculation.residualValue)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold">
                  <span>Valor da Empresa:</span>
                  <span>{formatCurrency(calculation.firmValue)}</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recomendações */}
          <Card>
            <CardHeader>
              <CardTitle>Recomendações</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {calculation.npv > 0 && (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <h4 className="font-semibold text-green-800">✅ Projeto Viável</h4>
                    <p className="text-green-700">
                      O NPV positivo de {formatCurrency(calculation.npv)} indica que o projeto 
                      é financeiramente viável e deve gerar retorno superior ao custo de capital.
                    </p>
                  </div>
                )}
                
                {calculation.irr > 20 && (
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <h4 className="font-semibold text-blue-800">📈 Excelente Retorno</h4>
                    <p className="text-blue-700">
                      IRR de {formatPercentage(calculation.irr)} indica um excelente retorno 
                      sobre o investimento.
                    </p>
                  </div>
                )}
                
                {calculation.paybackPeriod < 3 && (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <h4 className="font-semibold text-green-800">⚡ Recuperação Rápida</h4>
                    <p className="text-green-700">
                      Payback de {calculation.paybackPeriod.toFixed(2)} anos indica 
                      recuperação rápida do investimento.
                    </p>
                  </div>
                )}
                
                {calculation.npv <= 0 && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                    <h4 className="font-semibold text-red-800">⚠️ Projeto Não Viável</h4>
                    <p className="text-red-700">
                      O NPV negativo de {formatCurrency(calculation.npv)} indica que o projeto 
                      pode não ser financeiramente viável.
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
