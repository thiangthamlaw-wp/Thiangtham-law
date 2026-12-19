import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ArticleCard } from '@/components/article-card'

export const metadata: Metadata = {
  title: 'กฎหมายน่ารู้ ฟ้องหย่า มรดก ที่ดิน เช็คเด้ง โดนฟ้องทำอย่างไร | บทความ',
  description:
    'คู่มือกฎหมายเข้าใจง่าย ฟ้องหย่าเตรียมเอกสารอะไร ฟ้องชู้เรียกค่าทดแทน ผู้จัดการมรดก ที่ดินถูกบุกรุก เช็คเด้ง โดนฟ้องคดีแพ่ง โดนหมายเรียก พร้อมฐานข้อมูลข้อบัญญัติกฎหมายและแหล่งอ้างอิงหน่วยงานรัฐ โทร 082-377-2404',
  alternates: {
    canonical: 'https://www.thiangthamlaw.com/th/articles',
    languages: {
      'th-TH': 'https://www.thiangthamlaw.com/th/articles',
      'en-US': 'https://www.thiangthamlaw.com/en/articles',
      'x-default': 'https://www.thiangthamlaw.com/th/articles',
    },
  },
}
import { Container } from '@/components/container'
import { CTASection } from '@/components/cta-section'
import { LegalStatutesExplorer } from '@/components/legal-statutes-explorer'
import { PageHero } from '@/components/page-hero'
import {
  articleCategories,
  legalArticles,
  type ArticleCategoryKey,
} from '@/lib/data/articles'
import { getLocalePath } from '@/lib/i18n-config'
import { cn } from '@/lib/utils'

type Props = {
  searchParams: Promise<{ category?: string }>
}

export default async function ArticlesPage({ searchParams }: Props) {
  const { category } = await searchParams
  const activeCategory = articleCategories.some((item) => item.key === category)
    ? category as ArticleCategoryKey
    : undefined
  const filteredArticles = activeCategory
    ? legalArticles.filter((article) => article.categoryKey === activeCategory)
    : legalArticles
  const activeLabel = articleCategories.find((item) => item.key === activeCategory)?.label

  return (
    <main>
      <PageHero
        title="กฎหมายน่ารู้"
        description="ฐานข้อมูลข้อบัญญัติกฎหมาย บทความกฎหมาย และแหล่งอ้างอิงหน่วยงานรัฐจริง สำหรับเตรียมเอกสาร ทำความเข้าใจขั้นตอน และตั้งคำถามก่อนขอคำปรึกษาเฉพาะกรณี"
        crumbs={[{ href: '/', label: 'หน้าแรก' }, { label: 'กฎหมายน่ารู้' }]}
      />

      <section className="border-b border-border bg-secondary/20 py-12 md:py-16">
        <Container>
          <LegalStatutesExplorer compact />
          <p className="mt-6 text-sm text-muted-foreground">
            ต้องการดูรายชื่อหน่วยงานรัฐและเว็บไซต์ทางการทั้งหมด{' '}
            <Link
              href="/th/legal-knowledge#agencies"
              className="font-bold text-primary underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold-ink"
            >
              ไปที่หน้ากฎหมายน่ารู้
            </Link>
          </p>
        </Container>
      </section>

      <section className="py-14 md:py-20">
        <Container>
          <nav
            data-motion-reveal=""
            className="flex flex-wrap gap-2 rounded-2xl border border-border bg-card p-3 shadow-card"
            aria-label="หมวดบทความ"
          >
            <span className="w-full px-2 pt-1 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
              หมวดบทความ
            </span>
            <Link
              href={getLocalePath('/articles', 'th')}
              className={cn(
                'rounded-full px-4 py-2 text-sm font-semibold transition',
                !activeCategory
                  ? 'bg-primary text-white'
                  : 'bg-secondary text-primary hover:bg-gold/20',
              )}
            >
              ทั้งหมด
            </Link>
            {articleCategories.map((item) => (
              <Link
                key={item.key}
                href={getLocalePath(`/articles?category=${item.key}`, 'th')}
                className={cn(
                  'rounded-full px-4 py-2 text-sm font-semibold transition',
                  activeCategory === item.key
                    ? 'bg-primary text-white'
                    : 'bg-secondary text-primary hover:bg-gold/20',
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-9 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-primary">
                {activeLabel ?? 'บทความทั้งหมด'}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                พบ {filteredArticles.length} บทความ
              </p>
            </div>
          </div>

          {filteredArticles.length > 0 ? (
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
              <Link
                href="/th/contact"
                className="group flex h-full min-h-[240px] flex-col justify-between rounded-xl border border-dashed border-gold/50 bg-secondary/25 p-6 transition-colors hover:border-gold hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:p-7"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-gold-ink">ปรึกษาทนายความ</p>
                  <p className="mt-3 font-serif text-2xl font-bold leading-snug text-primary transition-colors group-hover:text-gold-ink">
                    มีคำถามจากสถานการณ์จริงของคุณ?
                  </p>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    เล่าข้อเท็จจริงและส่งเอกสารที่มี ทีมงานช่วยประเมินแนวทางเบื้องต้นก่อนตัดสินใจ
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 border-t border-border pt-4 text-xs font-bold uppercase tracking-wider text-primary">
                  ติดต่อสำนักงาน
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-border bg-card p-8 text-center text-muted-foreground">
              ยังไม่มีบทความในหมวดนี้
            </div>
          )}
        </Container>
      </section>
      <CTASection title="มีคำถามจากสถานการณ์จริงของคุณ?" />
    </main>
  )
}
