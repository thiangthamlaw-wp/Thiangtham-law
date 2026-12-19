import { cn } from '@/lib/utils'

export function SectionHeading({
  title,
  description,
  align = 'left',
  light = false,
  className,
}: {
  title: string
  description?: string
  align?: 'left' | 'center'
  light?: boolean
  className?: string
}) {
  return (
    <div
      data-motion-reveal=""
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      <h2
        className={cn(
          'text-balance font-serif text-3xl font-bold leading-[1.15] tracking-tight md:text-4xl',
          light ? 'text-white' : 'text-primary',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-5 max-w-[68ch] text-pretty text-base leading-8 md:text-lg',
            align === 'center' && 'mx-auto',
            light ? 'text-primary-foreground/85' : 'text-muted-foreground',
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
