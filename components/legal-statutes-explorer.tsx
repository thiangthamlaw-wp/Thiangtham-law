'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronDown, ExternalLink, Search, X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import {
  getAgencyById,
  lawCategories,
  legalStatutes,
  type LawCategoryKey,
  type StatuteEntry,
} from '@/lib/data/legal-statutes'
const serviceLabels: Record<string, string> = {
  civil: 'คดีแพ่ง',
  criminal: 'คดีอาญา',
  family: 'คดีครอบครัว',
  inheritance: 'คดีมรดก',
  land: 'คดีที่ดิน',
  administrative: 'คดีปกครอง',
  cheque: 'คดีเช็ค',
  'anti-corruption': 'คดีทุจริต',
  business: 'ธุรกิจและสัญญา',
  labor: 'คดีแรงงาน',
  tax: 'บริการด้านภาษี',
  'visa-foreign-documents': 'วีซ่าและเอกสารต่างประเทศ',
  contracts: 'ร่างและตรวจสัญญา',
}

type FilterKey = LawCategoryKey | 'all'

function matchesQuery(statute: StatuteEntry, query: string) {
  const q = query.trim().toLowerCase()
  if (!q) return true
  const agency = getAgencyById(statute.agencyId)
  const haystack = [
    statute.title,
    statute.shortTitle,
    statute.summary,
    agency?.name ?? '',
    agency?.shortName ?? '',
    ...statute.keySections.flatMap((section) => [section.section, section.topic, section.summary]),
  ]
    .join(' ')
    .toLowerCase()
  return q.split(/\s+/).every((part) => haystack.includes(part))
}

function StatuteCard({ statute }: { statute: StatuteEntry }) {
  const agency = getAgencyById(statute.agencyId)
  const categoryLabels = statute.categories
    .map((key) => lawCategories.find((category) => category.key === key)?.label ?? key)

  return (
    <article className="border-t border-border py-6">
      <details className="group">
        <summary className="flex cursor-pointer list-none items-start justify-between gap-4 [&::-webkit-details-marker]:hidden">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              {statute.year && <Badge variant="neutral">พ.ศ. {statute.year}</Badge>}
              {categoryLabels.map((label) => (
                <Badge key={label} variant="gold">{label}</Badge>
              ))}
            </div>
            <h3 className="mt-2 font-serif text-xl font-bold leading-snug text-primary transition-colors group-open:text-gold-ink">
              {statute.title}
            </h3>
            <p className="mt-2 max-w-[72ch] text-sm leading-7 text-muted-foreground">
              {statute.summary}
            </p>
          </div>
          <span
            className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-transform duration-200 group-open:rotate-180 group-open:border-primary group-open:bg-primary group-open:text-white"
            aria-hidden="true"
          >
            <ChevronDown className="size-4" />
          </span>
        </summary>

        <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_300px]">
          <div>
            {statute.keySections.length > 0 ? (
              <>
                <h4 className="text-sm font-bold text-primary">
                  ข้อบัญญัติสำคัญ ({statute.keySections.length} รายการ)
                </h4>
                <ul className="mt-3 divide-y divide-border border-t border-border">
                  {statute.keySections.map((section) => (
                    <li key={`${statute.id}-${section.section}`} className="grid gap-1 py-3 sm:grid-cols-[140px_1fr] sm:gap-4">
                      <span className="text-sm font-bold leading-6 text-primary">{section.section}</span>
                      <span className="text-sm leading-7 text-muted-foreground">
                        <strong className="font-semibold text-foreground">{section.topic}:</strong> {section.summary}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="rounded-lg border border-border bg-secondary/40 px-4 py-3 text-sm leading-7 text-muted-foreground">
                กฎหมายฉบับนี้กำหนดหลักการทั่วไปและขั้นตอนปฏิบัติหลายส่วน ควรตรวจสอบตัวบทฉบับสมบูรณ์และกฎกระทรวงที่เกี่ยวข้องจากแหล่งทางการด้านล่าง
              </p>
            )}
          </div>

          <aside className="h-fit rounded-xl border border-border bg-secondary/35 p-5">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">หน่วยงานที่เกี่ยวข้อง</p>
            <p className="mt-2 text-sm font-bold leading-6 text-primary">{agency?.name ?? 'หน่วยงานของรัฐ'}</p>
            {agency && (
              <p className="mt-1.5 text-xs leading-6 text-muted-foreground">{agency.description}</p>
            )}

            <div className="mt-4 flex flex-col gap-2">
              {statute.officialSources.map((source) => (
                <a
                  key={source.url + source.label}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2 rounded-lg border border-border bg-card px-3 py-2 text-xs font-bold text-primary transition-colors hover:border-gold/60 hover:text-gold-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <span>{source.label}</span>
                  <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>

            {statute.relatedServiceSlugs && statute.relatedServiceSlugs.length > 0 && (
              <div className="mt-4 border-t border-border pt-3">
                <p className="text-xs font-bold text-muted-foreground">บริการที่เกี่ยวข้อง</p>
                <ul className="mt-2 space-y-1.5">
                  {statute.relatedServiceSlugs.slice(0, 4).map((slug) => (
                    <li key={slug}>
                      <Link
                        href={`/th/services/${slug}`}
                        className="text-xs font-semibold text-primary underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold-ink"
                      >
                        {serviceLabels[slug] ?? slug}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </details>
    </article>
  )
}

export function LegalStatutesExplorer({ compact = false }: { compact?: boolean }) {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<FilterKey>('all')

  const filtered = useMemo(() => {
    return legalStatutes.filter((statute) => {
      const categoryMatch = activeCategory === 'all' || statute.categories.includes(activeCategory)
      return categoryMatch && matchesQuery(statute, query)
    })
  }, [query, activeCategory])
  const visible = compact ? filtered.slice(0, 4) : filtered

  return (
    <section id="statutes" aria-labelledby="statutes-title" className="scroll-mt-28">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="statutes-title" className="font-serif text-3xl font-bold text-primary md:text-4xl">
            ฐานข้อมูลข้อบัญญัติกฎหมาย
          </h2>
          <p className="mt-3 max-w-[68ch] text-base leading-8 text-muted-foreground">
            รวมประมวลกฎหมายและพระราชบัญญัติสำคัญที่เกี่ยวข้องกับงานกฎหมายของสำนักงาน
            พร้อมมาตราสำคัญและลิงก์ไปยังเว็บไซต์ทางการของหน่วยงานรัฐ
          </p>
        </div>
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {compact && filtered.length > 4 ? (
            <>แสดง 4 จาก <strong className="font-bold text-primary">{filtered.length}</strong> ฉบับที่พบ</>
          ) : (
            <>พบ <strong className="font-bold text-primary">{filtered.length}</strong> จาก {legalStatutes.length} ฉบับ</>
          )}
        </p>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
        <div className="relative">
          <label htmlFor="statute-search" className="sr-only">
            ค้นหาข้อบัญญัติกฎหมาย
          </label>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            id="statute-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="ค้นหาชื่อกฎหมาย มาตรา หรือคำสำคัญ เช่น ละเมิด, มาตรา 420, หย่า, มรดก"
            className="w-full rounded-lg border border-border bg-card py-3 pl-10 pr-10 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-gold/35"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              aria-label="ล้างคำค้นหา"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div
        className="-mx-1 mt-5 flex gap-2 overflow-x-auto px-1 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
        role="group"
        aria-label="กรองตามหมวดกฎหมาย"
      >
        <button
          type="button"
          onClick={() => setActiveCategory('all')}
          aria-pressed={activeCategory === 'all'}
          className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
            activeCategory === 'all'
              ? 'bg-primary text-white'
              : 'border border-border bg-card text-primary hover:border-gold/50 hover:text-gold-ink'
          }`}
        >
          ทั้งหมด
        </button>
        {lawCategories.map((category) => (
          <button
            key={category.key}
            type="button"
            onClick={() => setActiveCategory(category.key)}
            aria-pressed={activeCategory === category.key}
            title={category.description}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
              activeCategory === category.key
                ? 'bg-primary text-white'
                : 'border border-border bg-card text-primary hover:border-gold/50 hover:text-gold-ink'
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="mt-6 border-b border-border">
        {visible.length > 0 ? (
          visible.map((statute) => <StatuteCard key={statute.id} statute={statute} />)
        ) : (
          <div className="border-t border-border py-10 text-center">
            <p className="font-serif text-xl font-bold text-primary">ไม่พบข้อบัญญัติที่ตรงกับคำค้นหา</p>
            <p className="mt-2 text-sm text-muted-foreground">ลองค้นหาด้วยชื่อกฎหมาย มาตราหรือคำสำคัญอื่น หรือกดปุ่ม “ทั้งหมด”</p>
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setActiveCategory('all')
              }}
              className="mt-4 rounded-lg border border-primary px-4 py-2 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              ล้างตัวกรองทั้งหมด
            </button>
          </div>
        )}
      </div>

      {compact && filtered.length > visible.length && (
        <div className="mt-6">
          <Link
            href="/th/legal-knowledge#statutes"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
          >
            เปิดฐานข้อมูลข้อบัญญัติกฎหมายทั้งหมด ({legalStatutes.length} ฉบับ)
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      )}

      <p className="mt-6 border-t border-gold/30 pt-5 text-xs leading-6 text-muted-foreground">
        * ฐานข้อมูลนี้รวบรวมเพื่อเป็นแนวทางเบื้องต้นเท่านั้น กฎหมายอาจมีการแก้ไขเพิ่มเติม
        โปรดตรวจสอบตัวบทฉบับปัจจุบันที่ราชกิจจานุเบกษาหรือเว็บไซต์ทางการของหน่วยงานที่เกี่ยวข้อง
        และปรึกษาทนายความก่อนนำไปใช้กับกรณีเฉพาะ
      </p>
    </section>
  )
}
