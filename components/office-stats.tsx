'use client'

import { officeInfo } from '@/lib/data/office'
import { useTranslation } from '@/lib/i18n'

export function OfficeStats() {
  const { t } = useTranslation()
  const stats = [
    {
      value: t(officeInfo.establishedYear, '2007'),
      label: t('ก่อตั้งเมื่อปี พ.ศ.', 'Established'),
    },
    {
      value: t(officeInfo.headLawyerExperience, 'Over 19 years'),
      label: t('ประสบการณ์ทนายความ', 'Legal experience'),
    },
    {
      value: t(officeInfo.teamSize, '8'),
      label: t('ทีมทนายพร้อมทำงาน', 'Lawyers on the team'),
    },
    {
      value: t('หลากหลายประเภท', 'Broad coverage'),
      label: t('ให้คำปรึกษาและดำเนินคดี', 'Consultation and litigation'),
    },
  ] as const

  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-border pt-6">
      {stats.map((stat) => (
        <div key={stat.label}>
          <dt className="text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">{stat.label}</dt>
          <dd className="mt-1 font-serif text-xl font-bold tracking-tight tabular-nums text-primary">{stat.value}</dd>
        </div>
      ))}
    </dl>
  )
}
