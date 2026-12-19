import type { LucideIcon, LucideProps } from 'lucide-react'
import { cn } from '@/lib/utils'

const iconSizes = {
  xs: 'size-3.5',
  sm: 'size-4',
  md: 'size-5',
  lg: 'size-6',
  xl: 'size-8',
} as const

const defaultStrokeWidth: Record<keyof typeof iconSizes, number> = {
  xs: 1.75,
  sm: 1.75,
  md: 1.75,
  lg: 1.5,
  xl: 1.5,
}

export type IconSize = keyof typeof iconSizes

type IconProps = Omit<LucideProps, 'ref'> & {
  icon: LucideIcon
  size?: IconSize
}

/**
 * Single entry point for Lucide icons.
 * Decorative by default (aria-hidden) unless an aria-label is provided.
 */
export function Icon({
  icon: IconComponent,
  size = 'md',
  strokeWidth,
  className,
  ...props
}: IconProps) {
  const hasAccessibleLabel = Boolean(props['aria-label'])

  return (
    <IconComponent
      className={cn('shrink-0', iconSizes[size], className)}
      strokeWidth={strokeWidth ?? defaultStrokeWidth[size]}
      aria-hidden={hasAccessibleLabel ? undefined : true}
      focusable="false"
      {...props}
    />
  )
}
