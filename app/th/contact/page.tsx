import type { Metadata } from 'next'
import {
  ArrowRight,
  Clock3,
  ClipboardCheck,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import { Container } from '@/components/container'
import { LineIcon } from '@/components/icons/brand-icons'
import { MapSection } from '@/components/map-section'
import { ReviewsCard } from '@/components/reviews-card'
import { PageHero } from '@/components/page-hero'
import { officeContact } from '@/lib/data/office'

export const metadata: Metadata = {
  title: 'ติดต่อทนาย โทร 082-377-2404 ปรึกษาฟรี | สำนักกฎหมายเที่ยงธรรมทนายความ',
  description: 'ติดต่อสำนักงานกฎหมายเที่ยงธรรมทนายความ เพื่อรับคำปรึกษาเบื้องต้นทางโทรศัพท์ LINE อีเมล หรือนัดหมายเข้าพบเพื่อตรวจสอบเอกสารคดี',
}

export default function ContactPage() {
  const mainContacts = [
    {
      icon: Phone,
      label: 'สายด่วนปรึกษา',
      value: officeContact.phones[0],
      href: `tel:${officeContact.phones[0].replace(/-/g, '')}`,
      description: 'คุยกับทนายโดยตรง',
      primary: true,
    },
    {
      icon: Phone,
      label: 'เบอร์โทรสำรอง',
      numbers: officeContact.phones.slice(1),
      description: 'ติดต่อช่วงเวลาทำการ',
    },
    {
      icon: LineIcon,
      label: 'LINE ID',
      value: officeContact.line,
      href: officeContact.lineUrl,
      description: 'ส่งเอกสารประเมินฟรี',
      primary: true,
    },
    {
      icon: Mail,
      label: 'อีเมล',
      value: officeContact.email,
      href: `mailto:${officeContact.email}`,
      description: 'ส่งรายละเอียดทางการ',
    },
  ]

  return (
    <main className="bg-ivory/20">
      <PageHero
        title="ติดต่อและปรึกษาคดี"
        description="เริ่มจากการรับฟังข้อเท็จจริงและตรวจเอกสารเบื้องต้น เพื่อให้ท่านทราบแนวทางและสิทธิของท่านอย่างชัดเจน"
        crumbs={[{ href: '/', label: 'หน้าแรก' }, { label: 'ติดต่อเรา' }]}
      />

      <section className="py-16 md:py-20">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {mainContacts.map((item) => {
              const ItemIcon = item.icon
              if ('numbers' in item && item.numbers) {
                return (
                  <div key={item.label} className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-card">
                    <span className="flex size-10 items-center justify-center rounded-lg bg-secondary text-primary">
                      <ItemIcon className="size-5" aria-hidden="true" />
                    </span>
                    <p className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">{item.label}</p>
                    <div className="mt-1.5 flex flex-col gap-1">
                      {item.numbers.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/-/g, '')}`}
                          className="w-fit break-all rounded-sm font-serif text-lg font-bold text-primary transition-colors hover:text-gold-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                        >
                          {phone}
                        </a>
                      ))}
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                  </div>
                )
              }
              return (
                <a
                  key={`${item.label}-${item.value}`}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className={`group flex flex-col rounded-xl border bg-card p-6 shadow-card transition-colors hover:border-gold/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                    item.primary ? 'border-gold/50' : 'border-border'
                  }`}
                >
                  <span className={`flex size-10 items-center justify-center rounded-lg ${item.primary ? 'bg-primary text-gold-on-dark' : 'bg-secondary text-primary'}`}>
                    <ItemIcon className="size-5" aria-hidden="true" />
                  </span>
                  <p className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">{item.label}</p>
                  <p className="mt-1.5 break-all font-serif text-lg font-bold text-primary transition-colors group-hover:text-gold-ink">
                    {item.value}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                </a>
              )
            })}
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-8">
              <div className="relative overflow-hidden rounded-2xl bg-primary p-8 text-white">
                <div className="absolute right-0 top-0 p-6 opacity-10" aria-hidden="true">
                  <Clock3 className="size-28" strokeWidth={1} aria-hidden="true" />
                </div>
                <div className="relative z-10">
                  <div className="mb-6 flex items-center gap-3">
                    <Clock3 className="size-5 text-gold-on-dark" aria-hidden="true" />
                    <h2 className="font-serif text-2xl font-bold">เวลาทำการ</h2>
                  </div>
                  <div className="space-y-3">
                    <p className="font-bold text-gold-on-dark">จันทร์ – อาทิตย์</p>
                    <p className="text-white/85">{officeContact.hours.split(' เวลา ')[1]}</p>
                    <p className="mt-5 border-t border-white/15 pt-5 text-sm leading-7 text-white/75">
                      * กรุณานัดหมายล่วงหน้าเพื่อให้ทนายความประจำสำนักงานเตรียมรับเรื่องและตรวจสอบเอกสารได้อย่างครบถ้วน
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-card p-8 shadow-card">
                <div className="mb-6 flex items-center gap-3">
                  <ClipboardCheck className="size-5 text-gold-ink" aria-hidden="true" />
                  <h2 className="font-serif text-2xl font-bold text-primary">เตรียมความพร้อมก่อนปรึกษา</h2>
                </div>
                <ul className="space-y-4">
                  {[
                    'บัตรประชาชนหรือข้อมูลผู้ติดต่อ',
                    'สัญญาหรือเอกสารที่เป็นประเด็นปัญหา',
                    'หมายศาลหรือหนังสือบอกกล่าว (ถ้ามี)',
                    'ลำดับเหตุการณ์พร้อมวันที่โดยประมาณ',
                  ].map((text) => (
                    <li key={text} className="flex items-start gap-3 text-base font-medium text-muted-foreground">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-border pt-5 text-sm leading-7 text-muted-foreground">
                  สามารถโทรหรือส่งสำเนาเอกสารเบื้องต้นทาง LINE หรืออีเมลของสำนักงานได้ก่อนนัดหมาย
                </p>
              </div>
            </div>

            <div className="space-y-8">
              <ReviewsCard />

              <div className="border-t border-border pt-6">
                <div className="flex gap-4">
                  <ShieldCheck className="mt-0.5 size-5 shrink-0 text-gold-ink" aria-hidden="true" />
                  <div className="space-y-2">
                    <h2 className="font-bold text-primary">การรักษาความลับและข้อมูลส่วนบุคคล</h2>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      สำนักงานยึดถือจรรยาบรรณวิชาชีพในการรักษาความลับของลูกความอย่างเคร่งครัด ข้อมูลที่ท่านให้ไว้ผ่านช่องทางติดต่อของสำนักงานจะถูกใช้เพื่อการประเมินคดีและติดต่อกลับเท่านั้น โดยไม่มีการเปิดเผยต่อบุคคลภายนอก
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 md:mt-24">
            <div className="grid gap-8 lg:grid-cols-[1fr_1.5fr]">
              <div className="flex flex-col justify-center rounded-2xl border border-border bg-card p-8 shadow-card md:p-10">
                <div className="mb-6 flex items-center gap-3">
                  <MapPin className="size-5 text-gold-ink" aria-hidden="true" />
                  <h2 className="font-serif text-3xl font-bold text-primary">ที่อยู่สำนักงาน</h2>
                </div>
                <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
                  {officeContact.address}
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href={officeContact.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-3 rounded-lg bg-primary px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
                  >
                    เปิดใน Google Maps
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
              <div className="min-h-[420px] overflow-hidden rounded-2xl border border-border shadow-card">
                <MapSection />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  )
}
