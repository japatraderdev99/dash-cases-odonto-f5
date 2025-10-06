import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { formatCurrency } from "@/lib/utils"

interface FinancialTableProps {
  data: any[]
  columns: {
    key: string
    label: string
    type?: 'currency' | 'percentage' | 'number' | 'text'
    className?: string
  }[]
  className?: string
}

export function FinancialTable({ data, columns, className }: FinancialTableProps) {
  const formatValue = (value: any, type?: string) => {
    if (value === null || value === undefined) return '-'
    
    switch (type) {
      case 'currency':
        return formatCurrency(value)
      case 'percentage':
        return `${value.toFixed(2)}%`
      case 'number':
        return value.toLocaleString('pt-BR')
      case 'text':
      default:
        return value.toString()
    }
  }

  return (
    <div className={className}>
      <Table>
        <TableHeader>
          <TableRow>
            {columns.map((column) => (
              <TableHead key={column.key} className={column.className}>
                {column.label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((row, index) => (
            <TableRow key={index}>
              {columns.map((column) => (
                <TableCell key={column.key} className={column.className}>
                  {formatValue(row[column.key], column.type)}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

interface DreTableProps {
  data: any[]
  className?: string
}

export function DreTable({ data, className }: DreTableProps) {
  const columns = [
    { key: 'year', label: 'Ano', type: 'number' as const },
    { key: 'grossRevenue', label: 'Receita Bruta', type: 'currency' as const },
    { key: 'taxesOnSales', label: 'Impostos sobre Vendas', type: 'currency' as const },
    { key: 'netRevenue', label: 'Receita Líquida', type: 'currency' as const },
    { key: 'costOfGoodsSold', label: 'Custo dos Produtos Vendidos', type: 'currency' as const },
    { key: 'grossProfit', label: 'Lucro Bruto', type: 'currency' as const },
    { key: 'administrativeExpenses', label: 'Despesas Administrativas', type: 'currency' as const },
    { key: 'operatingExpenses', label: 'Despesas Operacionais', type: 'currency' as const },
    { key: 'fixedCosts', label: 'Custos Fixos', type: 'currency' as const },
    { key: 'operatingProfit', label: 'Lucro Operacional', type: 'currency' as const },
    { key: 'incomeTax', label: 'Imposto de Renda', type: 'currency' as const },
    { key: 'netProfit', label: 'Lucro Líquido', type: 'currency' as const },
    { key: 'ebitda', label: 'EBITDA', type: 'currency' as const },
  ]

  return (
    <FinancialTable data={data} columns={columns} className={className} />
  )
}

interface CashFlowTableProps {
  data: any[]
  className?: string
}

export function CashFlowTable({ data, className }: CashFlowTableProps) {
  const columns = [
    { key: 'year', label: 'Ano', type: 'number' as const },
    { key: 'initialAvailability', label: 'Disponibilidade Inicial', type: 'currency' as const },
    { key: 'operationalInflows', label: 'Entradas Operacionais', type: 'currency' as const },
    { key: 'operationalOutflows', label: 'Saídas Operacionais', type: 'currency' as const },
    { key: 'financialResult', label: 'Resultado Financeiro', type: 'currency' as const },
    { key: 'incomeTax', label: 'Imposto de Renda', type: 'currency' as const },
    { key: 'netCashFlow', label: 'Fluxo de Caixa Líquido', type: 'currency' as const },
    { key: 'investments', label: 'Investimentos', type: 'currency' as const },
    { key: 'periodCashResult', label: 'Resultado do Período', type: 'currency' as const },
    { key: 'accumulatedCashFlow', label: 'Fluxo de Caixa Acumulado', type: 'currency' as const },
  ]

  return (
    <FinancialTable data={data} columns={columns} className={className} />
  )
}
