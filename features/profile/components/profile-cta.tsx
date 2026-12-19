'use client'

import Link from 'next/link'
import { ArrowRight, Phone } from 'lucide-react'
import { Container } from '@/components/container'
import { LineIcon } from '@/components/icons/brand-icons'
import { getLocalePath, useTranslation } from '@/lib/i18n'

export function ProfileCTA() {
  const { locale, t } = useTranslation()
  const teamHref = getLocalePath('/team', locale)
  const contactHref = getLocalePath('/contact', locale)

  return (
    <section className="mt-20 py-16 md:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-2xl bg-primary p-8 text-white md:p-12">
          <div className="relative z-10 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="max-w-3xl">
              <h2 className="text-balance font-serif text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">
                {t('ต้องการให้สำนักงานช่วยประเมินข้อมูลเบื้องต้น?', 'Need the office to review initial information?')}
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/85">
                {t(
                  'ติดต่อสำนักงานเพื่อส่งข้อเท็จจริงและเอกสารให้ทีมงานประสานทนายความหรือเจ้าหน้าที่ที่เกี่ยวข้อง เพื่อรับฟังแนวทางการดำเนินการเบื้องต้น',
                  'Contact the office to share facts and documents so the team can coordinate with the appropriate lawyer or staff member for initial guidance.',
                )}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Link
                href={contactHref}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-gold px-7 py-3 text-sm font-bold text-white shadow-card transition-colors hover:bg-gold-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {t('ติดต่อสำนักงาน', 'Contact Office')}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href={teamHref}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/25 px-7 py-3 text-sm font-bold text-white transition-colors hover:border-gold-on-dark hover:text-gold-on-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-on-dark"
              >
                {t('ดูรายชื่อทีมงาน', 'View All Team')}
              </Link>
            </div>
          </div>

          <div className="mt-10 grid gap-5 border-t border-white/15 pt-6 sm:grid-cols-2">
            <div className="flex items-center gap-3">
              <Phone className="size-5 shrink-0 text-gold-on-dark" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary-foreground/70">Hotline</p>
                <p className="font-serif text-lg font-bold">082-377-2404</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <LineIcon className="size-5 shrink-0 text-gold-on-dark" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary-foreground/70">LINE ID</p>
                <p className="font-serif text-lg font-bold">kasemchimphlee</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
