import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type BadgeVariant = 'gold' | 'neutral' | 'outline' | 'primary'

export function Badge({
  children,
  variant = 'neutral',
  className,
}: {
  children: ReactNode
  variant?: BadgeVariant
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md px-2.5 py-1 text-[11px] font-bold leading-none',
        variant === 'gold' && 'bg-gold/10 text-gold-ink',
        variant === 'neutral' && 'bg-secondary text-primary',
        variant === 'outline' && 'border border-border bg-card text-primary',
        variant === 'primary' && 'bg-primary text-white',
        className,
      )}
    >
      {children}
    </span>
  )
}
