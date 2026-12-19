import Link from 'next/link'
import { ArrowRight, Check, ExternalLink } from 'lucide-react'
import { ArticleCard } from '@/components/article-card'
import { Container } from '@/components/container'
import { CTASection } from '@/components/cta-section'
import { FAQAccordion } from '@/components/faq-accordion'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { Badge } from '@/components/ui/badge'
import { englishLegalArticles } from '@/lib/data/articles-en'
import { legalArticles } from '@/lib/data/articles'
import type { LegalGuide } from '@/lib/data/legal-guides'
import { getLocalePath, type Locale } from '@/lib/i18n-config'

const BASE_URL = 'https://www.thiangthamlaw.com'

const labels = {
  th: {
    updated: 'อัปเดตล่าสุด',
    reviewedBy: 'ตรวจทานโดย ทีมทนายความสำนักกฎหมายเที่ยงธรรม',
    tocLabel: 'ในคู่มือนี้',
    toc: {
      steps: 'ขั้นตอนโดยสรุป',
      documents: 'เอกสารที่ควรเตรียม',
      keyPoints: 'ประเด็นสำคัญ',
      faq: 'คำถามที่พบบ่อย',
      statutes: 'ตัวบทและมาตราที่เกี่ยวข้อง',
      services: 'บริการที่เกี่ยวข้อง',
      articles: 'บทความในคู่มือนี้',
    },
    quickAnswer: 'สรุปสั้น',
    stepsTitle: 'ขั้นตอนโดยสรุป',
    stepsDescription:
      'ลำดับการดำเนินการเบื้องต้นที่ช่วยให้เตรียมตัวและตัดสินใจได้อย่างเป็นระบบ',
    documentsTitle: 'เอกสารและข้อมูลที่ควรเตรียม',
    documentsDescription:
      'การเตรียมเอกสารให้พร้อมช่วยให้ทนายความประเมินข้อเท็จจริงได้แม่นยำตั้งแต่การปรึกษาครั้งแรก',
    keyPointsTitle: 'ประเด็นสำคัญที่ควรรู้',
    keyPointsDescription:
      'ข้อควรรู้และข้อควรระวังที่พบบ่อย อธิบายด้วยภาษาที่เข้าใจง่าย',
    faqTitle: 'คำถามที่พบบ่อย',
    faqDescription:
      'คำตอบเบื้องต้นสำหรับคำถามที่ลูกค้ามักถาม ทั้งนี้แต่ละกรณีต้องพิจารณาข้อเท็จจริงและเอกสารประกอบ',
    statutesTitle: 'ตัวบทมาตราที่เกี่ยวข้องและมาตราที่ศาลอ้างคู่กัน',
    statutesDescription:
      'สรุปสาระสำคัญของมาตราที่เกี่ยวข้อง พร้อมลิงก์ตัวบทเต็มและข้อมูลมาตราที่ศาลฎีกาอ้างคู่กันจาก ThaiDeka (deka.in.th/laws)',
    coCitedLabel: 'มาตราที่ศาลอ้างคู่กัน',
    coCitedCount: (count: number) => `${count} ฎีกา`,
    casesLabel: 'แนวคำพิพากษาที่เกี่ยวข้อง',
    caseLabel: 'ฎีกาที่',
    viewStatute: 'เปิดตัวบทเต็มบน ThaiDeka',
    sourceCredit: 'แหล่งข้อมูลตัวบท: ThaiDeka',
    statutesDisclaimer:
      'สรุปตัวบทข้างต้นเป็นข้อมูลเบื้องต้นจากฐานข้อมูล ThaiDeka (deka.in.th/laws) เพื่อการเรียนรู้เท่านั้น กฎหมายอาจมีการแก้ไขเพิ่มเติม และสถิติการอ้างอิงของศาลใช้เพื่อประกอบความเข้าใจ ไม่ใช่คำปรึกษาทางกฎหมาย ควรตรวจสอบตัวบทฉบับปัจจุบันและข้อเท็จจริงของแต่ละเรื่องก่อนนำไปใช้',
    servicesTitle: 'บริการที่เกี่ยวข้อง',
    servicesDescription: 'บริการของสำนักกฎหมายเที่ยงธรรมในเรื่องที่เกี่ยวข้องกับคู่มือนี้',
    viewService: 'ดูรายละเอียดบริการ',
    articlesTitle: 'บทความในคู่มือนี้',
    articlesDescription: 'บทความสั้นพร้อมแนวทางปฏิบัติที่เกี่ยวข้องกับหัวข้อนี้',
    viewAllArticles: 'ดูบทความทั้งหมดในหมวดนี้',
    home: 'หน้าแรก',
    legalKnowledge: 'กฎหมายน่ารู้',
  },
  en: {
    updated: 'Last updated',
    reviewedBy: 'Reviewed by the Thiangtham Law Office legal team',
    tocLabel: 'On this page',
    toc: {
      steps: 'Key steps',
      documents: 'Documents',
      keyPoints: 'Key points',
      faq: 'FAQs',
      statutes: 'Statutes & citations',
      services: 'Services',
      articles: 'Articles',
    },
    quickAnswer: 'Short answer',
    stepsTitle: 'Key steps at a glance',
    stepsDescription:
      'A practical sequence to help you prepare and decide with confidence.',
    documentsTitle: 'Documents and information to prepare',
    documentsDescription:
      'Having these ready helps a lawyer assess your situation accurately from the first consultation.',
    keyPointsTitle: 'Key points to know',
    keyPointsDescription:
      'Practical points that are often misunderstood, explained in plain language.',
    faqTitle: 'Frequently asked questions',
    faqDescription:
      'General answers to questions we often receive. Every matter still needs case-specific advice.',
    statutesTitle: 'Statutory sections and provisions cited together',
    statutesDescription:
      'Plain-language summaries of the relevant sections, with links to the full text and Supreme Court co-citation data from ThaiDeka (deka.in.th/laws).',
    coCitedLabel: 'Sections cited together by the Supreme Court',
    coCitedCount: (count: number) => `${count} cases`,
    casesLabel: 'Related Supreme Court decision',
    caseLabel: 'Supreme Court Decision No.',
    viewStatute: 'Read the full section on ThaiDeka',
    sourceCredit: 'Statutory source: ThaiDeka',
    statutesDisclaimer:
      'The statutory summaries above are general orientation based on data published on ThaiDeka (deka.in.th/laws). Statutes may be amended and court citation statistics are provided for context only; this is not legal advice. Check the current official text and the facts of your matter before relying on any provision.',
    servicesTitle: 'Related services',
    servicesDescription: 'How Thiangtham Law Office can help you with this topic.',
    viewService: 'View service',
    articlesTitle: 'Articles in this guide',
    articlesDescription: 'Short articles with practical checklists and explanations on this topic.',
    viewAllArticles: 'View all articles in this category',
    home: 'Home',
    legalKnowledge: 'Legal Knowledge',
  },
} as const

function formatDate(isoDate: string, locale: Locale) {
  const date = new Date(`${isoDate}T00:00:00Z`)
  return new Intl.DateTimeFormat(locale === 'en' ? 'en-GB' : 'th-TH', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}

function anchorClass() {
  return 'rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-primary transition-colors hover:border-gold/50 hover:text-gold-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold'
}

export function LegalGuidePage({ guide, locale }: { guide: LegalGuide; locale: Locale }) {
  const isEn = locale === 'en'
  const content = guide.content[locale]
  const copy = labels[locale]
  const pageUrl = `${BASE_URL}/${locale}/legal-knowledge/${guide.slug}`

  const articles = (isEn ? englishLegalArticles : legalArticles).filter(
    (article) => article.categoryKey === guide.articleCategoryKey,
  )

  const tocItems = [
    { id: 'steps', label: copy.toc.steps },
    { id: 'documents', label: copy.toc.documents },
    { id: 'key-points', label: copy.toc.keyPoints },
    { id: 'faq', label: copy.toc.faq },
    { id: 'statutes', label: copy.toc.statutes },
    { id: 'services', label: copy.toc.services },
    ...(articles.length > 0 ? [{ id: 'articles', label: copy.toc.articles }] : []),
  ]

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: content.title,
    description: content.description,
    inLanguage: isEn ? 'en-US' : 'th-TH',
    dateModified: guide.updated,
    author: {
      '@type': 'Organization',
      name: isEn ? 'Thiangtham Law Office' : 'สำนักกฎหมายเที่ยงธรรมทนายความ',
      url: `${BASE_URL}/${locale}`,
    },
    publisher: {
      '@type': 'Organization',
      name: isEn ? 'Thiangtham Law Office' : 'สำนักกฎหมายเที่ยงธรรมทนายความ',
      logo: { '@type': 'ImageObject', url: `${BASE_URL}/law-office-logo.png` },
    },
    mainEntityOfPage: pageUrl,
    image: `${BASE_URL}/law-office-hero.png`,
  }

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: content.faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: copy.home, item: `${BASE_URL}/${locale}` },
      {
        '@type': 'ListItem',
        position: 2,
        name: copy.legalKnowledge,
        item: `${BASE_URL}/${locale}/legal-knowledge`,
      },
      { '@type': 'ListItem', position: 3, name: content.title, item: pageUrl },
    ],
  }

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <PageHero
        title={content.title}
        description={content.description}
        crumbs={[
          { href: '/', label: copy.home },
          { href: '/legal-knowledge', label: copy.legalKnowledge },
          { label: content.title },
        ]}
        locale={locale}
      />

      <section className="border-b border-border bg-secondary/25 py-5">
        <Container>
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <p className="text-xs font-semibold leading-6 text-muted-foreground sm:text-sm">
              {copy.updated} {formatDate(guide.updated, locale)} · {content.readTime} · {copy.reviewedBy}
            </p>
            <nav aria-label={copy.tocLabel} className="flex flex-wrap gap-2">
              {tocItems.map((item) => (
                <a key={item.id} href={`#${item.id}`} className={anchorClass()}>
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container className="max-w-4xl">
          <div className="rounded-xl border border-gold/40 bg-card p-6 shadow-card md:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold-ink">
              {copy.quickAnswer}
            </p>
            <p className="mt-3 text-pretty text-lg leading-8 text-foreground md:text-xl md:leading-9">
              {content.quickAnswer}
            </p>
          </div>
        </Container>
      </section>

      <section id="steps" className="scroll-mt-28 border-t border-border py-14 md:py-20">
        <Container>
          <SectionHeading title={copy.stepsTitle} description={copy.stepsDescription} />
          <ol className="mt-10 border-t border-border">
            {content.steps.map((step, index) => (
              <li
                key={step.title}
                className="grid gap-3 border-b border-border py-7 sm:grid-cols-[72px_minmax(0,1fr)] sm:gap-6"
              >
                <span
                  className="font-serif text-3xl font-bold leading-none text-gold-ink"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-serif text-xl font-bold leading-snug text-primary md:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-[68ch] text-base leading-8 text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="documents" className="scroll-mt-28 border-y border-border bg-secondary/25 py-14 md:py-20">
        <Container>
          <SectionHeading title={copy.documentsTitle} description={copy.documentsDescription} />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {content.documentGroups.map((group) => (
              <div key={group.title} className="rounded-xl border border-border bg-card p-6 shadow-card">
                <h3 className="font-serif text-xl font-bold leading-snug text-primary">{group.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-7 text-muted-foreground">
                      <Check className="mt-1 size-4 shrink-0 text-gold-ink" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="key-points" className="scroll-mt-28 py-14 md:py-20">
        <Container className="max-w-4xl">
          <SectionHeading title={copy.keyPointsTitle} description={copy.keyPointsDescription} />
          <div className="mt-10 space-y-12">
            {content.sections.map((section) => (
              <section key={section.heading}>
                <h3 className="text-balance font-serif text-2xl font-bold leading-snug text-primary md:text-[1.75rem]">
                  {section.heading}
                </h3>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="mt-4 text-base leading-8 text-muted-foreground md:text-[1.0625rem]">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-5 space-y-3">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-base leading-8 text-muted-foreground">
                        <span className="mt-3.5 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </Container>
      </section>

      <section id="faq" className="scroll-mt-28 border-t border-border py-14 md:py-20">
        <Container className="max-w-4xl">
          <SectionHeading title={copy.faqTitle} description={copy.faqDescription} />
          <div className="mt-8">
            <FAQAccordion items={content.faqs.map((item) => ({ q: item.q, a: item.a }))} />
          </div>
        </Container>
      </section>

      <section id="statutes" className="scroll-mt-28 border-y border-border bg-secondary/25 py-14 md:py-20">
        <Container>
          <SectionHeading title={copy.statutesTitle} description={copy.statutesDescription} />
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {guide.statutes.map((statute) => (
              <article
                key={statute.id}
                className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-card"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="gold">{statute.section}</Badge>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    {statute.lawShort}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-xl font-bold leading-snug text-primary">
                  {isEn ? statute.topicEn : statute.topic}
                </h3>
                <p className="mt-1.5 text-xs font-semibold text-muted-foreground">{statute.lawTitle}</p>
                <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">
                  {isEn ? statute.summaryEn : statute.summary}
                </p>

                {statute.coCited && statute.coCited.length > 0 && (
                  <div className="mt-5 border-t border-border pt-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                      {copy.coCitedLabel}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {statute.coCited.map((item) => (
                        <a
                          key={`${item.ref}-${item.lawShortEn}`}
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/40 px-3 py-1 text-xs font-semibold text-primary transition-colors hover:border-gold/60 hover:text-gold-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                        >
                          {item.ref} {isEn ? item.lawShortEn : item.lawShort}
                          <span className="font-normal text-muted-foreground">
                            · {copy.coCitedCount(item.count)}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {statute.cases && statute.cases.length > 0 && (
                  <div className="mt-5 border-t border-border pt-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                      {copy.casesLabel}
                    </p>
                    {statute.cases.map((caseRef) => (
                      <a
                        key={caseRef.caseNo}
                        href={caseRef.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 block rounded-lg border border-border bg-secondary/25 p-3.5 transition-colors hover:border-gold/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                      >
                        <span className="text-xs font-bold text-gold-ink">
                          {copy.caseLabel} {caseRef.caseNo}
                        </span>
                        <span className="mt-1 block text-sm leading-7 text-muted-foreground">
                          {isEn ? caseRef.noteEn : caseRef.note}
                        </span>
                      </a>
                    ))}
                  </div>
                )}

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                  <a
                    href={statute.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-sm text-xs font-bold text-primary underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    {copy.viewStatute}
                    <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
                  </a>
                  <span className="text-[11px] font-medium text-muted-foreground">{copy.sourceCredit}</span>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-8 rounded-xl border border-gold/30 bg-secondary/70 p-5 text-sm leading-7 text-muted-foreground">
            {copy.statutesDisclaimer}
          </p>
        </Container>
      </section>

      <section id="services" className="scroll-mt-28 py-14 md:py-20">
        <Container>
          <SectionHeading title={copy.servicesTitle} description={copy.servicesDescription} />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {guide.relatedServices.map((service) => (
              <Link
                key={service.href}
                href={getLocalePath(service.href, locale)}
                className="group flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-card transition-[border-color,box-shadow] duration-200 hover:border-gold/50 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <h3 className="font-serif text-xl font-bold leading-snug text-primary transition-colors group-hover:text-gold-ink">
                  {isEn ? service.labelEn : service.labelTh}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-7 text-muted-foreground">
                  {isEn ? service.descriptionEn : service.descriptionTh}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 border-t border-border pt-4 text-sm font-bold text-primary transition-colors group-hover:text-gold-ink">
                  {copy.viewService}
                  <ArrowRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {articles.length > 0 && (
        <section id="articles" className="scroll-mt-28 border-t border-border py-14 md:py-20">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading title={copy.articlesTitle} description={copy.articlesDescription} />
              <Link
                href={getLocalePath(`/articles?category=${guide.articleCategoryKey}`, locale)}
                className="inline-flex items-center gap-2 rounded-sm text-sm font-bold text-primary transition-colors hover:text-gold-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                {copy.viewAllArticles}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <ArticleCard key={article.slug} article={article} locale={locale} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <CTASection title={content.ctaTitle} description={content.ctaDescription} />
    </main>
  )
}
