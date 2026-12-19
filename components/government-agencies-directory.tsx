'use client'

import { useState } from 'react'
import { ChevronDown, ExternalLink, Landmark } from 'lucide-react'
import { governmentAgencies } from '@/lib/data/legal-statutes'

const INITIAL_AGENCY_COUNT = 6

export function GovernmentAgenciesDirectory() {
  const [showAll, setShowAll] = useState(false)
  const visibleAgencies = showAll ? governmentAgencies : governmentAgencies.slice(0, INITIAL_AGENCY_COUNT)

  return (
    <section id="agencies" aria-labelledby="agencies-title" className="scroll-mt-28">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <Landmark className="mt-1 size-6 shrink-0 text-gold-ink" aria-hidden="true" />
          <div>
            <h2 id="agencies-title" className="font-serif text-3xl font-bold text-primary md:text-4xl">
              หน่วยงานรัฐและแหล่งตรวจสอบตัวบทกฎหมาย
            </h2>
            <p className="mt-3 max-w-[68ch] text-base leading-8 text-muted-foreground">
              เว็บไซต์ทางการของหน่วยงานรัฐที่ใช้ตรวจสอบตัวบทกฎหมายและขั้นตอนการดำเนินงานจริง
              แนะนำให้เปิดตรวจสอบฉบับล่าสุดก่อนดำเนินการใด ๆ
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-x-8 gap-y-7 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-3">
        {visibleAgencies.map((agency) => (
          <article key={agency.id} className="border-t border-gold/40 pt-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-gold-ink">{agency.shortName}</p>
            <h3 className="mt-1.5 font-serif text-lg font-bold leading-snug text-primary">{agency.name}</h3>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">{agency.description}</p>
            <a
              href={agency.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 rounded-sm text-xs font-bold text-primary underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {agency.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
              <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>

      {governmentAgencies.length > INITIAL_AGENCY_COUNT && (
        <div className="mt-8">
          <button
            type="button"
            onClick={() => setShowAll((value) => !value)}
            aria-expanded={showAll}
            className="inline-flex items-center gap-1.5 rounded-lg border border-primary px-4 py-2.5 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
          >
            {showAll
              ? 'ย่อรายการหน่วยงาน'
              : `แสดงหน่วยงานทั้งหมด (${governmentAgencies.length} แห่ง)`}
            <ChevronDown
              className={`size-4 transition-transform duration-200 ${showAll ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>
      )}
    </section>
  )
}
