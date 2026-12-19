import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, FileText, Gavel } from 'lucide-react'

export const metadata: Metadata = {
  title: 'หาทนาย จ้างทนาย ปรึกษาคดีแพ่ง อาญา ครอบครัว มรดก ที่ดิน | บริการทั้งหมด',
  description:
    'หาทนาย จ้างทนาย ปรึกษากฎหมายออนไลน์ คดีแพ่ง คดีอาญา คดีครอบครัว ฟ้องหย่า ฟ้องชู้ มรดก ผู้จัดการมรดก คดีที่ดิน เช็คเด้ง แรงงาน สัญญา ภาษี รับว่าความทั่วราชอาณาจักร โทร 082-377-2404',
  keywords: [
    'หาทนาย',
    'จ้างทนาย',
    'ปรึกษาทนาย',
    'ทนายคดีแพ่ง',
    'ทนายคดีอาญา',
    'ทนายฟ้องหย่า',
    'ทนายฟ้องชู้',
    'ทนายจัดการมรดก',
    'ทนายคดีที่ดิน',
    'ทนายคดีเช็ค',
    'ทนายแรงงาน',
    'ร่างและตรวจสัญญา',
  ],
  alternates: {
    canonical: 'https://www.thiangthamlaw.com/th/services',
    languages: {
      'th-TH': 'https://www.thiangthamlaw.com/th/services',
      'en-US': 'https://www.thiangthamlaw.com/en/services',
      'x-default': 'https://www.thiangthamlaw.com/th/services',
    },
  },
  openGraph: {
    title: 'บริการทนายความครบวงจร รับว่าความทั่วราชอาณาจักร',
    description: 'คดีแพ่ง อาญา ครอบครัว มรดก ที่ดิน เช็ค แรงงาน สัญญา ปรึกษากฎหมายออนไลน์ โทร 082-377-2404',
    url: 'https://www.thiangthamlaw.com/th/services',
    siteName: 'สำนักกฎหมายเที่ยงธรรมทนายความ',
    locale: 'th_TH',
    type: 'website',
  },
}
import { Container } from '@/components/container'
import { CTASection } from '@/components/cta-section'
import { PageHero } from '@/components/page-hero'
import { ServiceCard } from '@/components/service-card'
import { SectionHeading } from '@/components/section-heading'
import { getLegalService } from '@/lib/data/services'

const nonLitigationSlugs = [
  'contracts',
  'business',
  'tax',
  'visa-foreign-documents',
]

const litigationSlugs = [
  'civil',
  'criminal',
  'family',
  'inheritance',
  'land',
  'administrative',
  'cheque',
  'anti-corruption',
  'enforcement'
]

function resolveServices(slugs: string[]) {
  return slugs
    .map((slug) => getLegalService(slug))
    .filter((service): service is NonNullable<typeof service> => Boolean(service))
}

const mainServices = resolveServices(nonLitigationSlugs)
const litigationServices = resolveServices(litigationSlugs)

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        title="บริการกฎหมาย"
        description="บริการที่ปรึกษากฎหมายธุรกิจ งานทะเบียน สัญญา ภาษี และบริการด้านเอกสารต่างประเทศครบวงจร"
        crumbs={[{ href: '/', label: 'หน้าแรก' }, { label: 'บริการกฎหมาย' }]}
      />

      {/* Intro Section */}
      <section className="py-20 bg-ivory/30">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="max-w-3xl">
              <h2 className="font-serif text-3xl font-bold text-primary md:text-4xl leading-tight">
                มุ่งเน้นการป้องกันและวางแผนทางกฎหมายอย่างมีระบบ
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                นอกจากการว่าความในศาล สำนักงานกฎหมายเที่ยงธรรมให้ความสำคัญกับการให้คำปรึกษาเพื่อลดความเสี่ยง 
                การจัดทำนิติกรรมสัญญาที่รัดกุม และการประสานงานด้านเอกสารราชการอย่างมืออาชีพ
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/th/contact"
                className="inline-flex h-14 items-center justify-center gap-3 rounded-lg bg-primary px-7 text-base font-bold text-white shadow-card transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
              >
                ปรึกษาเบื้องต้น
                <ArrowRight className="size-5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Main Non-Litigation Services */}
      <section className="py-24">
        <Container>
          <div className="mb-14 text-center">
            <h2 className="font-serif text-4xl font-bold text-primary md:text-5xl">ที่ปรึกษาและงานนิติกรรม</h2>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2">
            {mainServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Container>
      </section>

      {/* Litigation Section (Secondary) */}
      <section className="bg-secondary/10 py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[350px_1fr]">
            <aside>
              <div className="sticky top-32">
                <div className="mb-6 flex items-center gap-3">
                  <Gavel className="size-5 text-gold-ink" aria-hidden="true" />
                  <h2 className="font-serif text-3xl font-bold text-primary">งานคดีและกระบวนการศาล</h2>
                </div>
                <p className="text-lg leading-relaxed text-muted-foreground mb-10">
                  ครอบคลุมการว่าความและการต่อสู้คดีทุกประเภท โดยทีมทนายความที่มีประสบการณ์สูงในแต่ละสาขา
                </p>
                <Link
                  href="/th/case-studies"
                  className="inline-flex items-center gap-2 rounded-sm text-primary font-bold transition-colors hover:text-gold-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  ดูตัวอย่างงานคดี
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </aside>
            <div className="grid gap-6 sm:grid-cols-2">
              {litigationServices.map((service) => (
                <ServiceCard key={service.slug} service={service} />
              ))}
              <Link
                href="/th/contact"
                className="group flex h-full min-h-[210px] flex-col justify-between rounded-xl border border-dashed border-gold/50 bg-secondary/25 p-6 transition-colors hover:border-gold hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:p-7"
              >
                <span className="font-serif text-2xl font-bold leading-snug text-primary transition-colors group-hover:text-gold-ink">
                  มีคดีที่ต้องปรึกษา?
                </span>
                <span className="mt-6 inline-flex items-center gap-2 border-t border-border pt-4 text-xs font-bold uppercase tracking-wider text-primary">
                  เล่าเรื่องให้ทีมงานประเมิน
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Fee Policy Section */}
      <section className="py-24">
        <Container>
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-card md:p-12">
            <div className="absolute right-0 top-0 p-8 opacity-[0.04]" aria-hidden="true">
              <FileText className="size-56" strokeWidth={1} aria-hidden="true" />
            </div>
            <div className="relative z-10">
              <SectionHeading
                title="ความโปร่งใสเรื่องค่าธรรมเนียม"
                description="เราให้ความสำคัญกับความชัดเจนในเรื่องค่าใช้จ่าย เพื่อให้ลูกความสามารถวางแผนงบประมาณได้อย่างแม่นยำ"
              />
              
              <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                {[
                  { title: 'ปรึกษาเบื้องต้น', desc: 'วิเคราะห์ข้อเท็จจริงและเอกสารเบื้องต้นเพื่อประเมินแนวทาง', price: 'ตามขอบเขตงาน' },
                  { title: 'งานนิติกรรมสัญญา', desc: 'ร่างและตรวจสัญญาตามความซับซ้อนและมูลค่าของธุรกิจ', price: 'เริ่มต้นตามตกลง' },
                  { title: 'งานทะเบียนธุรกิจ', desc: 'จดทะเบียนนิติบุคคล ภาษี และเอกสารราชการต่าง ๆ', price: 'ตามอัตราค่าธรรมเนียม' },
                  { title: 'ที่ปรึกษาประจำ', desc: 'บริการดูแลงานกฎหมายรายเดือนสำหรับนิติบุคคลและธุรกิจ', price: 'รายเดือน/รายปี' }
                ].map((item, idx) => (
                  <div key={idx} className="flex flex-col border-t border-border pt-5">
                    <h3 className="font-serif text-xl font-bold text-primary mb-3">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-6">{item.desc}</p>
                    <p className="mt-auto font-bold text-primary">{item.price}</p>
                  </div>
                ))}
              </div>
              
              <p className="mt-12 text-sm text-muted-foreground border-t border-border pt-8 italic">
                * อัตราค่าบริการจะพิจารณาเสนอเป็นลายลักษณ์อักษรหลังได้รับทราบรายละเอียดและข้อเท็จจริงครบถ้วน
              </p>
            </div>
          </div>
        </Container>
      </section>

      <CTASection
        title="ต้องการที่ปรึกษากฎหมายสำหรับธุรกิจของคุณ?"
        description="ติดต่อเพื่อสอบถามข้อมูลเบื้องต้นหรือนัดหมายเข้าพบทีมงานเพื่อปรึกษาหารืออย่างละเอียด"
      />
    </main>
  )
}
