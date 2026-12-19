import Link from 'next/link'
import { ArrowRight, Clock3 } from 'lucide-react'
import { Container } from '@/components/container'
import { SectionHeading } from '@/components/section-heading'
import { legalGuides } from '@/lib/data/legal-guides'
import { getLocalePath, type Locale } from '@/lib/i18n-config'

export function LegalGuidesDirectory({ locale }: { locale: Locale }) {
  const isEn = locale === 'en'

  return (
    <section id="guides" className="scroll-mt-28 py-14 md:py-20">
      <Container>
        <SectionHeading
          title={isEn ? 'Public Legal Guides' : 'คู่มือประชาชน'}
          description={
            isEn
              ? 'Practical guides explaining the steps, documents, and key points to prepare before you consult a lawyer.'
              : 'คู่มือเชิงปฏิบัติที่อธิบายขั้นตอน เอกสาร และประเด็นสำคัญ เพื่อช่วยเตรียมตัวก่อนปรึกษาทนายความ'
          }
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {legalGuides.map((guide) => {
            const content = guide.content[locale]
            return (
              <Link
                key={guide.slug}
                href={getLocalePath(`/legal-knowledge/${guide.slug}`, locale)}
                className="group flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-card transition-[border-color,box-shadow] duration-200 hover:border-gold/50 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:p-7"
              >
                <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                  <Clock3 className="size-4 text-gold-ink" aria-hidden="true" />
                  {content.readTime}
                </span>
                <h3 className="mt-4 text-balance font-serif text-2xl font-bold leading-[1.25] text-primary transition-colors duration-200 group-hover:text-gold-ink">
                  {content.title}
                </h3>
                <p className="mt-3 flex-1 text-pretty text-base leading-relaxed text-muted-foreground">
                  {content.description}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 border-t border-border pt-4 text-sm font-bold text-primary transition-colors duration-200 group-hover:text-gold-ink">
                  {isEn ? 'Read the guide' : 'อ่านคู่มือ'}
                  <ArrowRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
