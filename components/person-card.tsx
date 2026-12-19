'use client'

import Image from 'next/image'
import Link from 'next/link'
import { GraduationCap } from 'lucide-react'
import { cn } from '@/lib/utils'
import { getLocalePath, useTranslation } from '@/lib/i18n'

type Education = {
  degree: string
  degreeEn: string
}

type Person = {
  slug: string
  name: string
  nameEn: string
  role: string
  roleEn: string
  education?: Education[]
  image?: string
}

type PersonCardProps = {
  person: Person
  featured?: boolean
  variant?: 'lawyer' | 'advisor' | 'staff'
  index?: number
}

export function PersonCard({
  person,
  featured = false,
}: PersonCardProps) {
  const { t, locale } = useTranslation()

  const name = t(person.name, person.nameEn)
  const role = t(person.role, person.roleEn)
  const highestEdu = person.education?.[person.education.length - 1]
  const eduText = highestEdu ? t(highestEdu.degree, highestEdu.degreeEn) : null

  return (
    <Link
      href={getLocalePath(`/team/${person.slug}`, locale)}
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card transition-[border-color,box-shadow] duration-200 hover:border-gold/50 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-ivory',
        featured && 'lg:grid lg:grid-cols-[0.9fr_1.1fr]'
      )}
    >
      <div
        className={cn(
          'relative aspect-[4/5] w-full overflow-hidden bg-secondary',
          featured && 'lg:aspect-auto lg:min-h-[400px]'
        )}
      >
        <Image
          src={person.image || '/person-placeholder.svg'}
          alt={name}
          fill
          className="object-cover object-top"
          sizes={featured ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 100vw, 25vw'}
        />
      </div>

      <div className={cn('flex flex-1 flex-col p-6', featured && 'lg:justify-center lg:p-8')}>
        <h3 className={cn('font-serif text-xl font-bold leading-snug text-primary transition-colors group-hover:text-gold-ink', featured && 'lg:text-3xl')}>
          {name}
        </h3>
        <p className="mt-2 text-xs font-bold uppercase tracking-[0.12em] text-gold-ink">
          {role}
        </p>

        {eduText && (
          <div className="mt-5 flex items-start gap-2.5 border-t border-border pt-4">
            <GraduationCap className="mt-0.5 size-4 shrink-0 text-gold-ink" aria-hidden="true" />
            <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
              {eduText}
            </p>
          </div>
        )}

        <div className="mt-auto flex items-center gap-2 pt-6 text-xs font-bold text-primary transition-colors group-hover:text-gold-ink">
          <span>{t('ดูบทบาทและประวัติ', 'View role and profile')}</span>
          <span className="h-px w-6 bg-gold transition-colors duration-300 group-hover:w-10" aria-hidden="true" />
        </div>
      </div>
    </Link>
  )
}
