'use client'

import Link from 'next/link'
import { ArrowRight, Phone } from 'lucide-react'
import { Container } from '@/components/container'
import { LineIcon } from '@/components/icons/brand-icons'
import { officeContact } from '@/lib/data/office'
import { getLocalePath, useTranslation } from '@/lib/i18n'

export function CTASection({
  title,
  description,
}: {
  title?: string
  description?: string
}) {
  const { locale, t } = useTranslation()
  const resolvedTitle = title ?? t('ยังไม่แน่ใจว่าควรเริ่มต้นอย่างไร?', 'Not Sure Where to Start?')
  const resolvedDescription = description ?? t(
    'ส่งรายละเอียดเบื้องต้นให้ทีมงานตรวจสอบก่อน แล้วเราจะติดต่อกลับตามช่องทางที่คุณสะดวก',
    'Send us the initial details. Our team will review them and contact you through your preferred channel.',
  )

  return (
    <section className="bg-primary py-16 text-primary-foreground md:py-24">
      <Container>
        <div className="grid items-center gap-10 rounded-2xl border border-white/15 bg-primary-dark p-8 shadow-panel md:grid-cols-[1.1fr_0.9fr] md:p-12 lg:p-14">
          <div>
            <h2 className="text-balance font-serif text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">{resolvedTitle}</h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-primary-foreground/85">{resolvedDescription}</p>
            <p className="mt-5 text-sm font-semibold text-gold-on-dark">
              {t('รักษาความลับและประเมินจากข้อมูลจริง', 'Confidential and fact-based assessment')}
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row md:flex-col lg:flex-row lg:items-center lg:justify-end">
            <div className="flex flex-col gap-3 sm:flex-1 md:flex-none">
              <a
                href={officeContact.lineUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-gold px-8 py-3 text-sm font-bold text-white shadow-card transition-colors duration-200 hover:bg-gold-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <LineIcon className="size-5" />
                {t('ปรึกษาผ่าน Line', 'Consult via Line')}
              </a>
              <a
                href={`tel:${officeContact.phones[0].replace(/-/g, '')}`}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/5 px-8 py-3 text-sm font-bold text-white transition-colors duration-200 hover:border-gold-on-dark hover:text-gold-on-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-on-dark"
              >
                <Phone className="size-5" aria-hidden="true" />
                {t('โทรหาเรา', 'Call Us')}
              </a>
            </div>
            <div className="flex flex-col items-center justify-center pt-2 sm:flex-none lg:pt-0">
              <Link
                href={getLocalePath('/contact', locale)}
                className="inline-flex items-center justify-center gap-2 rounded-sm text-sm font-bold text-gold-on-dark transition-colors hover:text-white"
              >
                {t('ติดต่อสำนักงาน', 'Contact the Office')}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
