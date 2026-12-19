import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  Clock3,
  Mail,
  MapPin,
  Phone,
  Scale,
  ShieldCheck,
  Briefcase,
  Handshake,
  Target,
} from 'lucide-react'
import { Container } from '@/components/container'
import { LineIcon } from '@/components/icons/brand-icons'
import { CTASection } from '@/components/cta-section'
import { OfficeStats } from '@/components/office-stats'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { officeContact, officeInfo } from '@/lib/data/office'
import { lawyers } from '@/lib/data/lawyers'

export const metadata: Metadata = {
  title: 'เกี่ยวกับเรา | สำนักกฎหมายเที่ยงธรรมทนายความ',
  description:
    'สำนักกฎหมายเที่ยงธรรมทนายความ ก่อตั้งเมื่อปี พ.ศ. 2550 นำโดยนายเกษม ฉิมพลี พร้อมทีมทนายความและที่ปรึกษาผู้เชี่ยวชาญ ให้คำปรึกษาและรับว่าความทั่วราชอาณาจักร',
}

const headLawyer = lawyers.find((l) => l.slug === 'kasem-chimphlee') || lawyers[0]

const values = [
  {
    icon: Target,
    title: 'วิสัยทัศน์ (Vision)',
    description: 'มุ่งสู่การเป็นสำนักงานกฎหมายที่ได้รับความไว้วางใจสูงสุด โดยยึดมั่นในความถูกต้องตามข้อเท็จจริงและพยานหลักฐานเป็นสำคัญ',
  },
  {
    icon: Handshake,
    title: 'พันธกิจ (Mission)',
    description: 'ให้บริการปรึกษากฎหมายและรับว่าความอย่างมืออาชีพ ตรงไปตรงมา เพื่อปกป้องผลประโยชน์ของลูกความภายใต้กรอบแห่งกฎหมายและความเที่ยงธรรม',
  },
  {
    icon: ShieldCheck,
    title: 'ค่านิยม (Values)',
    description: 'ยึดถือความซื่อสัตย์ โปร่งใส ทุ่มเทในการทำงาน และรักษาความลับของลูกความอย่างเคร่งครัดเป็นหัวใจสำคัญ',
  },
] as const

const contactItems = [
  { 
    icon: Phone, 
    label: 'โทรศัพท์', 
    value: officeContact.phones[0], 
    href: `tel:${officeContact.phones[0].replace(/-/g, '')}`,
    subValue: officeContact.phones.slice(1).join(", ")
  },
  { icon: LineIcon, label: 'LINE ID', value: officeContact.line, href: officeContact.lineUrl, subValue: undefined },
  { icon: Mail, label: 'อีเมลสำนักงาน', value: officeContact.email, href: `mailto:${officeContact.email}`, subValue: undefined },
  { icon: Clock3, label: 'เวลาทำการ', value: officeContact.hours, href: undefined, subValue: undefined },
] as const

export default function AboutPage() {
  return (
    <main>
      {/* 1. About Hero */}
      <PageHero
        title="เกี่ยวกับเรา"
        description="กว่า 19 ปีแห่งความมุ่งมั่นในการมอบความยุติธรรมและการดูแลผลประโยชน์ของลูกความด้วยความเป็นมืออาชีพ"
        crumbs={[{ href: '/th', label: 'หน้าแรก' }, { label: 'เกี่ยวกับเรา' }]}
      />

      {/* 2. Office History */}
      <section className="py-20 md:py-32">
        <Container className="grid items-center gap-16 lg:grid-cols-2">
          <div data-motion-portrait="" className="relative">
            <div className="relative z-10 overflow-hidden rounded-2xl border-8 border-white bg-primary shadow-card">
              <div className="aspect-[4/5] relative">
                <Image
                  src="/law-office-hero.webp"
                  alt="สำนักกฎหมายเที่ยงธรรมทนายความ"
                  fill
                  quality={90}
                  className="object-cover opacity-70 mix-blend-overlay"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-10 text-white">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-gold-on-dark">Established 2007</p>
                  <h3 className="font-serif text-3xl font-bold leading-tight">
                    พ.ศ. {officeInfo.establishedYear}
                  </h3>
                </div>
              </div>
            </div>
          </div>

          <div data-motion-reveal="">
            <h2 className="font-serif text-4xl font-bold text-primary md:text-5xl leading-tight">
              ให้บริการด้านกฎหมายด้วยความเที่ยงธรรมและเป็นระบบ
            </h2>
            <div className="mt-8 space-y-6 leading-relaxed text-muted-foreground text-lg">
              <p>
                <strong>{officeInfo.name}</strong> ก่อตั้งขึ้นเมื่อปี พ.ศ. {officeInfo.establishedYear} โดยมี 
                <strong> {officeInfo.headLawyer}</strong> เป็นหัวหน้าสำนักงาน ด้วยเจตนารมณ์ที่ต้องการสร้างบรรทัดฐานการให้บริการด้านกฎหมายที่โปร่งใสและตรวจสอบได้
              </p>
              <p>
                ตลอดระยะเวลากว่า {officeInfo.headLawyerExperience} ที่ผ่านมา เรามุ่งเน้นการวิเคราะห์ข้อเท็จจริงในทุกมิติ การเตรียมพยานหลักฐานที่รัดกุม และการวางแนวทางคดีอย่างเป็นระบบ เพื่อให้ลูกความได้รับความเข้าใจที่ชัดเจนในสถานะของคดีและผลลัพธ์ที่เป็นไปได้
              </p>
              <p>
                เราเชื่อมั่นว่าการทำงานที่ละเอียดรอบคอบและการรักษาความลับของลูกความ คือหัวใจสำคัญที่ทำให้สำนักงานได้รับความไว้วางใจมาอย่างยาวนาน
              </p>
            </div>
            <div className="mt-12">
              <OfficeStats />
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Head Lawyer Feature */}
      <section className="bg-primary py-24 md:py-32 text-white overflow-hidden relative">
        
        <Container className="relative z-10">
          <div className="grid items-center gap-16 lg:grid-cols-[1fr_1.2fr]">
            <div data-motion-reveal="">
              <p className="mb-3 text-sm font-semibold text-gold-on-dark">{officeInfo.headLawyerTitle}</p>
              <h2 className="font-serif text-4xl font-bold md:text-5xl lg:text-6xl">
                {headLawyer.name}
              </h2>
              <p className="mt-6 text-xl text-white/70 leading-relaxed font-serif">
                ทนายความผู้เชี่ยวชาญด้วยประสบการณ์กว่า 19 ปี
              </p>
              
              <div className="mt-12 space-y-10">
                <div>
                  <h3 className="mb-5 font-serif text-2xl font-bold text-gold-on-dark">ความเชี่ยวชาญพิเศษ</h3>
                  <div className="flex flex-wrap gap-3">
                    {headLawyer.expertise?.map((exp) => (
                      <span key={exp} className="rounded-lg border border-white/15 px-4 py-2 text-sm text-primary-foreground/90">
                        {exp}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="mb-5 font-serif text-2xl font-bold text-gold-on-dark">ประวัติการศึกษา</h3>
                  <ul className="space-y-4">
                    {headLawyer.education?.map((edu, idx) => (
                      <li key={idx} className="flex gap-4 text-white/80 leading-relaxed text-lg">
                        <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gold-on-dark" aria-hidden="true" />
                        {edu.degree}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div data-motion-portrait="" className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-card">
                <Image
                  src={headLawyer.image || '/staff/kasem-chimphli.svg'}
                  alt={headLawyer.name}
                  fill
                  className="object-contain p-8 md:p-12"
                />
              </div>
              <div className="absolute -bottom-8 left-4 md:left-8 rounded-2xl bg-gold p-8 md:p-10 text-primary shadow-card max-w-xs">
                <Scale className="size-12 mb-6" aria-hidden="true" />
                <p className="font-serif text-2xl font-bold leading-tight italic">
                  &quot;ยึดมั่นความเที่ยงธรรม รักษาความลับลูกความ&quot;
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Office Contact Block */}
      <section className="py-24 md:py-32 bg-secondary/10">
        <Container>
          <div className="mb-14 text-center"><h2 className="font-serif text-4xl font-bold text-primary md:text-5xl">ติดต่อสำนักงาน</h2></div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {contactItems.map((item) => {
              const content = (
                <>
                  <div className="mb-5 flex size-10 items-center justify-center rounded-lg bg-secondary text-primary">
                    <item.icon className="size-5" aria-hidden="true" />
                  </div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">{item.label}</p>
                  <p className="break-all font-serif text-lg font-bold text-primary transition-colors group-hover:text-gold-ink">{item.value}</p>
                  {item.subValue && <p className="mt-1 font-serif text-base font-bold text-muted-foreground">{item.subValue}</p>}
                </>
              )

              return item.href ? (
                <a 
                  key={item.label} 
                  href={item.href} 
                  target={item.href.startsWith('http') ? '_blank' : undefined} 
                  rel="noreferrer"
                  className="group relative flex flex-col items-start rounded-xl border border-border bg-card p-6 shadow-card transition-colors hover:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  {content}
                </a>
              ) : (
                <div 
                  key={item.label}
                  className="group relative flex flex-col items-start rounded-xl border border-border bg-card p-6 shadow-card"
                >
                  {content}
                </div>
              )
            })}
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div className="relative flex flex-col justify-center overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-card md:p-10">
              <div className="absolute right-0 top-0 p-8 opacity-[0.04]" aria-hidden="true">
                <MapPin className="size-40" strokeWidth={1} aria-hidden="true" />
              </div>
              <div className="relative z-10">
                <div className="mb-6 flex items-center gap-3">
                  <MapPin className="size-5 text-gold-ink" aria-hidden="true" />
                  <h3 className="font-serif text-3xl font-bold text-primary">ที่อยู่สำนักงาน</h3>
                </div>
                <p className="text-xl leading-relaxed text-muted-foreground mb-12 max-w-xl">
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
                    <ArrowRight className="size-5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center rounded-2xl bg-primary p-8 text-white md:p-10">
              <h3 className="font-serif text-3xl font-bold text-gold mb-8">การนัดหมาย</h3>
              <p className="leading-relaxed text-lg text-white/80 mb-10">
                เพื่อให้การวิเคราะห์คดีมีความละเอียดรอบคอบ กรุณานัดหมายล่วงหน้าก่อนเข้าพบ
              </p>
              <ul className="space-y-6">
                <li className="flex gap-4 items-start">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gold-on-dark" aria-hidden="true" />
                  <span className="text-white/90">ปรึกษาปัญหาเบื้องต้นผ่านโทรศัพท์หรือ LINE</span>
                </li>
                <li className="flex gap-4 items-start">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gold-on-dark" aria-hidden="true" />
                  <span className="text-white/90">เตรียมเอกสารที่เกี่ยวข้องให้ครบถ้วน</span>
                </li>
                <li className="flex gap-4 items-start">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gold-on-dark" aria-hidden="true" />
                  <span className="text-white/90">รับฟังการวิเคราะห์อย่างตรงไปตรงมา</span>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Vision / Mission / Values */}
      <section className="py-24 md:py-32 relative overflow-hidden bg-card">
        <Container>
          <div className="mb-14 text-center">
            <h2 className="font-serif text-4xl font-bold text-primary md:text-5xl">วิสัยทัศน์และพันธกิจ</h2>
          </div>

          <div className="grid gap-10 md:grid-cols-3">
            {values.map((value) => (
              <div key={value.title} className="border-t border-border pt-6">
                <div className="mb-4 flex items-center gap-3">
                  <value.icon className="size-5 text-gold-ink" aria-hidden="true" />
                  <h3 className="font-serif text-2xl font-bold text-primary">{value.title}</h3>
                </div>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. Team Summary */}
      <section className="py-24 md:py-32 bg-secondary/5">
        <Container>
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div data-motion-reveal="">
              <SectionHeading
                title="ความร่วมมือของทีมผู้เชี่ยวชาญ"
                description={`สำนักงานมีทีมทนายความ ${officeInfo.teamSize} พร้อมที่ปรึกษาผู้เชี่ยวชาญหลายสาขา ที่พร้อมทุ่มเททำงานเพื่อรักษาผลประโยชน์ของลูกความ เราทำงานร่วมกันเป็นทีมเพื่อให้ครอบคลุมทุกแง่มุมของกฎหมายอย่างละเอียดรอบคอบ`}
              />
              <div className="mt-12 flex flex-col gap-8">
                <div className="flex gap-6 items-start">
                  <div className="size-14 rounded-2xl bg-card shadow-card-hover flex items-center justify-center shrink-0">
                    <Briefcase className="size-7 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-xl">เชี่ยวชาญเฉพาะทาง</h4>
                    <p className="text-muted-foreground mt-2 leading-relaxed">ทีมทนายความที่มีประสบการณ์ในคดีหลากหลายประเภท ทั้งแพ่ง อาญา และคดีพิเศษ</p>
                  </div>
                </div>
                <div className="flex gap-6 items-start">
                  <div className="size-14 rounded-2xl bg-card shadow-card-hover flex items-center justify-center shrink-0">
                    <ShieldCheck className="size-7 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-xl">มาตรฐานวิชาชีพ</h4>
                    <p className="text-muted-foreground mt-2 leading-relaxed">ยึดถือมรรยาททนายความและความเป็นส่วนตัวของลูกความเป็นอันดับหนึ่ง</p>
                  </div>
                </div>
              </div>
              <div className="mt-14">
                <Link
                  href="/th/team"
                  className="inline-flex items-center gap-3 rounded-lg bg-primary px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
                >
                  ทำความรู้จักทีมงานทั้งหมด
                  <ArrowRight className="size-5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
              {lawyers.slice(1, 5).map((lawyer, idx) => (
                <div key={idx} className={`relative overflow-hidden rounded-xl shadow-card ${idx % 2 === 1 ? 'translate-y-12' : ''}`}>
                  <div className="aspect-[3/4] relative bg-card">
                    <Image
                      src={lawyer.image || '/person-placeholder.svg'}
                      alt={lawyer.name}
                      fill
                      className="object-contain p-6 opacity-90"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-8 text-white">
                    <p className="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-gold-on-dark">{lawyer.role}</p>
                    <p className="font-serif text-xl font-bold leading-tight">{lawyer.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 7. Final CTA */}
      <CTASection title="พร้อมยืนหยัดเพื่อความยุติธรรมและผลประโยชน์ของท่าน" />
    </main>
  )
}
