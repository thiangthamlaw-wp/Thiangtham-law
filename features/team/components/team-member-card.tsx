'use client'

import Image from 'next/image'
import Link from 'next/link'
import { BriefcaseBusiness, GraduationCap } from 'lucide-react'
import { useTranslation } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import type { Member } from '@/types/team'
import {
  getCardRoleSummary,
  getEducationSummary,
  getLocalizedText,
  getTeamProfileHref,
} from '../lib/team-display'

type TeamMemberCardProps = {
  member: Member
  featured?: boolean
  priority?: boolean
  className?: string
}

export function TeamMemberCard({
  member,
  featured = false,
  priority = false,
  className,
}: TeamMemberCardProps) {
  const { locale, t } = useTranslation()
  const name = getLocalizedText(member.name, locale)
  const alternateName = getLocalizedText(member.name, locale === 'en' ? 'th' : 'en')
  const role = getLocalizedText(member.role, locale)
  const educationText = getEducationSummary(member, locale)
  const roleSummary = getCardRoleSummary(member, locale)

  return (
    <Link
      href={getTeamProfileHref(member.slug, locale)}
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card transition-[border-color,box-shadow] duration-200 hover:border-gold/50 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-ivory',
        featured && 'md:grid md:grid-cols-[0.9fr_1.1fr]',
        className,
      )}
    >
      <div
        className={cn(
          'relative aspect-[4/5] w-full overflow-hidden bg-secondary',
          featured && 'md:aspect-auto md:min-h-[420px]',
        )}
      >
        <Image
          src={member.avatar}
          alt={name}
          fill
          priority={priority}
          className="object-cover object-top"
          sizes={featured ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 100vw, 25vw'}
        />
      </div>

      <div className={cn('flex flex-1 flex-col p-6', featured && 'md:justify-center md:p-8')}>
        <div>
          <h3
            className={cn(
              'font-serif text-xl font-bold leading-snug text-primary transition-colors group-hover:text-gold-ink',
              featured && 'md:text-3xl',
            )}
          >
            {name}
          </h3>
          {alternateName && alternateName !== name && (
            <p className="mt-1 text-xs font-semibold text-muted-foreground">
              {alternateName}
            </p>
          )}
          <p className="mt-2 text-xs font-bold uppercase tracking-[0.12em] text-gold-ink">
            {role}
          </p>
        </div>

        {member.licenseNumber && (
          <p className="mt-4 w-fit border-t border-border pt-3 text-xs font-semibold text-muted-foreground">
            {t('ใบอนุญาตทนายความ', 'Lawyer License')} {member.licenseNumber}
          </p>
        )}

        <div className="mt-5 space-y-3 border-t border-border pt-5">
          <div className="flex items-start gap-2.5">
            <GraduationCap className="mt-0.5 size-4 shrink-0 text-gold-ink" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                {t('ประวัติการศึกษา', 'Education')}
              </p>
              <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                {educationText}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <BriefcaseBusiness className="mt-0.5 size-4 shrink-0 text-gold-ink" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                {t('บทบาทในสำนักงาน', 'Office Role')}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {roleSummary}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-auto flex items-center gap-2 pt-6 text-xs font-bold text-primary transition-colors group-hover:text-gold-ink">
          <span>{t('ดูบทบาทและประวัติ', 'View role and profile')}</span>
          <span className="h-px w-6 bg-gold transition-colors duration-300 group-hover:w-10" aria-hidden="true" />
        </div>
      </div>
    </Link>
  )
}
