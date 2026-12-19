'use client'

import { forwardRef } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/container'
import { SectionHeading } from '@/components/section-heading'
import { getLocalePath, useTranslation } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import type { LocalizedText, Member } from '@/types/team'
import { getLocalizedText } from '../lib/team-display'
import { TeamMemberCard } from './team-member-card'

type TeamSectionVariant = 'featured' | 'grid' | 'compact'

type TeamSectionProps = {
  id: string
  title: LocalizedText
  description?: LocalizedText
  members: Member[]
  variant?: TeamSectionVariant
  light?: boolean
  className?: string
}

export const TeamSection = forwardRef<HTMLElement, TeamSectionProps>(
  (
    {
      id,
      title,
      description,
      members,
      variant = 'grid',
      light = false,
      className,
    },
    ref,
  ) => {
    const { locale, t } = useTranslation()
    const isCompact = variant === 'compact'
    const isFeatured = variant === 'featured'
    const isThreeColumn = !isFeatured && !isCompact && members.length === 3
    const needsFillerCard = !isFeatured && !isCompact && !isThreeColumn && members.length > 0 && members.length % 4 === 3

    return (
      <section
        ref={ref}
        id={id}
        className={cn(
          light ? 'bg-primary py-20 text-white md:py-32' : 'py-20 md:py-32',
          className,
        )}
      >
        <Container>
          <SectionHeading
            light={light}
            align="center"
            title={getLocalizedText(title, locale)}
            description={description ? getLocalizedText(description, locale) : undefined}
          />

          {members.length > 0 ? (
            <div
              className={cn(
                'mt-16 grid gap-6',
                isFeatured && 'mx-auto max-w-4xl grid-cols-1',
                !isFeatured && !isCompact && !isThreeColumn && 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
                isThreeColumn && 'mx-auto max-w-5xl grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
                isCompact && 'mx-auto max-w-5xl grid-cols-1 md:grid-cols-2',
              )}
            >
              {members.map((member, index) => (
                <TeamMemberCard
                  key={member.id}
                  member={member}
                  featured={isFeatured}
                  priority={isFeatured && index === 0}
                  className={isCompact ? 'border-white/15 bg-card text-foreground' : undefined}
                />
              ))}
              {needsFillerCard && (
                <Link
                  href={getLocalePath('/contact', locale)}
                  className="group flex h-full min-h-[240px] flex-col justify-between rounded-xl border border-dashed border-gold/50 bg-secondary/25 p-6 transition-colors hover:border-gold hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-gold-ink">
                      {t('ปรึกษาทีมทนาย', 'Speak with a lawyer')}
                    </p>
                    <p className="mt-3 font-serif text-2xl font-bold leading-snug text-primary transition-colors group-hover:text-gold-ink">
                      {t('ต้องการให้ทีมงานช่วยประเมินเรื่องของคุณ?', 'Have a question about your situation?')}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 border-t border-border pt-4 text-xs font-bold uppercase tracking-wider text-primary">
                    {t('ติดต่อสำนักงาน', 'Contact the office')}
                    <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              )}
            </div>
          ) : (
            <div
              className={cn(
                'mx-auto mt-16 max-w-2xl rounded-2xl border border-dashed p-10 text-center',
                light
                  ? 'border-white/20 bg-white/5 text-white/75'
                  : 'border-border bg-secondary/30 text-muted-foreground',
              )}
            >
              <p className="font-serif text-xl font-bold text-current">
                {t('กำลังอัปเดตรายชื่อ', 'Team list is being updated')}
              </p>
              <p className="mt-3 text-sm leading-relaxed">
                {t(
                  'ข้อมูลในส่วนนี้จะถูกเพิ่มเมื่อพร้อมเผยแพร่',
                  'This section will be updated when the information is ready to publish.',
                )}
              </p>
            </div>
          )}
        </Container>
      </section>
    )
  },
)

TeamSection.displayName = 'TeamSection'
