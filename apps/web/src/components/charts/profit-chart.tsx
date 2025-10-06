import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface ProfitChartProps {
  data: Array<{
    year: number
    grossProfit: number
    netProfit: number
    ebitda: number
  }>
}

export function ProfitChart({ data }: ProfitChartProps) {
  const chartData = data.map(item => ({
    year: item.year.toString(),
    'Lucro Bruto': item.grossProfit / 1000000,
    'Lucro Líquido': item.netProfit / 1000000,
    'EBITDA': item.ebitda / 1000000
  }))

  return (
    <Card className="bg-card/50 backdrop-blur border-primary/20">
      <CardHeader>
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <div className="h-2 w-2 bg-primary rounded-full animate-pulse" />
          Análise de Lucratividade
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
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
            <Bar dataKey="Lucro Bruto" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Lucro Líquido" fill="#10b981" radius={[4, 4, 0, 0]} />
            <Bar dataKey="EBITDA" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
