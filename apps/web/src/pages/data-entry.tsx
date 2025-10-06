import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CaseForm } from '@/components/cases/case-form'
import { FileText, Database, TrendingUp } from 'lucide-react'
import { toast } from 'sonner'
import api from '@/lib/api'

interface CaseFormData {
  title: string
  description: string
  clinicName: string
  dentistName: string
  metrics: Array<{
    period: string
    month?: number
    year?: number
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
  }>
  copyReferences: Array<{
    title: string
    type: 'STATIC_POST' | 'CAROUSEL' | 'VIDEO_SCRIPT' | 'STORY' | 'REEL'
    content: string
    description: string
    targetAudience: string
    tone: string
  }>
}

export default function DataEntry() {
  const queryClient = useQueryClient()

  // Mutação para salvar case
  const saveCaseMutation = useMutation({
    mutationFn: async (data: CaseFormData) => {
      // Simulando chamada para API - em produção seria uma chamada real
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({ success: true, id: 'case-' + Date.now() })
        }, 1000)
      })
    },
    onSuccess: () => {
      toast.success('Case salvo com sucesso!')
      queryClient.invalidateQueries({ queryKey: ['cases'] })
    },
    onError: (error: any) => {
      toast.error('Erro ao salvar case')
    }
  })

  const handleCaseSubmit = (data: CaseFormData) => {
    saveCaseMutation.mutate(data)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 border border-primary/20">
          <Database className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
            Formulário de Coleta de Case
          </h1>
          <p className="text-muted-foreground mt-1">
            Colete dados de cases de sucesso para gerar copys de marketing
          </p>
        </div>
      </div>

      {/* Informações sobre o formulário */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Sobre este Formulário
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground">
            Este formulário foi desenvolvido para coletar dados de cases de sucesso da F5 Estratégia de Odontologia. 
            Com essas informações, nosso sistema de IA poderá gerar copys personalizadas para diferentes formatos de marketing.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 p-3 bg-primary/5 rounded-lg">
              <TrendingUp className="h-5 w-5 text-primary" />
              <div>
                <h4 className="font-semibold">Métricas de Performance</h4>
                <p className="text-sm text-muted-foreground">Leads, conversões, ROI</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-orange-500/5 rounded-lg">
              <FileText className="h-5 w-5 text-orange-500" />
              <div>
                <h4 className="font-semibold">Referências de Copy</h4>
                <p className="text-sm text-muted-foreground">Posts, carrosséis, roteiros</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-green-500/5 rounded-lg">
              <Database className="h-5 w-5 text-green-500" />
              <div>
                <h4 className="font-semibold">Geração Automática</h4>
                <p className="text-sm text-muted-foreground">IA analisa e cria copys</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Formulário de Case */}
      <CaseForm 
        onSubmit={handleCaseSubmit}
        isLoading={saveCaseMutation.isPending}
      />

      {/* Instruções */}
      <Card>
        <CardHeader>
          <CardTitle>Instruções para Preenchimento</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-semibold mb-2">📊 Métricas de Performance</h4>
            <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
              <li>Preencha os dados de cada período (mês) do case</li>
              <li>Use valores reais e precisos para melhor geração de copy</li>
              <li>Inclua observações sobre o contexto de cada período</li>
              <li>O ROI será calculado automaticamente se não informado</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-2">📝 Referências de Copy</h4>
            <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
              <li>Cole copys que funcionaram bem para este case</li>
              <li>Inclua diferentes formatos: posts, carrosséis, roteiros de vídeo</li>
              <li>Descreva o público-alvo e tom de cada copy</li>
              <li>Quanto mais referências, melhor será a geração de novas copys</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-2">🤖 Geração de Copy</h4>
            <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
              <li>Nossa IA analisará as referências e métricas fornecidas</li>
              <li>Gerará copys personalizadas para diferentes formatos</li>
              <li>Mantendo o tom, storytelling e foco em métricas</li>
              <li>Adaptando para o público-alvo: executivos dentistas donos de clínicas</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
