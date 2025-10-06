import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { formatCurrency, formatPercentage } from "@/lib/utils"

interface KpiCardProps {
  title: string
  value: number
  type: 'currency' | 'percentage' | 'number'
  description?: string
  trend?: {
    value: number
    isPositive: boolean
  }
  className?: string
}

export function KpiCard({
  title,
  value,
  type,
  description,
  trend,
  className
}: KpiCardProps) {
  const formatValue = () => {
    switch (type) {
      case 'currency':
        return formatCurrency(value)
      case 'percentage':
        return formatPercentage(value)
      case 'number':
      default:
        return value.toLocaleString('pt-BR')
    }
  }

  return (
    <Card className={cn("", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">
          {title}
        </CardTitle>
        {trend && (
          <div className={cn(
            "text-xs font-medium",
            trend.isPositive ? "text-green-600" : "text-red-600"
          )}>
            {trend.isPositive ? "+" : ""}{formatPercentage(trend.value)}
          </div>
        )}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{formatValue()}</div>
        {description && (
          <p className="text-xs text-muted-foreground mt-1">
            {description}
          </p>
        )}
      </CardContent>
    </Card>
  )
}

interface KpiGridProps {
  kpis: Omit<KpiCardProps, 'className'>[]
  className?: string
}

export function KpiGrid({ kpis, className }: KpiGridProps) {
  return (
    <div className={cn(
      "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4",
      className
    )}>
      {kpis.map((kpi, index) => (
        <KpiCard key={index} {...kpi} />
      ))}
    </div>
  )
}
