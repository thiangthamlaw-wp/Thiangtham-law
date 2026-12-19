'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Phone } from 'lucide-react'
import { Container } from '@/components/container'
import { LineIcon } from '@/components/icons/brand-icons'
import { officeContact, officeInfo } from '@/lib/data/office'
import { getLocalePath, useTranslation } from '@/lib/i18n'

const heroFacts = [
  { th: 'ก่อตั้ง พ.ศ. 2550', en: 'Established 2007' },
  { th: 'ประสบการณ์มากกว่า 19 ปี', en: '19+ years of practice' },
  { th: 'ทีมทนาย 8 คน', en: '8 lawyers' },
  { th: 'รับว่าความทั่วราชอาณาจักร', en: 'Nationwide representation' },
] as const

export function HeroSection() {
  const { locale, t } = useTranslation()

  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="absolute inset-0">
        <Image
          src="/law-office-hero.webp"
          alt=""
          fill
          priority
          quality={74}
          sizes="100vw"
          className="object-cover opacity-20 mix-blend-overlay"
          aria-hidden="true"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-primary/96 via-primary/92 to-primary/88 lg:bg-gradient-to-r lg:from-primary/97 lg:via-primary/92 lg:to-primary/70" />

      <Container className="relative py-20 md:py-24 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
          <div className="max-w-3xl">
            <h1 className="text-balance font-serif text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
              {t(
                'ทนายความเดชอุดม และทนายความอุบลราชธานี',
                'Legal Services in Det Udom & Ubon Ratchathani | Tiangtham Law Office',
              )}
            </h1>

            <p className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-primary-foreground/85 sm:text-xl">
              {t(
                'สำนักกฎหมายเที่ยงธรรมทนายความ ตั้งอยู่ที่อำเภอเดชอุดม จังหวัดอุบลราชธานี ให้บริการปรึกษากฎหมาย ดำเนินคดี และรับว่าความทั่วราชอาณาจักร ทั้งฝั่งโจทก์ที่ต้องการฟ้องคดีและฝั่งจำเลยที่ต้องการสู้คดี สำหรับผู้ที่ต้องการทนายความในพื้นที่เดชอุดม อุบลราชธานี และพื้นที่ใกล้เคียง',
                'Tiangtham Law Office is located in Det Udom, Ubon Ratchathani. We provide legal consultation, litigation, and representation nationwide for both plaintiffs filing suit and defendants fighting charges.',
              )}
            </p>

            <p className="mt-5 text-sm font-semibold text-gold-on-dark">
              {t('ปรึกษาเบื้องต้นฟรี · ประเมินแนวทางจากข้อเท็จจริงจริง', 'Free initial assessment · Fact-based evaluation')}
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <a
                href={`tel:${officeContact.phones[0].replace(/-/g, '')}`}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-gold px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-gold-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Phone className="size-5" aria-hidden="true" />
                {t('โทรหาเรา', 'Call Us')}
              </a>
              <a
                href={officeContact.lineUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 py-3 text-sm font-bold text-white transition-colors hover:border-gold-on-dark hover:text-gold-on-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-on-dark"
              >
                <LineIcon className="size-5" />
                {t('ติดต่อผ่าน Line', 'Contact via Line')}
              </a>
              <Link
                href={getLocalePath('/services', locale)}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/20 px-6 py-3 text-sm font-bold text-white transition-colors hover:border-gold-on-dark hover:text-gold-on-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-on-dark"
              >
                {t('ดูบริการ', 'View Services')}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>

            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-6 text-sm text-primary-foreground/80">
              {heroFacts.map((item) => (
                <li key={item.en} className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-gold-on-dark" aria-hidden="true" />
                  {t(item.th, item.en)}
                </li>
              ))}
            </ul>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-primary-dark shadow-panel">
            <div className="relative aspect-[4/5]">
              <Image
                src="/staff/kasem.png"
                alt={officeInfo.headLawyer}
                fill
                priority
                quality={85}
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-primary-dark/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-on-dark">
                  {t('หัวหน้าสำนักงาน', 'Head Lawyer')}
                </p>
                <h2 className="mt-2 font-serif text-2xl font-bold text-white">
                  {officeInfo.headLawyer}
                </h2>
                <p className="mt-2 max-w-sm text-sm leading-7 text-primary-foreground/85">
                  {t(
                    'ประเมินข้อเท็จจริง วางแนวทางคดี และกำกับการทำงานของทีมอย่างเป็นระบบ',
                    'Reviews facts, frames the strategy, and coordinates the team\'s work with discipline.',
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
