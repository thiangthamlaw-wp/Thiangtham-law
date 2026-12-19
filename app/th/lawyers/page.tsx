'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/container'
import { CTASection } from '@/components/cta-section'
import { PageHero } from '@/components/page-hero'
import { PersonCard } from '@/components/person-card'
import { lawyers } from '@/lib/data/lawyers'
import { useTranslation } from '@/lib/i18n'
import { useTeamEntrance } from '@/hooks/use-team-entrance'

export default function LawyersPage() {
  const { t } = useTranslation()
  const containerRef = useTeamEntrance()

  return (
    <main ref={containerRef} className="relative overflow-hidden">
      <PageHero
        title={t('ทนายความ', 'Lawyers')}
        description={t('ทีมทนายความของสำนักงานให้คำปรึกษา วางแนวทาง และดำเนินคดีโดยพิจารณาจากข้อเท็จจริง พยานหลักฐาน และกฎหมายที่เกี่ยวข้อง', 'Our legal team provides consultation and litigation based on facts, evidence, and applicable laws.')}
        crumbs={[{ href: '/', label: t('หน้าแรก', 'Home') }, { label: t('ทนายความ', 'Lawyers') }]}
      />
      <section className="py-14 md:py-20">
        <Container>
          <div className="mb-12 max-w-3xl" data-team-heading>
            <h2 className="font-serif text-3xl font-bold text-primary md:text-4xl">
              {t('ดูแลแต่ละเรื่องด้วยความรอบคอบและตรงไปตรงมา', 'Handling every case with integrity and thoroughness')}
            </h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              {t('นำโดยทนายความประสบการณ์กว่า 19 ปี แสดงประวัติและผลงานตามข้อเท็จจริง เพื่อความโปร่งใสและถูกต้องของข้อมูล', 'Led by a lawyer with 19+ years of experience; background and track record shown factually for transparency.')}
            </p>
          </div>
          
          <div
            data-team-cards
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {lawyers.map((lawyer, index) => {
              // The first lawyer (chief) gets featured status
              const isFirst = index === 0
              return (
                <div 
                  key={`${lawyer.name}-${index}`}
                  className={isFirst ? 'team-card-featured' : ''}
                >
                  <PersonCard
                    person={lawyer}
                    variant="lawyer"
                    featured={isFirst}
                    index={index}
                  />
                </div>
              )
            })}
            <div className="flex">
              <Link
                href="/th/contact"
                className="group flex h-full min-h-[240px] w-full flex-col justify-between rounded-xl border border-dashed border-gold/50 bg-secondary/25 p-6 transition-colors hover:border-gold hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-gold-ink">ปรึกษาทีมทนาย</p>
                  <p className="mt-3 font-serif text-2xl font-bold leading-snug text-primary transition-colors group-hover:text-gold-ink">
                    ต้องการให้ทีมงานช่วยประเมินเรื่องของคุณ?
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 border-t border-border pt-4 text-xs font-bold uppercase tracking-wider text-primary">
                  ติดต่อสำนักงาน
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>
        </Container>
      </section>
      <CTASection title={t('ต้องการปรึกษาทนายความเกี่ยวกับเรื่องของคุณ?', 'Need to consult a lawyer about your case?')} />
    </main>
  )
}

