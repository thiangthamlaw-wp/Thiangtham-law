import Link from 'next/link'
import { ArrowRight, Clock3, UserRound } from 'lucide-react'
import type { LegalArticle } from '@/lib/data/articles'
import { getLocalePath, type Locale } from '@/lib/i18n-config'
import { Badge } from '@/components/ui/badge'

export function ArticleCard({
  article,
  locale = 'th',
}: {
  article: LegalArticle
  locale?: Locale
}) {
  return (
    <Link
      href={getLocalePath(`/articles/${article.slug}`, locale)}
      data-motion-reveal=""
      className="group flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-card transition-[border-color,box-shadow] duration-200 hover:border-gold/50 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:p-7"
    >
      <div className="flex flex-wrap items-center gap-4 text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
        <Badge variant="gold">{article.category}</Badge>
        <span className="flex items-center gap-1.5">
          <Clock3 className="size-4" aria-hidden="true" />
          {article.readTime}
        </span>
      </div>
      <h3 className="mt-5 text-balance font-serif text-2xl font-bold leading-[1.25] text-primary transition-colors duration-200 group-hover:text-gold-ink">
        {article.title}
      </h3>
      <p className="mt-3 flex-1 text-pretty text-base leading-relaxed text-muted-foreground">
        {article.excerpt}
      </p>
      <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
        <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
          <UserRound className="size-4 text-gold-ink" aria-hidden="true" />
          {article.author}
        </div>
        <span className="inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors duration-200 group-hover:text-gold-ink">
          {locale === 'en' ? 'Read' : 'อ่านต่อ'}
          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}
