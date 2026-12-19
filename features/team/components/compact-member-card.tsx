'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { useTranslation } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import type { Member } from '@/types/team'
import { getLocalizedText, getTeamProfileHref } from '../lib/team-display'

type CompactMemberCardProps = {
  member: Member
  className?: string
}

export function CompactMemberCard({ member, className }: CompactMemberCardProps) {
  const { locale } = useTranslation()
  const name = getLocalizedText(member.name, locale)
  const role = getLocalizedText(member.role, locale)

  return (
    <Link
      href={getTeamProfileHref(member.slug, locale)}
      className={cn(
        'group flex h-full items-start justify-between gap-5 rounded-xl border border-white/15 bg-white/5 p-6 text-left transition-colors duration-200 hover:border-gold-on-dark/50 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-on-dark focus-visible:ring-offset-4 focus-visible:ring-offset-primary',
        className,
      )}
    >
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold-on-dark">
          {role}
        </p>
        <h3 className="mt-3 font-serif text-xl font-bold text-white">
          {name}
        </h3>
      </div>
      <ArrowUpRight
        className="mt-1 size-5 shrink-0 text-gold-on-dark transition-transform duration-200 group-hover:translate-x-0.5 group-"
        aria-hidden="true"
      />
    </Link>
  )
}
