import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const cashFlowFormSchema = z.object({
  year: z.number().min(2000).max(2100),
  month: z.number().min(1).max(12).optional(),
  
  // Fluxo de Caixa
  initialAvailability: z.number(),
  operationalInflows: z.number().min(0),
  operationalOutflows: z.number().min(0),
  financialResult: z.number(),
  incomeTax: z.number().min(0),
  investments: z.number(),
})

type CashFlowFormData = z.infer<typeof cashFlowFormSchema>

interface CashFlowFormProps {
  onSubmit: (data: CashFlowFormData) => void
  initialData?: Partial<CashFlowFormData>
  isLoading?: boolean
}

export function CashFlowForm({ onSubmit, initialData, isLoading }: CashFlowFormProps) {
  const form = useForm<CashFlowFormData>({
    resolver: zodResolver(cashFlowFormSchema),
    defaultValues: {
      year: new Date().getFullYear(),
      month: undefined,
      initialAvailability: 0,
      operationalInflows: 0,
      operationalOutflows: 0,
      financialResult: 0,
      incomeTax: 0,
      investments: 0,
      ...initialData,
    },
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Dados de Fluxo de Caixa</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Período */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="year"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Ano</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        {...field}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="month"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mês (opcional)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min="1"
                        max="12"
                        {...field}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Disponibilidade */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Disponibilidade</h3>
              <FormField
                control={form.control}
                name="initialAvailability"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Disponibilidade Inicial (R$)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.01"
                        {...field}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Fluxos Operacionais */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Fluxos Operacionais</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="operationalInflows"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Entradas Operacionais (R$)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          step="0.01"
                          {...field}
                          onChange={(e) => field.onChange(Number(e.target.value))}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="operationalOutflows"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Saídas Operacionais (R$)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          step="0.01"
                          {...field}
                          onChange={(e) => field.onChange(Number(e.target.value))}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* Resultado Financeiro e Impostos */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Resultado Financeiro e Impostos</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="financialResult"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Resultado Financeiro (R$)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          step="0.01"
                          {...field}
                          onChange={(e) => field.onChange(Number(e.target.value))}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="incomeTax"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Imposto de Renda (R$)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          step="0.01"
                          {...field}
                          onChange={(e) => field.onChange(Number(e.target.value))}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* Investimentos */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Investimentos</h3>
              <FormField
                control={form.control}
                name="investments"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Investimentos (R$)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.01"
                        {...field}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Salvando...' : 'Salvar Dados de Fluxo de Caixa'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
