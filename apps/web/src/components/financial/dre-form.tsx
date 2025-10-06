import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const dreFormSchema = z.object({
  year: z.number().min(2000).max(2100),
  month: z.number().min(1).max(12).optional(),
  
  // Receitas
  grossRevenue: z.number().min(0),
  taxesOnSales: z.number().min(0),
  netRevenue: z.number().min(0),
  
  // Custos
  costOfGoodsSold: z.number().min(0),
  
  // Despesas
  administrativeExpenses: z.number().min(0),
  depreciation: z.number().min(0),
  operatingExpenses: z.number().min(0),
  fixedCosts: z.number().min(0),
  
  // Resultados
  financialRevenue: z.number().min(0),
  incomeTax: z.number().min(0),
})

type DreFormData = z.infer<typeof dreFormSchema>

interface DreFormProps {
  onSubmit: (data: DreFormData) => void
  initialData?: Partial<DreFormData>
  isLoading?: boolean
}

export function DreForm({ onSubmit, initialData, isLoading }: DreFormProps) {
  const form = useForm<DreFormData>({
    resolver: zodResolver(dreFormSchema),
    defaultValues: {
      year: new Date().getFullYear(),
      month: undefined,
      grossRevenue: 0,
      taxesOnSales: 0,
      netRevenue: 0,
      costOfGoodsSold: 0,
      administrativeExpenses: 0,
      depreciation: 0,
      operatingExpenses: 0,
      fixedCosts: 0,
      financialRevenue: 0,
      incomeTax: 0,
      ...initialData,
    },
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Dados DRE (Demonstração do Resultado do Exercício)</CardTitle>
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

            {/* Receitas */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Receitas</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="grossRevenue"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Receita Bruta (R$)</FormLabel>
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
                  name="taxesOnSales"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Impostos sobre Vendas (R$)</FormLabel>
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
                  name="netRevenue"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Receita Líquida (R$)</FormLabel>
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

            {/* Custos */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Custos</h3>
              <FormField
                control={form.control}
                name="costOfGoodsSold"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Custo dos Produtos Vendidos (R$)</FormLabel>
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

            {/* Despesas */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Despesas</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="administrativeExpenses"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Despesas Administrativas (R$)</FormLabel>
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
                  name="depreciation"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Depreciação (R$)</FormLabel>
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
                  name="operatingExpenses"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Despesas Operacionais (R$)</FormLabel>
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
                  name="fixedCosts"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Custos Fixos (R$)</FormLabel>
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

            {/* Resultados */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Resultados</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="financialRevenue"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Receitas Financeiras (R$)</FormLabel>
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

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Salvando...' : 'Salvar Dados DRE'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
