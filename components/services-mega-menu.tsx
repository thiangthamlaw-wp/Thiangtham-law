'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type {
  NavigationMenuGroup,
  ServiceMenuGroup,
} from '@/lib/data/navigation'
import { useTranslation, getLocalePath } from '@/lib/i18n'

type SharedMenuProps = {
  id: string
  open: boolean
  onNavigate: () => void
}

const linkClass =
  'group/link flex items-center justify-between gap-2 rounded-md px-3 py-2 text-sm font-medium text-foreground/85 transition-colors hover:bg-secondary/60 hover:text-primary focus-visible:bg-secondary focus-visible:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold'

export function ServicesMegaMenu({
  id,
  groups,
  open,
  onNavigate,
}: SharedMenuProps & { groups: ServiceMenuGroup[] }) {
  const { locale, t } = useTranslation()

  if (!open) return null

  return (
    <div
      id={id}
      aria-hidden={false}
      data-state="open"
      className="site-nav-panel absolute inset-x-0 top-full z-50 pt-2 transition-[opacity,transform,visibility] duration-200"
    >
      <div className="overflow-hidden rounded-xl border border-gold/25 bg-card text-card-foreground shadow-panel">
        <div className="grid divide-y divide-border xl:grid-cols-4 xl:divide-x xl:divide-y-0">
          {groups.map((group) => (
            <section key={group.title} className="site-nav-panel-item p-6">
              <p className="font-serif text-lg font-bold leading-tight text-primary">
                {t(group.title, group.titleEn)}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                {t(group.description, group.descriptionEn)}
              </p>
              <ul className="mt-5 space-y-1">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={getLocalePath(link.href, locale)}
                      onClick={onNavigate}
                      className={linkClass}
                    >
                      {t(link.label, link.labelEn)}
                      <ArrowRight
                        className="size-3.5 shrink-0 -translate-x-1 text-gold-ink opacity-0 transition-[opacity,transform] duration-200 group-hover/link:translate-x-0 group-hover/link:opacity-100 group-focus-visible/link:translate-x-0 group-focus-visible/link:opacity-100"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <div className="flex flex-col gap-3 border-t border-border bg-secondary/60 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-serif text-base font-bold text-primary">
            {t('ปรึกษาปัญหากฎหมายกับทีมทนายมืออาชีพ', 'Consult with a professional legal team')}
          </p>
          <Link
            href={getLocalePath('/services', locale)}
            onClick={onNavigate}
            className="inline-flex items-center gap-2 rounded-sm text-sm font-bold text-primary transition-colors hover:text-gold-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {t('ดูบริการทั้งหมด', 'View All Services')}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export function LegalKnowledgeDropdown({
  id,
  groups,
  open,
  onNavigate,
}: SharedMenuProps & { groups: NavigationMenuGroup[] }) {
  const { locale, t } = useTranslation()

  if (!open) return null

  return (
    <div
      id={id}
      aria-hidden={false}
      data-state="open"
      className="site-nav-panel absolute right-0 top-full z-50 w-[min(620px,calc(100vw-2rem))] pt-2 transition-[opacity,transform,visibility] duration-200"
    >
      <div className="overflow-hidden rounded-xl border border-gold/25 bg-card text-card-foreground shadow-panel">
        <div className="grid sm:grid-cols-2 sm:divide-x sm:divide-border">
          {groups.map((group) => (
            <section key={group.title} className="site-nav-panel-item p-6">
              <p className="font-serif text-lg font-bold text-primary">
                {t(group.title, group.titleEn)}
              </p>
              <ul className="mt-4 space-y-1">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={getLocalePath(link.href, locale)}
                      onClick={onNavigate}
                      className={linkClass}
                    >
                      {t(link.label, link.labelEn)}
                      <ArrowRight
                        className="size-3.5 shrink-0 -translate-x-1 text-gold-ink opacity-0 transition-[opacity,transform] duration-200 group-hover/link:translate-x-0 group-hover/link:opacity-100 group-focus-visible/link:translate-x-0 group-focus-visible/link:opacity-100"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <div className="flex justify-end border-t border-border bg-secondary/60 px-5 py-3">
          <Link
            href={getLocalePath('/legal-knowledge', locale)}
            onClick={onNavigate}
            className="inline-flex items-center gap-2 rounded-sm text-sm font-bold text-primary transition-colors hover:text-gold-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {t('ดูบทความทั้งหมด', 'View All Articles')}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  )
}
