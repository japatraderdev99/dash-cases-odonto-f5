import { useState, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { formatCurrency, formatPercentage } from '@/lib/utils'
import { Plus, TrendingUp, DollarSign, PieChart, Activity, Zap, FileDown, Users, Target, FileText, Copy } from 'lucide-react'
import { CaseDashboard } from '@/components/cases/case-dashboard'
import { mockCase, mockCaseMetrics, mockCopyReferences, mockGeneratedCopies, mockDashboardData } from '@/data/mock-cases'
import { toast } from 'sonner'

interface Case {
  id: string
  title: string
  description: string
  clinicName: string
  dentistName?: string
  status: 'DRAFT' | 'IN_PROGRESS' | 'COMPLETED' | 'PUBLISHED'
  metrics: any[]
  copyReferences: any[]
  generatedCopies: any[]
  _count: {
    metrics: number
    copyReferences: number
    generatedCopies: number
  }
}

export default function Dashboard() {
  const [selectedCase, setSelectedCase] = useState<string | null>(null)

  // Buscar cases (usando dados mockados para demonstração)
  const { data: cases, isLoading: casesLoading } = useQuery({
    queryKey: ['cases'],
    queryFn: async () => {
      // Usando dados mockados para demonstração
      const mockCaseWithData = {
        ...mockCase,
        metrics: mockCaseMetrics,
        copyReferences: mockCopyReferences,
        generatedCopies: mockGeneratedCopies
      }
      return [mockCaseWithData] as Case[]
    }
  })

  // Auto-selecionar o primeiro case
  useEffect(() => {
    if (cases && cases.length > 0 && !selectedCase) {
      setSelectedCase(cases[0].id)
    }
  }, [cases, selectedCase])

  if (casesLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Carregando cases...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 border border-primary/20">
            <Activity className="h-6 w-6 text-primary" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
                Dashboard de Cases
              </h1>
              <Badge variant="success" className="animate-pulse">
                <Zap className="h-3 w-3 mr-1" />
                Live
              </Badge>
            </div>
            <p className="text-muted-foreground mt-1">
              Gestão de cases e geração de copys para F5 Estratégia
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Plus className="h-4 w-4" />
            Novo Case
          </Button>
        </div>
      </div>

      {/* KPIs Gerais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Cases</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockDashboardData.totalCases}</div>
            <p className="text-xs text-muted-foreground">
              Cases cadastrados
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Faturamento Total</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(mockDashboardData.totalRevenue)}</div>
            <p className="text-xs text-muted-foreground">
              Soma de todos os cases
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">ROI Médio</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatPercentage(mockDashboardData.averageROI)}</div>
            <p className="text-xs text-muted-foreground">
              Retorno médio dos cases
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Leads Gerados</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockDashboardData.totalLeads.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Total de leads capturados
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Seleção de Case */}
      {cases && cases.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Selecionar Case</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {cases.map((caseItem) => (
                <div
                  key={caseItem.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedCase === caseItem.id
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:bg-muted/50'
                  }`}
                  onClick={() => setSelectedCase(caseItem.id)}
                >
                  <h3 className="font-semibold">{caseItem.title}</h3>
                  <p className="text-sm text-muted-foreground">{caseItem.clinicName}</p>
                  <div className="mt-2 text-xs text-muted-foreground">
                    Métricas: {caseItem._count.metrics} | Referências: {caseItem._count.copyReferences} | Copys: {caseItem._count.generatedCopies}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Dashboard do Case Selecionado */}
      {selectedCase && cases && (
        <CaseDashboard case={cases.find(c => c.id === selectedCase)!} />
      )}

      {/* Estado vazio */}
      {cases && cases.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <div className="mx-auto w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-4">
              <FileText className="w-12 h-12 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Nenhum case encontrado</h3>
            <p className="text-muted-foreground mb-4">
              Comece criando seu primeiro case de sucesso
            </p>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Criar Case
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
