import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ArticleCard } from '@/components/article-card'
import { Container } from '@/components/container'
import { CTASection } from '@/components/cta-section'
import { GovernmentAgenciesDirectory } from '@/components/government-agencies-directory'
import { LegalGuidesDirectory } from '@/components/legal-guides-directory'
import { LegalStatutesExplorer } from '@/components/legal-statutes-explorer'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { legalArticles } from '@/lib/data/articles'
import { legalStatutes } from '@/lib/data/legal-statutes'

export const metadata: Metadata = {
  title: 'กฎหมายน่ารู้ ฐานข้อมูลข้อบัญญัติกฎหมายและหน่วยงานรัฐ',
  description:
    'ฐานข้อมูลประมวลกฎหมายและพระราชบัญญัติสำคัญ พร้อมมาตราที่เกี่ยวข้อง แหล่งอ้างอิงเว็บไซต์ทางการของหน่วยงานรัฐ และบทความกฎหมายน่ารู้สำหรับเตรียมตัวก่อนปรึกษาทนาย',
  alternates: {
    canonical: 'https://www.thiangthamlaw.com/th/legal-knowledge',
    languages: {
      'th-TH': 'https://www.thiangthamlaw.com/th/legal-knowledge',
      'en-US': 'https://www.thiangthamlaw.com/en/legal-knowledge',
      'x-default': 'https://www.thiangthamlaw.com/th/legal-knowledge',
    },
  },
}

export default function LegalKnowledgePage() {
  const sectionCount = legalStatutes.reduce((total, statute) => total + statute.keySections.length, 0)

  return (
    <main>
      <PageHero
        title="กฎหมายน่ารู้"
        description="ฐานข้อมูลข้อบัญญัติกฎหมาย บทความกฎหมายเบื้องต้น และแหล่งตรวจสอบตัวบทจากหน่วยงานรัฐจริง เพื่อเตรียมเอกสารและตั้งคำถามก่อนขอคำปรึกษาเฉพาะกรณี"
        crumbs={[{ href: '/', label: 'หน้าแรก' }, { label: 'กฎหมายน่ารู้' }]}
      />

      <section className="border-b border-border bg-secondary/20 py-8">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <nav aria-label="ทางลัดในหน้ากฎหมายน่ารู้" className="flex flex-wrap gap-2">
              <a
                href="#guides"
                className="rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-primary transition-colors hover:border-gold/50 hover:text-gold-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                คู่มือประชาชน
              </a>
              <a
                href="#statutes"
                className="rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-primary transition-colors hover:border-gold/50 hover:text-gold-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                ฐานข้อมูลข้อบัญญัติกฎหมาย
              </a>
              <a
                href="#agencies"
                className="rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-primary transition-colors hover:border-gold/50 hover:text-gold-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                หน่วยงานรัฐและแหล่งกฎหมาย
              </a>
              <a
                href="#articles"
                className="rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-primary transition-colors hover:border-gold/50 hover:text-gold-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                บทความกฎหมายน่ารู้
              </a>
            </nav>
            <p className="text-sm text-muted-foreground">
              {legalStatutes.length} ฉบับ · {sectionCount} มาตราสำคัญ · เว็บไซต์หน่วยงานรัฐทางการ
            </p>
          </div>
        </Container>
      </section>

      <LegalGuidesDirectory locale="th" />

      <section className="border-t border-border py-14 md:py-20">
        <Container>
          <LegalStatutesExplorer />
        </Container>
      </section>

      <section className="border-y border-border bg-secondary/25 py-14 md:py-20">
        <Container>
          <GovernmentAgenciesDirectory />
        </Container>
      </section>

      <section id="articles" className="scroll-mt-28 py-14 md:py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              title="บทความกฎหมายน่ารู้"
              description="บทความและคู่มือสั้น ๆ ที่ช่วยให้ผู้ติดต่อเตรียมเอกสาร เข้าใจขั้นตอน และตั้งคำถามก่อนปรึกษาสำนักงาน"
            />
            <Link
              href="/th/articles"
              className="inline-flex items-center gap-2 rounded-sm text-sm font-bold text-primary transition-colors hover:text-gold-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              ดูบทความทั้งหมด
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {legalArticles.slice(0, 6).map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </Container>
      </section>

      <CTASection title="มีคำถามจากสถานการณ์จริงของคุณ?" />
    </main>
  )
}
