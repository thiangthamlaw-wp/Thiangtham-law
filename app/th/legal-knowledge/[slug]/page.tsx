import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { ExternalLink } from 'lucide-react'
import { ArticleCard } from '@/components/article-card'
import { Container } from '@/components/container'
import { CTASection } from '@/components/cta-section'
import { LegalGuidePage } from '@/components/legal-guide-page'
import { PageHero } from '@/components/page-hero'
import { getLegalArticle, legalArticles, type ArticleCategoryKey } from '@/lib/data/articles'
import { getLegalGuide, legalGuideSlugs } from '@/lib/data/legal-guides'
import {
  getAgencyById,
  legalStatutes,
  type LawCategoryKey,
} from '@/lib/data/legal-statutes'

const BASE_URL = 'https://www.thiangthamlaw.com'

const categories = {
  'civil-law': {
    title: 'กฎหมายแพ่ง',
    description: 'ความรู้เกี่ยวกับสิทธิ หน้าที่ สัญญา หนี้ ละเมิด และข้อพิพาทระหว่างบุคคล',
    lawCategory: 'civil',
    articleCategoryKey: 'civil',
  },
  'criminal-law': {
    title: 'กฎหมายอาญา',
    description: 'ข้อมูลเบื้องต้นเกี่ยวกับสิทธิของผู้เสียหาย ผู้ต้องหา จำเลย และขั้นตอนคดีอาญา',
    lawCategory: 'criminal',
    articleCategoryKey: 'criminal',
  },
  'family-law': {
    title: 'กฎหมายครอบครัว',
    description: 'ความรู้เกี่ยวกับการหย่า สินสมรส บุตร ค่าอุปการะ และข้อพิพาทในครอบครัว',
    lawCategory: 'family',
    articleCategoryKey: 'family',
  },
  'inheritance-law': {
    title: 'กฎหมายมรดก',
    description: 'ข้อมูลเกี่ยวกับทายาท พินัยกรรม ผู้จัดการมรดก และการแบ่งทรัพย์มรดก',
    lawCategory: 'inheritance',
    articleCategoryKey: 'inheritance',
  },
  'land-law': {
    title: 'กฎหมายที่ดิน',
    description: 'ความรู้เกี่ยวกับกรรมสิทธิ์ การครอบครอง การเช่า และข้อพิพาทเรื่องที่ดิน',
    lawCategory: 'land',
    articleCategoryKey: 'land',
  },
  'litigation-guide': {
    title: 'เทคนิคการต่อสู้คดี',
    description: 'หลักคิดเบื้องต้นในการจัดข้อเท็จจริง เอกสาร พยานหลักฐาน และประเด็นข้อกฎหมาย',
    lawCategory: 'procedure',
    articleCategoryKey: null,
  },
  'court-process': {
    title: 'ขั้นตอนขึ้นศาล',
    description: 'ภาพรวมขั้นตอนตั้งแต่ได้รับหมาย นัดพิจารณา สืบพยาน ไปจนถึงคำพิพากษา',
    lawCategory: 'procedure',
    articleCategoryKey: null,
  },
  'legal-documents': {
    title: 'การเตรียมเอกสารคดี',
    description: 'แนวทางรวบรวม ตรวจสอบ และจัดลำดับเอกสารเพื่อใช้ขอคำปรึกษาหรือดำเนินคดี',
    lawCategory: null,
    articleCategoryKey: null,
  },
} as const satisfies Record<
  string,
  {
    title: string
    description: string
    lawCategory: LawCategoryKey | null
    articleCategoryKey: ArticleCategoryKey | null
  }
>

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return Array.from(new Set([...Object.keys(categories), ...legalGuideSlugs])).map((slug) => ({
    slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const url = `${BASE_URL}/th/legal-knowledge/${slug}`
  const enUrl = `${BASE_URL}/en/legal-knowledge/${slug}`
  const guide = getLegalGuide(slug)

  if (guide) {
    const content = guide.content.th
    const title = content.metaTitle
    return {
      title,
      description: content.metaDescription,
      keywords: content.keywords,
      authors: [{ name: 'สำนักกฎหมายเที่ยงธรรมทนายความ' }],
      alternates: {
        canonical: url,
        languages: { 'th-TH': url, 'en-US': enUrl, 'x-default': url },
      },
      openGraph: {
        title,
        description: content.metaDescription,
        url,
        siteName: 'สำนักกฎหมายเที่ยงธรรมทนายความ',
        locale: 'th_TH',
        type: 'article',
        images: [{ url: '/law-office-hero.png', width: 1200, height: 630, alt: content.title }],
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description: content.metaDescription,
        images: ['/law-office-hero.png'],
      },
    }
  }

  const category = categories[slug as keyof typeof categories]
  return category
    ? {
        title: `${category.title} | กฎหมายน่ารู้`,
        description: category.description,
        alternates: {
          canonical: url,
          languages: { 'th-TH': url, 'en-US': enUrl, 'x-default': url },
        },
      }
    : { title: 'ไม่พบหมวดกฎหมาย' }
}

export default async function LegalKnowledgeCategoryPage({ params }: Props) {
  const { slug } = await params
  const guide = getLegalGuide(slug)
  if (guide) {
    return <LegalGuidePage guide={guide} locale="th" />
  }

  const category = categories[slug as keyof typeof categories]
  if (!category) {
    if (getLegalArticle(slug)) {
      redirect(`/th/articles/${slug}`)
    }
    notFound()
  }

  const lawCategory = category.lawCategory
  const statutes = lawCategory
    ? legalStatutes.filter((statute) => statute.categories.includes(lawCategory))
    : []
  const categoryArticles = category.articleCategoryKey
    ? legalArticles.filter((article) => article.categoryKey === category.articleCategoryKey)
    : legalArticles.slice(0, 3)

  return (
    <main>
      <PageHero
        title={category.title}
        description={category.description}
        crumbs={[
          { href: '/', label: 'หน้าแรก' },
          { href: '/legal-knowledge', label: 'กฎหมายน่ารู้' },
          { label: category.title },
        ]}
      />

      {statutes.length > 0 && (
        <section className="border-b border-border bg-secondary/20 py-14 md:py-20">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-serif text-3xl font-bold text-primary md:text-4xl">
                  ข้อบัญญัติกฎหมายในหมวดนี้
                </h2>
                <p className="mt-3 max-w-[68ch] text-base leading-8 text-muted-foreground">
                  กฎหมายและมาตราสำคัญที่เกี่ยวข้อง พร้อมลิงก์ไปยังเว็บไซต์ทางการของหน่วยงานรัฐ
                </p>
              </div>
              <Link
                href="/th/legal-knowledge#statutes"
                className="inline-flex items-center gap-2 rounded-lg border border-primary px-4 py-2.5 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                เปิดฐานข้อมูลกฎหมายทั้งหมด
              </Link>
            </div>

            <div className="mt-8 border-b border-border">
              {statutes.map((statute) => {
                const agency = getAgencyById(statute.agencyId)
                const sections = statute.keySections.filter(
                  (section) => !section.category || section.category === lawCategory,
                )
                return (
                  <article key={statute.id} className="border-t border-border py-6">
                    <div className="grid gap-5 lg:grid-cols-[1fr_260px]">
                      <div>
                        <h3 className="font-serif text-xl font-bold leading-snug text-primary">
                          {statute.title}
                        </h3>
                        <p className="mt-2 max-w-[72ch] text-sm leading-7 text-muted-foreground">
                          {statute.summary}
                        </p>
                        {sections.length > 0 && (
                          <ul className="mt-4 divide-y divide-border border-t border-border">
                            {sections.map((section) => (
                              <li key={`${statute.id}-${section.section}`} className="grid gap-1 py-3 sm:grid-cols-[140px_1fr] sm:gap-4">
                                <span className="text-sm font-bold leading-6 text-primary">{section.section}</span>
                                <span className="text-sm leading-7 text-muted-foreground">
                                  <strong className="font-semibold text-foreground">{section.topic}:</strong> {section.summary}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                      <aside className="h-fit rounded-xl border border-border bg-card p-4">
                        <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">หน่วยงานที่เกี่ยวข้อง</p>
                        <p className="mt-2 text-sm font-bold leading-6 text-primary">{agency?.name ?? 'หน่วยงานของรัฐ'}</p>
                        <div className="mt-3 flex flex-col gap-2">
                          {statute.officialSources.map((source) => (
                            <a
                              key={source.url + source.label}
                              href={source.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-between gap-2 rounded-lg border border-border px-3 py-2 text-xs font-bold text-primary transition-colors hover:border-gold/60 hover:text-gold-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                            >
                              {source.label}
                              <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      </aside>
                    </div>
                  </article>
                )
              })}
            </div>
          </Container>
        </section>
      )}

      <section className="py-14 md:py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-serif text-3xl font-bold text-primary md:text-4xl">
              {category.articleCategoryKey ? 'บทความในหมวดนี้' : 'บทความแนะนำ'}
            </h2>
            <Link
              href="/th/articles"
              className="inline-flex items-center gap-2 rounded-sm text-sm font-bold text-primary transition-colors hover:text-gold-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              ดูบทความทั้งหมด
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {categoryArticles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
          <p className="mt-9 rounded-xl border border-gold/30 bg-secondary/70 p-5 text-sm leading-7 text-muted-foreground">
            บทความเป็นข้อมูลกฎหมายทั่วไป การนำไปใช้กับกรณีจริงควรตรวจข้อเท็จจริง เอกสาร
            กำหนดเวลา และกฎหมายที่ใช้บังคับเป็นรายกรณี
          </p>
        </Container>
      </section>
      <CTASection title={`มีคำถามเกี่ยวกับ${category.title}?`} />
    </main>
  )
}
