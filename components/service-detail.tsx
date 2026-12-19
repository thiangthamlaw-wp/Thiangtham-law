import { CheckCircle2, FileText, Info } from 'lucide-react'
import { Container } from '@/components/container'
import { CTASection } from '@/components/cta-section'
import { PageHero } from '@/components/page-hero'
import { LegalBasisList } from '@/components/legal-basis-list'
import type { LegalService } from '@/lib/data/services'
import { serviceLegalBasis } from '@/lib/data/legal-basis'

export function ServiceDetail({
  service,
  locale = 'th',
}: {
  service: LegalService
  locale?: 'th' | 'en'
}) {
  const isEnglish = locale === 'en'
  const homeHref = isEnglish ? '/en' : '/'
  const servicesHref = isEnglish ? '/en/services' : '/services'
  const legalBasis = (serviceLegalBasis[service.slug] ?? { th: [], en: [] })[locale]

  return (
    <main>
      <PageHero
        title={service.title}
        description={service.description}
        locale={locale}
        crumbs={[
          { href: homeHref, label: isEnglish ? 'Home' : 'หน้าแรก' },
          { href: servicesHref, label: isEnglish ? 'Legal Services' : 'บริการกฎหมาย' },
          { label: service.title },
        ]}
      />

      <section className="py-14 md:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
            <div className="space-y-8">
              <section aria-label={isEnglish ? 'Summary' : 'สรุปสั้น'} className="border-t border-gold pt-4">
                <p className="text-sm font-semibold text-muted-foreground">
                  {isEnglish ? 'In short' : 'สรุปสั้น'}
                </p>
                <p className="mt-2 max-w-3xl leading-8 text-primary">
                  {isEnglish
                    ? `Thiangtham Law Office (19+ years) advises and represents clients in ${service.title} across Thailand. Send your facts and documents for an initial assessment before filing or responding. Call +66 82 377 2404`
                    : `สำนักกฎหมายเที่ยงธรรมทนายความ (ประสบการณ์กว่า 19 ปี) ให้คำปรึกษาและรับว่าความเรื่อง${service.title}ทั่วราชอาณาจักร ส่งข้อเท็จจริงและเอกสารเพื่อประเมินเบื้องต้นก่อนฟ้องหรือต่อสู้คดี โทร 082-377-2404`}
                </p>
              </section>

              <section className="border-t border-border pt-6">
                <h2 className="font-serif text-2xl font-bold text-primary">
                  {isEnglish ? 'Service Overview' : 'ภาพรวมบริการ'}
                </h2>
                <p className="mt-4 max-w-[68ch] leading-8 text-muted-foreground">{service.overview}</p>
              </section>

              <section aria-label={isEnglish ? 'Plaintiff and defendant' : 'ฝั่งโจทก์และจำเลย'} className="grid gap-x-8 gap-y-8 border-t border-border pt-6 sm:grid-cols-2">
                <div>
                  <h3 className="font-serif text-lg font-bold text-primary">
                    {isEnglish ? 'Plaintiff: want to file suit?' : `ฝั่งโจทก์: อยากฟ้อง${service.title}?`}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    {isEnglish
                      ? 'We review facts and evidence, draft the complaint, file with the competent court, and pursue your claim through mediation, trial, and enforcement.'
                      : 'ทีมงานตรวจข้อเท็จจริงและพยานหลักฐาน ร่างคำฟ้อง ยื่นฟ้องต่อศาลที่มีเขตอำนาจ และดำเนินคดีตั้งแต่ไกล่เกลี่ย สืบพยาน จนถึงบังคับคดี'}
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-primary">
                    {isEnglish ? 'Defendant: being sued?' : `ฝั่งจำเลย: โดนฟ้อง${service.title}?`}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    {isEnglish
                      ? 'We examine the complaint, file a timely answer, raise defenses, negotiate settlement, and fight the case in court within every deadline.'
                      : 'ทีมงานตรวจคำฟ้อง ยื่นคำให้การแก้ต่างให้ทันกำหนด ยกข้อต่อสู้ เจรจาไกล่เกลี่ย และสู้คดีในศาลทุกขั้นตอน ไม่ให้เสียสิทธิเพราะขาดนัด'}
                  </p>
                </div>
              </section>

              <section className="border-t border-border pt-6">
                <h2 className="font-serif text-2xl font-bold text-primary">
                  {isEnglish ? 'Common Legal Issues' : 'ปัญหาที่พบบ่อย'}
                </h2>
                <ul className="mt-5 divide-y divide-border border-t border-border">
                  {service.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-3 py-3 text-sm leading-6 text-foreground/90">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-gold-ink" aria-hidden="true" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <LegalBasisList entries={legalBasis} locale={locale} className="mt-4 border-t border-border pt-8" />

              {service.note && (
                <section className="mt-4 border-t border-border pt-8">
                  <div className="flex items-center gap-2.5">
                    <Info className="size-5 shrink-0 text-gold-ink" aria-hidden="true" />
                    <h2 className="font-serif text-xl font-bold text-primary">{service.noteTitle}</h2>
                  </div>
                  <p className="mt-3 max-w-[68ch] leading-7 text-muted-foreground">{service.note}</p>
                </section>
              )}

              <section aria-label={isEnglish ? 'Frequently asked questions' : 'คำถามที่พบบ่อย'} className="mt-4 border-t border-border pt-8">
                <h2 className="font-serif text-2xl font-bold text-primary">
                  {isEnglish ? 'Frequently Asked Questions' : 'คำถามที่พบบ่อย'}
                </h2>
                <div className="mt-5 divide-y divide-border border-y border-border">
                  <details className="group py-4">
                    <summary className="cursor-pointer list-none font-semibold leading-7 text-primary marker:hidden">
                      {isEnglish
                        ? `What documents should I prepare for ${service.title}?`
                        : `ต้องเตรียมเอกสารอะไรก่อนปรึกษาเรื่อง${service.title}?`}
                    </summary>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">{service.documentsToPrepare.join(' ')}</p>
                  </details>
                  <details className="group py-4">
                    <summary className="cursor-pointer list-none font-semibold leading-7 text-primary marker:hidden">
                      {isEnglish ? 'How much does it cost?' : 'ค่าบริการคิดอย่างไร?'}
                    </summary>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {isEnglish
                        ? 'Initial consultation is free. Representation fees depend on case type, complexity, evidence, court level, and agreed scope. Our team always confirms the scope and fees before starting work.'
                        : 'ปรึกษาเบื้องต้นฟรี ส่วนค่าบริการรับว่าความขึ้นอยู่กับประเภทเรื่อง ความซับซ้อนของข้อเท็จจริง เอกสาร ชั้นศาล และขอบเขตงานที่ตกลงกัน ทีมงานจะแจ้งก่อนเริ่มงานทุกครั้ง'}
                    </p>
                  </details>
                  <details className="group py-4">
                    <summary className="cursor-pointer list-none font-semibold leading-7 text-primary marker:hidden">
                      {isEnglish ? 'Do you take cases outside Ubon Ratchathani?' : 'รับทำคดีต่างจังหวัดหรือไม่?'}
                    </summary>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {isEnglish
                        ? 'Yes. The office is in Det Udom, Ubon Ratchathani, and represents clients in courts nationwide across all 77 provinces, including online consultation via phone and LINE.'
                        : 'สำนักงานตั้งอยู่ที่อำเภอเดชอุดม จังหวัดอุบลราชธานี และรับว่าความทั่วราชอาณาจักรทั้ง 77 จังหวัด พร้อมปรึกษากฎหมายออนไลน์ทางโทรศัพท์และ LINE'}
                    </p>
                  </details>
                </div>
              </section>

              <section className="mt-4 rounded-2xl bg-primary p-6 text-primary-foreground md:p-8">
                <h2 className="font-serif text-2xl font-bold text-gold-on-dark">
                  {isEnglish ? 'How Our Office Can Help' : 'สำนักงานช่วยอะไรได้บ้าง'}
                </h2>
                <ul className="mt-5 grid gap-4">
                  {service.help.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-gold-on-dark" aria-hidden="true" />
                      <p className="leading-7 text-primary-foreground/90">{item}</p>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <aside className="h-fit border-t-2 border-gold pt-5 lg:sticky lg:top-28">
              <div className="flex items-center gap-2.5">
                <FileText className="size-5 shrink-0 text-gold-ink" aria-hidden="true" />
                <h2 className="font-serif text-xl font-bold text-primary">
                  {isEnglish ? 'Documents to Prepare' : 'เอกสารที่ควรเตรียม'}
                </h2>
              </div>
              <ul className="mt-5 space-y-4">
                {service.documentsToPrepare.map((document) => (
                  <li key={document} className="flex items-start gap-3 text-sm leading-6 text-muted-foreground">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                    {document}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-border pt-5 text-xs leading-6 text-muted-foreground">
                {isEnglish
                  ? 'If your documents are incomplete, send what you have and our team can advise what else may be needed.'
                  : 'หากเอกสารยังไม่ครบ สามารถส่งรายละเอียดที่มีเพื่อให้ทีมงานช่วยแนะนำรายการเพิ่มเติมได้'}
              </p>
            </aside>
          </div>
        </Container>
      </section>

      <CTASection
        title={isEnglish ? `Need advice about ${service.title}?` : `ต้องการปรึกษาเรื่อง${service.title}?`}
      />
    </main>
  )
}
