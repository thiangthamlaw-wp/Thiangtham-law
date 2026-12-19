import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { LegalService } from '@/lib/data/services'
import { getLocalePath, type Locale } from '@/lib/i18n-config'
import { getServiceIcon } from '@/lib/service-icons'
import { Icon } from '@/components/ui/icon'

export function ServiceCard({
  service,
  locale = 'th',
}: {
  service: LegalService
  locale?: Locale
}) {
  const ServiceIcon = getServiceIcon(service.icon)
  return (
    <Link
      href={getLocalePath(`/services/${service.slug}`, locale)}
      data-motion-reveal=""
      className="group flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-card transition-[border-color,box-shadow] duration-200 hover:border-gold/50 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:p-7"
    >
      <span className="flex size-11 items-center justify-center rounded-lg bg-secondary text-primary">
        <Icon icon={ServiceIcon} size="lg" className="text-gold-ink" />
      </span>

      <h3 className="mt-5 font-serif text-2xl font-bold leading-snug text-primary transition-colors duration-200 group-hover:text-gold-ink">
        {service.title}
      </h3>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
        {service.description}
      </p>

      <span className="mt-6 inline-flex items-center gap-2 border-t border-border pt-4 text-xs font-bold uppercase tracking-wider text-primary transition-colors duration-200 group-hover:text-gold-ink">
        {locale === 'en' ? 'Learn More' : 'อ่านรายละเอียด'}
        <ArrowRight
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </span>
    </Link>
  )
}
