'use client'

import { GraduationCap, Info } from 'lucide-react'
import { useTranslation } from '@/lib/i18n'
import type { Member } from '@/types/team'
import {
  getEducationSummary,
  getLocalizedText,
  getProfileRoleDescription,
  getRelatedWorkAreas,
  getWorkingApproach,
} from '@/features/team'
import { ProfileSection } from './profile-section'

type ProfileDetailsProps = {
  member: Member
}

export function ProfileDetails({ member }: ProfileDetailsProps) {
  const { locale, t } = useTranslation()
  const relatedWorkAreas = getRelatedWorkAreas(member, locale)
  const workingApproach = getWorkingApproach(member, locale)
  const educationItems = member.education.length > 0
    ? member.education.map((education) => getLocalizedText(education, locale))
    : [getEducationSummary(member, locale)]

  return (
    <div className="mt-16 md:mt-24">
      <div className="grid gap-x-12 gap-y-12 lg:grid-cols-2 lg:items-start">
        <div className="space-y-12">
          <ProfileSection
            title={t('บทบาทในสำนักงาน', 'Role in the Office')}
            className="border-t border-border pt-6"
          >
            <div className="space-y-5">
              <p className="text-lg leading-relaxed text-muted-foreground">
                {getProfileRoleDescription(member, locale)}
              </p>

              {member.experience.length > 0 && (
                <div className="space-y-3 border-t border-border/70 pt-4">
                  {member.experience.map((experience, idx) => (
                    <p key={idx} className="text-base font-medium leading-relaxed text-primary/85">
                      {getLocalizedText(experience, locale)}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </ProfileSection>

          <ProfileSection
            title={t('ขอบเขตงานที่เกี่ยวข้อง', 'Related Work Areas')}
            className="border-t border-border pt-6"
          >
            <div className="flex flex-wrap gap-2.5">
              {relatedWorkAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-lg border border-gold/25 bg-gold/5 px-4 py-2 text-sm font-medium text-primary"
                >
                  {area}
                </span>
              ))}
            </div>
          </ProfileSection>
        </div>

        <div className="space-y-12">
          <ProfileSection
            title={t('ประวัติการศึกษา', 'Education')}
            className="border-t border-border pt-6"
          >
            <ul className="space-y-4">
              {educationItems.map((education, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <GraduationCap className="mt-0.5 size-4 shrink-0 text-gold-ink" aria-hidden="true" />
                  <span className="text-base font-medium leading-relaxed text-muted-foreground">
                    {education}
                  </span>
                </li>
              ))}
            </ul>
          </ProfileSection>

          <ProfileSection
            title={t('แนวทางการทำงาน', 'Working Approach')}
            className="border-t border-border pt-6"
          >
            <ol className="space-y-4">
              {workingApproach.map((item, index) => (
                <li key={index} className="flex items-start gap-4">
                  <span className="mt-0.5 font-serif text-lg font-bold text-gold-ink" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="text-base font-medium leading-relaxed text-primary/85">
                    {item}
                  </p>
                </li>
              ))}
            </ol>
          </ProfileSection>
        </div>
      </div>

      <div className="mt-16 border-t border-gold/30 pt-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-start">
          <Info className="mt-0.5 size-5 shrink-0 text-gold-ink" aria-hidden="true" />
          <div className="space-y-2">
            <h2 className="font-serif text-xl font-bold text-primary">
              {t('หมายเหตุและคำเตือน', 'Important Disclaimer')}
            </h2>
            <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">
              {t(
                'ข้อมูลบุคลากรในหน้านี้จัดทำขึ้นเพื่อแนะนำบทบาทของทีมงานสำนักงานเท่านั้น การให้คำปรึกษาทางกฎหมายเฉพาะกรณีต้องพิจารณาจากข้อเท็จจริง เอกสาร และพยานหลักฐานที่เกี่ยวข้อง',
                'The information on this page is provided to introduce the role of the office team. Legal advice for a specific matter depends on the relevant facts, documents, and evidence.',
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
