'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, BadgeCheck } from 'lucide-react'
import { Container } from '@/components/container'
import { getLocalePath, useTranslation } from '@/lib/i18n'
import type { Member } from '@/types/team'
import { getLocalizedText } from '@/features/team'

type ProfileHeroProps = {
  member: Member
}

export function ProfileHero({ member }: ProfileHeroProps) {
  const { locale, t } = useTranslation()
  const name = getLocalizedText(member.name, locale)
  const role = getLocalizedText(member.role, locale)
  const backHref = getLocalePath('/team', locale)

  return (
    <section className="relative overflow-hidden bg-primary pb-16 pt-8 md:pb-24 md:pt-12">
      <Container className="relative z-10">
        <nav className="mb-10" aria-label={t('เส้นทางนำทาง', 'Breadcrumb')}>
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 rounded-sm text-sm font-bold text-primary-foreground/80 transition-colors hover:text-gold-on-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-on-dark"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            {t('ย้อนกลับหน้าทีมงาน', 'Back to Team')}
          </Link>
        </nav>

        <div className="grid gap-12 lg:grid-cols-[400px_1fr] lg:items-center lg:gap-20">
          <div data-motion-portrait="" className="relative mx-auto w-full max-w-[360px] lg:mx-0 lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-secondary shadow-panel">
              <Image
                src={member.avatar}
                alt={name}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 400px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
            </div>
          </div>

          <header data-motion-reveal="" className="text-center lg:text-left">
            <p className="text-sm font-semibold text-gold-on-dark">{role}</p>
            <h1 className="mt-3 font-serif text-5xl font-bold leading-tight text-white md:text-7xl lg:text-8xl">
              {name}
            </h1>
            <p className="mt-5 font-serif text-2xl text-primary-foreground/70 md:text-3xl">
              {getLocalizedText(member.name, locale === 'en' ? 'th' : 'en')}
            </p>

            {member.licenseNumber && (
              <div className="mt-10 inline-flex items-center gap-3 border-t border-white/15 pt-5 text-left">
                <BadgeCheck className="size-5 shrink-0 text-gold-on-dark" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-gold-on-dark">
                    {t('ใบอนุญาตทนายความเลขที่', 'Lawyer License No.')}
                  </p>
                  <p className="font-serif text-2xl font-bold text-white">{member.licenseNumber}</p>
                </div>
              </div>
            )}
          </header>
        </div>
      </Container>
    </section>
  )
}
