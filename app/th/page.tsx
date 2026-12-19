import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, MapPin } from 'lucide-react'
import { ArticleCard } from '@/components/article-card'
import { CTASection } from '@/components/cta-section'
import { Container } from '@/components/container'
import { FAQAccordion } from '@/components/faq-accordion'
import { HeroSection } from '@/components/hero-section'
import { SectionHeading } from '@/components/section-heading'
import { ServiceCard } from '@/components/service-card'
import { legalArticles } from '@/lib/data/articles'
import { homeFaqs } from '@/lib/data/faqs'
import { legalServices } from '@/lib/data/services'

export const metadata: Metadata = {
  title: 'ทนายความอุบลราชธานี ทนายเดชอุดม รับว่าความทั่วราชอาณาจักร | สำนักกฎหมายเที่ยงธรรม (19+ ปี)',
  description:
    'สำนักกฎหมายเที่ยงธรรมทนายความ นำโดยทนายเกษม ฉิมพลี ประสบการณ์กว่า 19 ปี ให้บริการปรึกษากฎหมาย รับว่าความ คดีแพ่ง คดีอาญา คดีที่ดิน คดีมรดก คดีครอบครัว ทั่วจังหวัดอุบลราชธานีและทั่วราชอาณาจักร',
  alternates: {
    canonical: 'https://www.thiangthamlaw.com/th',
  },
}

const servicePreviewSlugs = ['contracts', 'business', 'tax', 'visa-foreign-documents', 'labor'] as const

const casePreviewItems = [
  {
    title: 'คดีแพ่ง',
    description: 'ข้อพิพาทสัญญา หนี้สิน ค่าเสียหาย และสิทธิเรียกร้องทางแพ่ง',
  },
  {
    title: 'คดีอาญา',
    description: 'การสอบสวน การแจ้งความ การแก้ข้อกล่าวหา และการต่อสู้คดี',
  },
  {
    title: 'คดีครอบครัว',
    description: 'หย่า อำนาจปกครองบุตร ค่าอุปการะเลี้ยงดู และทรัพย์สินร่วม',
  },
  {
    title: 'คดีมรดก',
    description: 'ผู้จัดการมรดก พินัยกรรม การแบ่งทรัพย์ และสิทธิทายาท',
  },
  {
    title: 'คดีที่ดิน',
    description: 'เขตที่ดิน สิทธิครอบครอง การรุกล้ำ และข้อพิพาทเกี่ยวกับกรรมสิทธิ์',
  },
  {
    title: 'คดีเช็ค',
    description: 'เช็คเด้ง การเรียกชำระหนี้ และเอกสารประกอบการดำเนินคดี',
  },
] as const

const trustIndicators = [
  {
    title: 'ก่อตั้งเมื่อปี พ.ศ. 2550',
    description: 'สำนักงานที่ดำเนินงานต่อเนื่องและมีแนวทางทำงานชัดเจน',
  },
  {
    title: 'ประสบการณ์มากกว่า 19 ปี',
    description: 'ประสบการณ์ทำงานทางกฎหมายที่ใช้ประเมินเรื่องได้รอบด้าน',
  },
  {
    title: 'ทีมทนายความและที่ปรึกษา',
    description: 'ทำงานร่วมกันตามบทบาท เพื่อดูแลข้อเท็จจริงและเอกสารของแต่ละเรื่อง',
  },
  {
    title: 'รับว่าความทั่วราชอาณาจักร',
    description: 'รองรับงานคดีและงานให้คำปรึกษาตามลักษณะของเรื่องและพื้นที่ที่เกี่ยวข้อง',
  },
  {
    title: 'รักษาความลับของลูกความ',
    description: 'ดูแลข้อมูลและเอกสารด้วยความระมัดระวังตามมาตรฐานวิชาชีพ',
  },
] as const

const processSteps = [
  {
    title: 'ติดต่อสำนักงาน',
    description: 'แจ้งช่องทางที่สะดวก โทรศัพท์ Line หรืออีเมลของสำนักงาน',
  },
  {
    title: 'แจ้งข้อเท็จจริงเบื้องต้น',
    description: 'สรุปเหตุการณ์ คู่กรณี และเอกสารที่มีอยู่ในตอนนี้',
  },
  {
    title: 'ตรวจเอกสารและประเมินแนวทาง',
    description: 'พิจารณาข้อเท็จจริง เอกสาร และประเด็นทางกฎหมายที่เกี่ยวข้อง',
  },
  {
    title: 'วางแผนการดำเนินงาน',
    description: 'กำหนดขอบเขตงาน ขั้นตอน และเอกสารที่ต้องเตรียมต่อ',
  },
  {
    title: 'ดำเนินการตามขั้นตอนกฎหมาย',
    description: 'ทำงานตามแนวทางที่ตกลงไว้และติดตามความคืบหน้าอย่างเป็นระบบ',
  },
] as const

const whyPoints = [
  'วิเคราะห์ข้อเท็จจริงและพยานหลักฐาน',
  'ตรวจสอบเอกสารอย่างรอบคอบ',
  'สื่อสารขั้นตอนอย่างชัดเจน',
  'รักษาความลับของลูกความ',
  'ไม่รับประกันผลคดีเกินจริง',
] as const

const localScopePoints = [
  {
    lead: 'ปรึกษากฎหมายเบื้องต้น:',
    text: 'ตรวจสอบประเด็นและข้อกฎหมายก่อนเริ่มดำเนินคดี',
  },
  {
    lead: 'ตรวจเอกสารและข้อเท็จจริง:',
    text: 'ประเมินพยานหลักฐานและเอกสารของลูกความอย่างรัดกุม',
  },
  {
    lead: 'วางแนวทางดำเนินคดี:',
    text: 'กำหนดขั้นตอนและแผนการต่อสู้คดีหรือดำเนินงานด้านเอกสาร',
  },
  {
    lead: 'คดีแพ่ง คดีอาญา คดีครอบครัว มรดก ที่ดิน:',
    text: 'รับว่าความคดีความครอบคลุมและอรรถคดีทั่วไป',
  },
  {
    lead: 'รับว่าความทั่วราชอาณาจักร:',
    text: 'อำนวยความสะดวกในพื้นที่ใกล้เคียงและทั่วประเทศตามลักษณะคดี',
  },
] as const

const servicePreviewItems = legalServices.filter((service) =>
  servicePreviewSlugs.includes(service.slug as (typeof servicePreviewSlugs)[number]),
)

export default function HomePage() {
  return (
    <main className="overflow-x-hidden">
      <HeroSection />

      <section className="border-b border-border py-16 md:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-start">
            <div>
              <SectionHeading
                title="ทนายความในเดชอุดม อุบลราชธานี"
                description="สำนักงานกฎหมายเที่ยงธรรมทนายความตั้งอยู่ในอำเภอเดชอุดม จังหวัดอุบลราชธานี ให้บริการปรึกษากฎหมาย ตรวจข้อเท็จจริง ประเมินแนวทางคดี และดำเนินคดีตามขั้นตอนของกฎหมาย สำหรับประชาชนในพื้นที่เดชอุดม อุบลราชธานี และพื้นที่ใกล้เคียง พร้อมทั้งรับว่าความทั่วราชอาณาจักรตามขอบเขตวิชาชีพทนายความ"
              />
              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                <Link
                  href="/th/lawyer-det-udom"
                  className="inline-flex items-center gap-1.5 rounded-sm text-primary transition-colors hover:text-gold-ink"
                >
                  <MapPin className="size-4 text-gold-ink" aria-hidden="true" />
                  ทนายความเดชอุดม
                </Link>
                <Link
                  href="/th/lawyer-ubon-ratchathani"
                  className="inline-flex items-center gap-1.5 rounded-sm text-primary transition-colors hover:text-gold-ink"
                >
                  <MapPin className="size-4 text-gold-ink" aria-hidden="true" />
                  ทนายความอุบลราชธานี
                </Link>
                <Link
                  href="/th/lawyer-near-me"
                  className="inline-flex items-center gap-1.5 rounded-sm text-primary transition-colors hover:text-gold-ink"
                >
                  <MapPin className="size-4 text-gold-ink" aria-hidden="true" />
                  ทนายใกล้ฉัน 25 อำเภอ
                </Link>
                <Link
                  href="/th/services"
                  className="inline-flex items-center gap-1.5 rounded-sm text-primary transition-colors hover:text-gold-ink"
                >
                  ปรึกษากฎหมาย
                  <ArrowRight className="size-4 text-gold-ink" aria-hidden="true" />
                </Link>
                <Link
                  href="/th/contact"
                  className="inline-flex items-center gap-1.5 rounded-sm text-primary transition-colors hover:text-gold-ink"
                >
                  ติดต่อสำนักงาน
                  <ArrowRight className="size-4 text-gold-ink" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div>
              <h2 className="font-serif text-xl font-bold text-primary">
                ขอบเขตการดำเนินงานในพื้นที่เดชอุดม อุบลราชธานี
              </h2>
              <ul className="mt-5 divide-y divide-border border-t border-border">
                {localScopePoints.map((item) => (
                  <li key={item.lead} className="py-4 text-sm leading-7 text-muted-foreground">
                    <strong className="font-semibold text-primary">{item.lead}</strong> {item.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container>
          <SectionHeading
            title="สิ่งที่ลูกความเห็นได้ทันทีจากสำนักงานนี้"
            description="ข้อมูลสำคัญที่ช่วยให้ผู้มาติดต่อเข้าใจตัวตนของสำนักงานและรูปแบบการทำงานก่อนเริ่มปรึกษา"
          />
          <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
            {trustIndicators.map((item) => (
              <article key={item.title} className="border-t border-gold/50 pt-4">
                <h3 className="font-serif text-lg font-bold leading-snug text-primary">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-secondary/25 py-16 md:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
            <div>
              <SectionHeading
                title="บริการหลักด้านงานเอกสารและที่ปรึกษา"
                description="งานที่ไม่ใช่การฟ้องคดีโดยตรง แต่มีผลต่อความพร้อมของข้อเท็จจริง สัญญา และเอกสารที่ใช้ในทางกฎหมาย"
              />
              <div className="mt-8 border-t border-border pt-6">
                <p className="text-sm font-semibold text-primary">
                  เหมาะสำหรับผู้ที่ต้องการ:
                </p>
                <ul className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
                  {[
                    'ตรวจร่างและตรวจเอกสารก่อนลงนาม',
                    'จัดเตรียมเอกสารธุรกิจ ภาษี และเอกสารต่างประเทศ',
                    'ได้แนวทางเบื้องต้นก่อนเริ่มดำเนินงานหรือเจรจา',
                  ].map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-[0.65rem] size-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="pt-6">
                  <Link
                    href="/th/services"
                    className="inline-flex items-center gap-2 rounded-sm text-sm font-bold text-primary transition-colors hover:text-gold-ink"
                  >
                    ดูบริการทั้งหมด
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {servicePreviewItems.map((service) => (
                <ServiceCard key={service.slug} service={service} />
              ))}
              <Link
                href="/th/services"
                className="group flex h-full min-h-[210px] flex-col justify-between rounded-xl border border-dashed border-gold/50 bg-secondary/25 p-6 transition-colors hover:border-gold hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:p-7"
              >
                <span className="font-serif text-2xl font-bold leading-snug text-primary transition-colors group-hover:text-gold-ink">
                  ดูบริการทั้งหมด
                </span>
                <span className="mt-6 inline-flex items-center gap-2 border-t border-border pt-4 text-xs font-bold uppercase tracking-wider text-primary">
                  เปิดหน้าบริการ
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
            <div>
              <SectionHeading
                title="หมวดคดีที่สำนักงานรับดำเนินการ"
                description="ภาพรวมหมวดคดีที่พบบ่อย เพื่อให้ผู้ติดต่อเลือกเส้นทางการปรึกษาได้ง่ายขึ้น"
              />
              <div className="mt-8 border-t border-border pt-6">
                <p className="max-w-md text-sm leading-7 text-muted-foreground">
                  หากเรื่องของท่านเกี่ยวข้องกับข้อพิพาทหรือการดำเนินคดี กรุณาเตรียมข้อเท็จจริง เอกสาร
                  และลำดับเหตุการณ์ให้พร้อม เพื่อให้การประเมินแนวทางเป็นไปอย่างถูกต้อง
                </p>
                <Link
                  href="/th/case-studies"
                  className="mt-6 inline-flex items-center gap-2 rounded-sm text-sm font-bold text-primary transition-colors hover:text-gold-ink"
                >
                  ดูแนวทางงานคดี
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="grid gap-x-8 sm:grid-cols-2">
              {casePreviewItems.map((item) => (
                <article key={item.title} className="border-t border-border py-5">
                  <h3 className="font-serif text-xl font-bold text-primary">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-primary py-16 text-primary-foreground md:py-20">
        <Container>
          <SectionHeading
            light
            title="เหตุผลที่ลูกความเลือกสำนักงานนี้"
            description="ใช้แนวทางที่เน้นข้อเท็จจริง เอกสาร และความชัดเจนของขั้นตอน มากกว่าคำโฆษณา"
          />
          <div className="mt-10 grid gap-x-8 gap-y-4 border-t border-white/15 pt-6 md:grid-cols-2 lg:grid-cols-5">
            {whyPoints.map((point) => (
              <div key={point} className="flex gap-3">
                <span className="mt-[0.65rem] size-1.5 shrink-0 rounded-full bg-gold-on-dark" aria-hidden="true" />
                <p className="text-sm font-medium leading-7 text-primary-foreground/90">{point}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-secondary/25 py-16 md:py-20">
        <Container>
          <SectionHeading
            title="ขั้นตอนการทำงาน"
            description="ลำดับการทำงานที่ทำให้ลูกความเห็นภาพตั้งแต่การติดต่อครั้งแรกจนถึงการดำเนินงานต่อเนื่อง"
          />
          <ol className="mt-10 grid gap-x-8 gap-y-8 border-t border-border pt-8 md:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step, index) => (
              <li key={step.title}>
                <span className="font-serif text-2xl font-bold text-gold-ink" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 font-serif text-xl font-bold leading-snug text-primary">{step.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{step.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              title="บทความล่าสุด"
              description="บทความและคู่มือสั้น ๆ ที่ช่วยให้ผู้ติดต่อเตรียมตัวก่อนปรึกษาสำนักงาน"
            />
            <Link
              href="/th/articles"
              className="inline-flex items-center gap-2 rounded-sm text-sm font-bold text-primary transition-colors hover:text-gold-ink"
            >
              ดูบทความทั้งหมด
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {legalArticles.slice(0, 3).map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-primary py-16 text-primary-foreground md:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <SectionHeading
                light
                title="คำถามที่พบบ่อย"
                description="คำถามพื้นฐานที่ช่วยให้ผู้ติดต่อเตรียมข้อมูลให้พร้อมก่อนพูดคุยกับสำนักงาน"
              />
              <div className="mt-8 max-w-md border-t border-white/15 pt-6">
                <p className="text-sm leading-7 text-primary-foreground/85">
                  หากยังไม่แน่ใจว่าควรเริ่มจากตรงไหน สามารถโทรหรือส่ง Line มาสอบถามเบื้องต้นได้ก่อน
                </p>
                <Link
                  href="/th/contact"
                  className="mt-6 inline-flex items-center gap-2 rounded-sm text-sm font-bold text-gold-on-dark transition-colors hover:text-white"
                >
                  ติดต่อสำนักงาน
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div>
              <FAQAccordion items={homeFaqs} />
            </div>
          </div>
        </Container>
      </section>

      <CTASection
        title="ต้องการให้ทีมงานช่วยประเมินเรื่องของคุณ?"
        description="โทร Line หรือส่งรายละเอียดเบื้องต้นมาให้สำนักงานตรวจสอบก่อนนัดหมายได้"
      />
    </main>
  )
}
