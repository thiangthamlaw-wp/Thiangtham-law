import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { getLocalePath, type Locale } from '@/lib/i18n-config'

type Crumb = { href?: string; label: string }

export function PageHero({
  title,
  description,
  crumbs,
  locale,
}: {
  title: string
  description?: string
  crumbs: Crumb[]
  locale?: Locale
}) {
  const resolvedLocale = locale ?? (crumbs.some((crumb) => crumb.href?.startsWith('/en')) ? 'en' : 'th')

  return (
    <section className="border-b-2 border-gold/40 bg-primary text-primary-foreground">
      <div
        data-motion-reveal=""
        className="mx-auto max-w-6xl px-4 py-12 md:py-16"
      >
        <nav aria-label={resolvedLocale === 'en' ? 'Breadcrumb' : 'เส้นทางนำทาง'}>
          <ol className="flex flex-wrap items-center gap-1 text-xs text-primary-foreground/80">
            {crumbs.map((c, i) => (
              <li key={`${c.label}-${i}`} className="flex items-center gap-1">
                {c.href ? (
                  <Link href={getLocalePath(c.href, resolvedLocale)} className="rounded-sm transition-colors hover:text-gold-on-dark">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-gold-on-dark">{c.label}</span>
                )}
                {i < crumbs.length - 1 && (
                  <ChevronRight className="size-3.5" aria-hidden="true" />
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="mt-4 text-balance font-serif text-3xl font-bold text-gold-on-dark md:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="mt-3 max-w-2xl text-pretty leading-relaxed text-primary-foreground/90">
            {description}
          </p>
        )}
      </div>
    </section>
  )
}
