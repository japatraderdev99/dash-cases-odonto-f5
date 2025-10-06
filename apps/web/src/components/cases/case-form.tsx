import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Plus, Trash2, Save, FileText } from 'lucide-react'
import { toast } from 'sonner'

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

interface CaseFormProps {
  onSubmit: (data: CaseFormData) => void
  isLoading?: boolean
}

export function CaseForm({ onSubmit, isLoading = false }: CaseFormProps) {
  const [activeTab, setActiveTab] = useState('basic')
  
  const { register, handleSubmit, control, setValue, watch, formState: { errors } } = useForm<CaseFormData>({
    defaultValues: {
      title: '',
      description: '',
      clinicName: '',
      dentistName: '',
      metrics: [],
      copyReferences: []
    }
  })

  const watchedMetrics = watch('metrics')
  const watchedCopyReferences = watch('copyReferences')

  const addMetric = () => {
    const newMetrics = [...watchedMetrics, {
      period: '',
      month: undefined,
      year: undefined,
      leadsGenerated: 0,
      costPerLead: 0,
      appointments: 0,
      attendances: 0,
      closures: 0,
      totalRevenue: 0,
      averageTicket: 0,
      investment: 0,
      netProfit: 0,
      roi: 0,
      attendanceRate: 0,
      conversionRate: 0,
      growthRate: 0,
      notes: ''
    }]
    setValue('metrics', newMetrics)
  }

  const removeMetric = (index: number) => {
    const newMetrics = watchedMetrics.filter((_, i) => i !== index)
    setValue('metrics', newMetrics)
  }

  const addCopyReference = () => {
    const newReferences = [...watchedCopyReferences, {
      title: '',
      type: 'STATIC_POST' as const,
      content: '',
      description: '',
      targetAudience: '',
      tone: ''
    }]
    setValue('copyReferences', newReferences)
  }

  const removeCopyReference = (index: number) => {
    const newReferences = watchedCopyReferences.filter((_, i) => i !== index)
    setValue('copyReferences', newReferences)
  }

  const onFormSubmit = (data: CaseFormData) => {
    if (data.metrics.length === 0) {
      toast.error('Adicione pelo menos uma métrica')
      return
    }
    onSubmit(data)
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="basic">Informações Básicas</TabsTrigger>
          <TabsTrigger value="metrics">Métricas</TabsTrigger>
          <TabsTrigger value="references">Referências de Copy</TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Informações do Case
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Título do Case *</Label>
                  <Input
                    id="title"
                    {...register('title', { required: 'Título é obrigatório' })}
                    placeholder="Ex: Transformação Clínica - 3 Meses"
                  />
                  {errors.title && (
                    <p className="text-sm text-red-500">{errors.title.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="clinicName">Nome da Clínica *</Label>
                  <Input
                    id="clinicName"
                    {...register('clinicName', { required: 'Nome da clínica é obrigatório' })}
                    placeholder="Ex: Clínica Sorriso Perfeito"
                  />
                  {errors.clinicName && (
                    <p className="text-sm text-red-500">{errors.clinicName.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="dentistName">Nome do Dentista</Label>
                <Input
                  id="dentistName"
                  {...register('dentistName')}
                  placeholder="Ex: Dr. João Silva"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descrição do Case</Label>
                <Textarea
                  id="description"
                  {...register('description')}
                  placeholder="Descreva o contexto e objetivos do case..."
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="metrics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Métricas de Performance</span>
                <Button type="button" onClick={addMetric} size="sm" className="gap-2">
                  <Plus className="h-4 w-4" />
                  Adicionar Métrica
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {watchedMetrics.map((_, index) => (
                <Card key={index} className="border-dashed">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">Métrica {index + 1}</CardTitle>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeMetric(index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label>Período *</Label>
                        <Input
                          {...register(`metrics.${index}.period`, { required: true })}
                          placeholder="Ex: Mês 1 - Abril"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Mês</Label>
                        <Input
                          type="number"
                          {...register(`metrics.${index}.month`, { valueAsNumber: true })}
                          placeholder="4"
                          min="1"
                          max="12"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Ano</Label>
                        <Input
                          type="number"
                          {...register(`metrics.${index}.year`, { valueAsNumber: true })}
                          placeholder="2024"
                          min="2020"
                          max="2030"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="space-y-2">
                        <Label>Leads Gerados</Label>
                        <Input
                          type="number"
                          {...register(`metrics.${index}.leadsGenerated`, { valueAsNumber: true })}
                          placeholder="82"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Custo por Lead (R$)</Label>
                        <Input
                          type="number"
                          step="0.01"
                          {...register(`metrics.${index}.costPerLead`, { valueAsNumber: true })}
                          placeholder="85.70"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Agendamentos</Label>
                        <Input
                          type="number"
                          {...register(`metrics.${index}.appointments`, { valueAsNumber: true })}
                          placeholder="18"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Comparecimentos</Label>
                        <Input
                          type="number"
                          {...register(`metrics.${index}.attendances`, { valueAsNumber: true })}
                          placeholder="12"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="space-y-2">
                        <Label>Fechamentos</Label>
                        <Input
                          type="number"
                          {...register(`metrics.${index}.closures`, { valueAsNumber: true })}
                          placeholder="4"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Faturamento Total (R$)</Label>
                        <Input
                          type="number"
                          step="0.01"
                          {...register(`metrics.${index}.totalRevenue`, { valueAsNumber: true })}
                          placeholder="78700.00"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Ticket Médio (R$)</Label>
                        <Input
                          type="number"
                          step="0.01"
                          {...register(`metrics.${index}.averageTicket`, { valueAsNumber: true })}
                          placeholder="19675.00"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Investimento (R$)</Label>
                        <Input
                          type="number"
                          step="0.01"
                          {...register(`metrics.${index}.investment`, { valueAsNumber: true })}
                          placeholder="7027.00"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="space-y-2">
                        <Label>Lucro Líquido (R$)</Label>
                        <Input
                          type="number"
                          step="0.01"
                          {...register(`metrics.${index}.netProfit`, { valueAsNumber: true })}
                          placeholder="71673.00"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>ROI (%)</Label>
                        <Input
                          type="number"
                          step="0.01"
                          {...register(`metrics.${index}.roi`, { valueAsNumber: true })}
                          placeholder="1021.00"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Taxa Comparecimento (%)</Label>
                        <Input
                          type="number"
                          step="0.01"
                          {...register(`metrics.${index}.attendanceRate`, { valueAsNumber: true })}
                          placeholder="67.00"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Taxa Conversão (%)</Label>
                        <Input
                          type="number"
                          step="0.01"
                          {...register(`metrics.${index}.conversionRate`, { valueAsNumber: true })}
                          placeholder="33.33"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Observações</Label>
                      <Textarea
                        {...register(`metrics.${index}.notes`)}
                        placeholder="Observações sobre este período..."
                        rows={2}
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}

              {watchedMetrics.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <p>Nenhuma métrica adicionada ainda.</p>
                  <p className="text-sm">Clique em "Adicionar Métrica" para começar.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="references" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Referências de Copy</span>
                <Button type="button" onClick={addCopyReference} size="sm" className="gap-2">
                  <Plus className="h-4 w-4" />
                  Adicionar Referência
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {watchedCopyReferences.map((_, index) => (
                <Card key={index} className="border-dashed">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">Referência {index + 1}</CardTitle>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeCopyReference(index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Título da Referência *</Label>
                        <Input
                          {...register(`copyReferences.${index}.title`, { required: true })}
                          placeholder="Ex: Post de Transformação"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Tipo de Copy *</Label>
                        <Select
                          onValueChange={(value) => setValue(`copyReferences.${index}.type`, value as any)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione o tipo" />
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
                    </div>

                    <div className="space-y-2">
                      <Label>Conteúdo da Copy *</Label>
                      <Textarea
                        {...register(`copyReferences.${index}.content`, { required: true })}
                        placeholder="Cole aqui o conteúdo da copy de referência..."
                        rows={6}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Descrição/Contexto</Label>
                      <Textarea
                        {...register(`copyReferences.${index}.description`)}
                        placeholder="Descreva o contexto e objetivo desta copy..."
                        rows={3}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Público-Alvo</Label>
                        <Input
                          {...register(`copyReferences.${index}.targetAudience`)}
                          placeholder="Ex: Executivos dentistas donos de clínicas"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Tom da Comunicação</Label>
                        <Input
                          {...register(`copyReferences.${index}.tone`)}
                          placeholder="Ex: Transformacional, com foco em resultados"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {watchedCopyReferences.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <p>Nenhuma referência de copy adicionada ainda.</p>
                  <p className="text-sm">Clique em "Adicionar Referência" para começar.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end gap-4">
        <Button type="button" variant="outline">
          Cancelar
        </Button>
        <Button type="submit" disabled={isLoading} className="gap-2">
          <Save className="h-4 w-4" />
          {isLoading ? 'Salvando...' : 'Salvar Case'}
        </Button>
      </div>
    </form>
  )
}
