import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface CashFlowChartProps {
  data: Array<{
    year: number
    accumulatedCashFlow: number
    netCashFlow: number
  }>
}

export function CashFlowChart({ data }: CashFlowChartProps) {
  const chartData = data.map(item => ({
    year: item.year.toString(),
    'Fluxo Acumulado': item.accumulatedCashFlow / 1000000,
    'Fluxo do Período': item.netCashFlow / 1000000
  }))

  return (
    <Card className="bg-card/50 backdrop-blur border-primary/20">
      <CardHeader>
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <div className="h-2 w-2 bg-primary rounded-full animate-pulse" />
          Fluxo de Caixa
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis
              dataKey="year"
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
            />
            <YAxis
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickFormatter={(value) => `R$ ${value}M`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '6px',
                color: 'hsl(var(--foreground))'
              }}
              formatter={(value: number) => [`R$ ${value.toFixed(2)}M`, '']}
            />
            <Legend
              wrapperStyle={{
                color: 'hsl(var(--foreground))',
                fontSize: '12px'
              }}
            />
            <Line
              type="monotone"
              dataKey="Fluxo Acumulado"
              stroke="hsl(var(--primary))"
              strokeWidth={3}
              dot={{ fill: 'hsl(var(--primary))', r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="Fluxo do Período"
              stroke="#10b981"
              strokeWidth={3}
              dot={{ fill: '#10b981', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
