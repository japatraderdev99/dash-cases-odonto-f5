import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Bot, 
  Sparkles, 
  Copy, 
  Download, 
  RefreshCw,
  CheckCircle,
  AlertCircle,
  Loader2
} from 'lucide-react'
import { toast } from 'sonner'

interface CopyReference {
  title: string
  type: 'STATIC_POST' | 'CAROUSEL' | 'VIDEO_SCRIPT' | 'STORY' | 'REEL'
  content: string
  description: string
  targetAudience: string
  tone: string
}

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

interface GeneratedCopy {
  type: 'STATIC_POST' | 'CAROUSEL' | 'VIDEO_SCRIPT' | 'STORY' | 'REEL'
  title: string
  content: string
  confidence: number
  status: 'DRAFT' | 'REVIEW' | 'APPROVED' | 'REJECTED'
}

interface AICopyGeneratorProps {
  copyReferences: CopyReference[]
  metrics: CaseMetrics[]
  clinicName: string
  onCopyGenerated: (copy: GeneratedCopy) => void
}

export function AICopyGenerator({ copyReferences, metrics, clinicName, onCopyGenerated }: AICopyGeneratorProps) {
  const [selectedType, setSelectedType] = useState<'STATIC_POST' | 'CAROUSEL' | 'VIDEO_SCRIPT' | 'STORY' | 'REEL'>('STATIC_POST')
  const [customPrompt, setCustomPrompt] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedCopy, setGeneratedCopy] = useState<GeneratedCopy | null>(null)

  // Simular geração de copy baseada nas referências e métricas
  const generateCopy = async () => {
    setIsGenerating(true)
    
    try {
      // Simular delay da IA
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Lógica de geração baseada no tipo e referências
      const copy = generateCopyBasedOnType(selectedType, copyReferences, metrics, clinicName, customPrompt)
      
      setGeneratedCopy(copy)
      onCopyGenerated(copy)
      
      toast.success('Copy gerada com sucesso!', {
        description: `${copy.type} - Confiança: ${(copy.confidence * 100).toFixed(0)}%`
      })
    } catch (error) {
      toast.error('Erro ao gerar copy')
    } finally {
      setIsGenerating(false)
    }
  }

  const generateCopyBasedOnType = (
    type: string, 
    references: CopyReference[], 
    metrics: CaseMetrics[], 
    clinic: string,
    customPrompt: string
  ): GeneratedCopy => {
    const relevantReferences = references.filter(ref => ref.type === type)
    const latestMetrics = metrics[metrics.length - 1]
    
    // Calcular confiança baseada na quantidade de referências
    const confidence = Math.min(0.95, 0.6 + (relevantReferences.length * 0.1))
    
    let content = ''
    
    switch (type) {
      case 'STATIC_POST':
        content = generateStaticPost(relevantReferences, latestMetrics, clinic, customPrompt)
        break
      case 'CAROUSEL':
        content = generateCarousel(relevantReferences, metrics, clinic, customPrompt)
        break
      case 'VIDEO_SCRIPT':
        content = generateVideoScript(relevantReferences, latestMetrics, clinic, customPrompt)
        break
      case 'STORY':
        content = generateStory(relevantReferences, latestMetrics, clinic, customPrompt)
        break
      case 'REEL':
        content = generateReel(relevantReferences, latestMetrics, clinic, customPrompt)
        break
    }
    
    return {
      type: type as any,
      title: `${type.replace('_', ' ')} - ${clinic}`,
      content,
      confidence,
      status: 'DRAFT'
    }
  }

  const generateStaticPost = (references: CopyReference[], metrics: CaseMetrics, clinic: string, customPrompt: string): string => {
    const totalRevenue = metrics.totalRevenue
    const roi = metrics.roi
    const period = metrics.period
    
    return `DA IMPREVISIBILIDADE PARA R$${(totalRevenue / 1000).toFixed(0)} MIL EM ${period.toUpperCase()}

A transformação de uma clínica odontológica que começou a escalar com estratégia.

✅ R$${(totalRevenue / 1000).toFixed(0)}.000 faturados
✅ ROI de ${roi.toFixed(0)}%
✅ Estratégia comprovada

ESSA É UMA TRANSFORMAÇÃO QUE APENAS UM ECOSSISTEMA ESPECIALISTA EM CLÍNICAS ODONTOLÓGICAS PODE ENTREGAR.

VAI FICAR DE FORA?`
  }

  const generateCarousel = (references: CopyReference[], metrics: CaseMetrics[], clinic: string, customPrompt: string): string => {
    const latestMetrics = metrics[metrics.length - 1]
    const previousMetrics = metrics[metrics.length - 2]
    
    return `RELATÓRIO DE DESEMPENHO - ${latestMetrics.period.toUpperCase()}

✅ Leads Gerados: ${latestMetrics.leadsGenerated}
💲 Custo Médio por Lead: R$${latestMetrics.costPerLead.toFixed(2)}
🗓️ Agendamentos: ${latestMetrics.appointments}
👤 Comparecimentos: ${latestMetrics.attendances}
❌ Fechamentos: ${latestMetrics.closures}
💰 Faturamento Total: R$${latestMetrics.totalRevenue.toLocaleString('pt-BR')}

Resumo Geral: ${latestMetrics.notes || 'Performance sólida com crescimento consistente.'}

${previousMetrics ? `Destaque: crescimento de ${((latestMetrics.totalRevenue - previousMetrics.totalRevenue) / previousMetrics.totalRevenue * 100).toFixed(1)}% no faturamento.` : ''}`
  }

  const generateVideoScript = (references: CopyReference[], metrics: CaseMetrics, clinic: string, customPrompt: string): string => {
    const totalRevenue = metrics.totalRevenue
    const roi = metrics.roi
    
    return `ROTEIRO DE VÍDEO - CASE DE SUCESSO F5

[0-5s] HOOK: "Há 3 meses, essa clínica faturava R$${(totalRevenue * 0.3 / 1000).toFixed(0)}k. Hoje, R$${(totalRevenue / 1000).toFixed(0)}k com ROI de ${roi.toFixed(0)}%."

[5-15s] PROBLEMA: "Marketing sem retorno, leads desqualificados, faturamento imprevisível."

[15-30s] PROCESSO: "Definição de cliente ideal, reestruturação de campanhas, integração de CRM."

[30-45s] RESULTADOS: "ROI de ${roi.toFixed(0)}%, ticket médio otimizado, taxa de comparecimento ${metrics.attendanceRate.toFixed(0)}%."

[45-60s] CTA: "Essa transformação só é possível com um ecossistema especialista em clínicas odontológicas. Vai ficar de fora?"`
  }

  const generateStory = (references: CopyReference[], metrics: CaseMetrics, clinic: string, customPrompt: string): string => {
    return `📊 RESULTADO APÓS ${metrics.period.toUpperCase()}

✅ R$${(metrics.totalRevenue / 1000).toFixed(0)}.000 faturados
✅ ROI de ${metrics.roi.toFixed(0)}%
✅ ${metrics.closures} fechamentos

INVESTIMENTO: R$${metrics.investment.toLocaleString('pt-BR')}
LUCRO LÍQUIDO: R$${metrics.netProfit.toLocaleString('pt-BR')}

Apenas um ecossistema especialista pode entregar essa transformação. 🚀`
  }

  const generateReel = (references: CopyReference[], metrics: CaseMetrics, clinic: string, customPrompt: string): string => {
    return `🎬 REEL - TRANSFORMAÇÃO ${clinic.toUpperCase()}

[0-3s] ANTES: "Marketing sem retorno"
[3-6s] PROCESSO: "Estratégia F5 implementada"
[6-9s] DEPOIS: "R$${(metrics.totalRevenue / 1000).toFixed(0)}k faturados"
[9-12s] RESULTADO: "ROI ${metrics.roi.toFixed(0)}%"
[12-15s] CTA: "Vai ficar de fora?"

#F5Estrategia #Odontologia #MarketingDigital #ROI`
  }

  const copyToClipboard = () => {
    if (generatedCopy) {
      navigator.clipboard.writeText(generatedCopy.content)
      toast.success('Copy copiada para a área de transferência!')
    }
  }

  const downloadCopy = () => {
    if (generatedCopy) {
      const blob = new Blob([generatedCopy.content], { type: 'text/plain' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${generatedCopy.title.replace(/\s+/g, '_')}.txt`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
      
      toast.success('Copy baixada com sucesso!')
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-5 w-5" />
            Gerador de Copy com IA
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Tipo de Copy</label>
              <Select value={selectedType} onValueChange={(value: any) => setSelectedType(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="STATIC_POST">Post Estático</SelectItem>
                  <SelectItem value="CAROUSEL">Carrossel</SelectItem>
                  <SelectItem value="VIDEO_SCRIPT">Roteiro de Vídeo</SelectItem>
                  <SelectItem value="STORY">Story</SelectItem>
                  <SelectItem value="REEL">Reel</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Referências Disponíveis</label>
              <div className="text-sm text-muted-foreground">
                {copyReferences.filter(ref => ref.type === selectedType).length} referências para {selectedType.replace('_', ' ')}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Prompt Personalizado (Opcional)</label>
            <Textarea
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              placeholder="Adicione instruções específicas para a geração da copy..."
              rows={3}
            />
          </div>

          <Button 
            onClick={generateCopy} 
            disabled={isGenerating || copyReferences.length === 0}
            className="w-full gap-2"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Gerando Copy...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Gerar Copy com IA
              </>
            )}
          </Button>

          {copyReferences.length === 0 && (
            <div className="flex items-center gap-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <AlertCircle className="h-4 w-4 text-yellow-600" />
              <span className="text-sm text-yellow-800">
                Adicione referências de copy para melhorar a geração
              </span>
            </div>
          )}
        </CardContent>
      </Card>

      {generatedCopy && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                Copy Gerada
              </CardTitle>
              <div className="flex items-center gap-2">
                <Badge variant="outline">{generatedCopy.type.replace('_', ' ')}</Badge>
                <Badge variant="secondary">
                  {(generatedCopy.confidence * 100).toFixed(0)}% confiança
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-muted p-4 rounded-lg">
              <pre className="whitespace-pre-wrap text-sm">{generatedCopy.content}</pre>
            </div>
            
            <div className="flex items-center gap-2">
              <Button onClick={copyToClipboard} variant="outline" size="sm" className="gap-2">
                <Copy className="h-4 w-4" />
                Copiar
              </Button>
              <Button onClick={downloadCopy} variant="outline" size="sm" className="gap-2">
                <Download className="h-4 w-4" />
                Baixar
              </Button>
              <Button onClick={generateCopy} variant="outline" size="sm" className="gap-2">
                <RefreshCw className="h-4 w-4" />
                Regenerar
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
