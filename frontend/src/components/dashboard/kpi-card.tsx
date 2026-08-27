import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import { type LucideIcon } from 'lucide-react'

interface KPICardProps {
  label: string
  value: string
  helperText: string
  icon: LucideIcon
  variant: 'income' | 'outcome' | 'profit' | 'profitPercent'
  loading?: boolean
}

const variantStyles: Record<KPICardProps['variant'], { badge: string; icon: string }> = {
  income: {
    badge: 'bg-income-badge text-income-badge-fg',
    icon: 'text-income-badge-fg',
  },
  outcome: {
    badge: 'bg-outcome-badge text-outcome-badge-fg',
    icon: 'text-outcome-badge-fg',
  },
  profit: {
    badge: 'bg-profit-badge text-profit-badge-fg',
    icon: 'text-profit-badge-fg',
  },
  profitPercent: {
    badge: 'bg-profit-badge text-profit-badge-fg',
    icon: 'text-profit-badge-fg',
  },
}

export function KPICard({ label, value, helperText, icon: Icon, variant, loading }: KPICardProps) {
  const styles = variantStyles[variant]
  const titleId = `${variant}-kpi-label`

  if (loading) {
    return (
      <Card className="border-border/60" aria-busy="true" aria-live="polite">
        <CardContent className="p-6 flex flex-col gap-4">
          <span className="visually-hidden">Loading {label}</span>
          <div className="flex items-center justify-between">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-8 w-8 rounded-lg" />
          </div>
          <Skeleton className="h-8 w-36" />
          <Skeleton className="h-3 w-44" />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-border/60 hover:border-border transition-colors" aria-labelledby={titleId}>
      <CardContent className="p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <span
            id={titleId}
            className="text-sm font-medium text-muted-foreground tracking-wide uppercase text-pretty"
          >
            {label}
          </span>
          <span className={cn('p-1.5 rounded-lg', styles.badge)} aria-hidden="true">
            <Icon size={16} className={styles.icon} />
          </span>
        </div>
        <p className="text-3xl font-semibold tracking-tight text-foreground">{value}</p>
        <p className="text-xs text-muted-foreground leading-relaxed">{helperText}</p>
      </CardContent>
    </Card>
  )
}
