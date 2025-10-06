import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  TrendingUp, 
  DollarSign, 
  Users, 
  Target, 
  FileText, 
  Download,
  Eye,
  Copy,
  BarChart3,
  PieChart,
  Activity
} from 'lucide-react'
import { formatCurrency, formatPercentage } from '@/lib/utils'
import { generateCopyPDFReport, calculateCaseMetrics } from '@/lib/pdf-generator-copy'
import { toast } from 'sonner'

interface CaseMetrics {
  period: string
  leadsGenerated: number
  costPerLead: number
  appointments: number
  attendances: number
  closures: number
  totalRevenue: number
  averageTicket: number
  investment: number
  netProfit: number
  roi: number
  attendanceRate: number
  conversionRate: number
  growthRate: number
  notes: string
}

interface CopyReference {
  title: string
  type: 'STATIC_POST' | 'CAROUSEL' | 'VIDEO_SCRIPT' | 'STORY' | 'REEL'
  content: string
  description: string
  targetAudience: string
  tone: string
}

interface GeneratedCopy {
  type: 'STATIC_POST' | 'CAROUSEL' | 'VIDEO_SCRIPT' | 'STORY' | 'REEL'
  title: string
  content: string
  confidence?: number
  status: 'DRAFT' | 'REVIEW' | 'APPROVED' | 'REJECTED'
}

interface Case {
  id: string
  title: string
  description: string
  clinicName: string
  dentistName?: string
  status: 'DRAFT' | 'IN_PROGRESS' | 'COMPLETED' | 'PUBLISHED'
  metrics: CaseMetrics[]
  copyReferences: CopyReference[]
  generatedCopies: GeneratedCopy[]
}

interface CaseDashboardProps {
  case: Case
}

export function CaseDashboard({ case: caseData }: CaseDashboardProps) {
  const [selectedTab, setSelectedTab] = useState('overview')
  
  const { totalRevenue, totalInvestment, averageROI } = calculateCaseMetrics(caseData.metrics)
  
  const totalLeads = caseData.metrics.reduce((sum, m) => sum + m.leadsGenerated, 0)
  const totalAppointments = caseData.metrics.reduce((sum, m) => sum + m.appointments, 0)
  const totalClosures = caseData.metrics.reduce((sum, m) => sum + m.closures, 0)
  const averageAttendanceRate = caseData.metrics.length > 0 
    ? caseData.metrics.reduce((sum, m) => sum + m.attendanceRate, 0) / caseData.metrics.length 
    : 0

  const handleGeneratePDF = () => {
    generateCopyPDFReport({
      caseTitle: caseData.title,
      clinicName: caseData.clinicName,
      dentistName: caseData.dentistName,
      metrics: caseData.metrics,
      copyReferences: caseData.copyReferences,
      generatedCopies: caseData.generatedCopies,
      totalRevenue,
      totalInvestment,
      averageROI
    })

    toast.success('Relatório de copys gerado com sucesso!', {
      description: `${caseData.clinicName} - ${new Date().toLocaleString('pt-BR')}`
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'bg-green-500'
      case 'IN_PROGRESS': return 'bg-blue-500'
      case 'PUBLISHED': return 'bg-purple-500'
      default: return 'bg-gray-500'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'Concluído'
      case 'IN_PROGRESS': return 'Em Andamento'
      case 'PUBLISHED': return 'Publicado'
      default: return 'Rascunho'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header do Case */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 border border-primary/20">
            <FileText className="h-6 w-6 text-primary" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
                {caseData.title}
              </h1>
              <Badge className={`${getStatusColor(caseData.status)} text-white`}>
                {getStatusText(caseData.status)}
              </Badge>
            </div>
            <p className="text-muted-foreground mt-1">
              {caseData.clinicName} {caseData.dentistName && `• Dr(a). ${caseData.dentistName}`}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Eye className="h-4 w-4" />
            Visualizar
          </Button>
          <Button onClick={handleGeneratePDF} className="gap-2">
            <Download className="h-4 w-4" />
            Gerar PDF
          </Button>
        </div>
      </div>

      {/* KPIs Principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Faturamento Total</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalRevenue)}</div>
            <p className="text-xs text-muted-foreground">
              {caseData.metrics.length} períodos
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">ROI Médio</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatPercentage(averageROI)}</div>
            <p className="text-xs text-muted-foreground">
              Retorno sobre investimento
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Leads Gerados</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalLeads.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Total de leads capturados
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Taxa Comparecimento</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatPercentage(averageAttendanceRate)}</div>
            <p className="text-xs text-muted-foreground">
              Média de comparecimentos
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs de Conteúdo */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Visão Geral</TabsTrigger>
          <TabsTrigger value="metrics">Métricas</TabsTrigger>
          <TabsTrigger value="references">Referências</TabsTrigger>
          <TabsTrigger value="generated">Copys Geradas</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {/* Resumo do Case */}
          <Card>
            <CardHeader>
              <CardTitle>Resumo do Case</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                {caseData.description || 'Nenhuma descrição disponível para este case.'}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-primary/5 rounded-lg">
                  <div className="text-2xl font-bold text-primary">{caseData.metrics.length}</div>
                  <div className="text-sm text-muted-foreground">Períodos de Métricas</div>
                </div>
                <div className="text-center p-4 bg-orange-500/5 rounded-lg">
                  <div className="text-2xl font-bold text-orange-500">{caseData.copyReferences.length}</div>
                  <div className="text-sm text-muted-foreground">Referências de Copy</div>
                </div>
                <div className="text-center p-4 bg-green-500/5 rounded-lg">
                  <div className="text-2xl font-bold text-green-500">{caseData.generatedCopies.length}</div>
                  <div className="text-sm text-muted-foreground">Copys Geradas</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Gráfico de Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Performance por Período
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {caseData.metrics.map((metric, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-semibold">{metric.period}</h4>
                      <p className="text-sm text-muted-foreground">
                        {metric.leadsGenerated} leads • {metric.closures} fechamentos
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold">{formatCurrency(metric.totalRevenue)}</div>
                      <div className="text-sm text-green-600">ROI: {formatPercentage(metric.roi)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="metrics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5" />
                Métricas Detalhadas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {caseData.metrics.map((metric, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <h3 className="font-semibold text-lg mb-4">{metric.period}</h3>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary">{metric.leadsGenerated}</div>
                        <div className="text-xs text-muted-foreground">Leads</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-500">{metric.appointments}</div>
                        <div className="text-xs text-muted-foreground">Agendamentos</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-500">{metric.closures}</div>
                        <div className="text-xs text-muted-foreground">Fechamentos</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-orange-500">{formatPercentage(metric.roi)}</div>
                        <div className="text-xs text-muted-foreground">ROI</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold mb-2">Financeiro</h4>
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span>Faturamento:</span>
                            <span className="font-semibold">{formatCurrency(metric.totalRevenue)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Investimento:</span>
                            <span className="font-semibold">{formatCurrency(metric.investment)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Ticket Médio:</span>
                            <span className="font-semibold">{formatCurrency(metric.averageTicket)}</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Performance</h4>
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span>Taxa Comparecimento:</span>
                            <span className="font-semibold">{formatPercentage(metric.attendanceRate)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Taxa Conversão:</span>
                            <span className="font-semibold">{formatPercentage(metric.conversionRate)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Custo por Lead:</span>
                            <span className="font-semibold">{formatCurrency(metric.costPerLead)}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {metric.notes && (
                      <div className="mt-4 p-3 bg-muted rounded-lg">
                        <h4 className="font-semibold mb-1">Observações:</h4>
                        <p className="text-sm text-muted-foreground">{metric.notes}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="references" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Copy className="h-5 w-5" />
                Referências de Copy
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {caseData.copyReferences.map((ref, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold">{ref.title}</h3>
                      <Badge variant="outline">{ref.type}</Badge>
                    </div>
                    
                    <div className="mb-3">
                      <h4 className="text-sm font-semibold text-muted-foreground mb-1">Conteúdo:</h4>
                      <div className="bg-muted p-3 rounded-lg text-sm whitespace-pre-wrap">
                        {ref.content}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-semibold">Público-Alvo:</span> {ref.targetAudience}
                      </div>
                      <div>
                        <span className="font-semibold">Tom:</span> {ref.tone}
                      </div>
                    </div>

                    {ref.description && (
                      <div className="mt-3">
                        <h4 className="text-sm font-semibold text-muted-foreground mb-1">Contexto:</h4>
                        <p className="text-sm text-muted-foreground">{ref.description}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="generated" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Copys Geradas pela IA
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {caseData.generatedCopies.map((copy, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold">{copy.title}</h3>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{copy.type}</Badge>
                        {copy.confidence && (
                          <Badge variant="secondary">
                            {formatPercentage(copy.confidence * 100)} confiança
                          </Badge>
                        )}
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <h4 className="text-sm font-semibold text-muted-foreground mb-1">Copy Gerada:</h4>
                      <div className="bg-muted p-3 rounded-lg text-sm whitespace-pre-wrap">
                        {copy.content}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
