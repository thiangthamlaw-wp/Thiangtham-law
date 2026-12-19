import Link from 'next/link'
import { ArrowRight, Scale } from 'lucide-react'
import type { LegalBasisEntry } from '@/lib/data/legal-basis'

export function LegalBasisList({
  entries,
  locale = 'th',
  className,
}: {
  entries: LegalBasisEntry[]
  locale?: 'th' | 'en'
  className?: string
}) {
  if (!entries.length) return null
  const isEnglish = locale === 'en'

  return (
    <section
      aria-label={isEnglish ? 'Statutory references' : 'ฐานกฎหมายที่เกี่ยวข้อง'}
      className={className ?? 'border-t border-border pt-6'}
    >
      <div className="flex items-center gap-2.5">
        <Scale className="size-5 shrink-0 text-gold-ink" aria-hidden="true" />
        <h2 className="font-serif text-2xl font-bold text-primary">
          {isEnglish ? 'Statutory References' : 'ฐานกฎหมายที่เกี่ยวข้อง'}
        </h2>
      </div>
      <ul className="mt-5 space-y-4">
        {entries.map((entry) => (
          <li key={entry.ref} className="flex items-start gap-3">
            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold leading-6 text-primary">{entry.ref}</p>
              <p className="mt-0.5 text-sm leading-7 text-muted-foreground">{entry.note}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-5 rounded-lg border border-border bg-secondary/40 px-4 py-3 text-xs leading-6 text-muted-foreground">
        {isEnglish
          ? 'General references only. Statutes may be amended; the facts, documents and deadlines of each matter must be reviewed before relying on any provision.'
          : 'เป็นข้อมูลอ้างอิงทั่วไปเท่านั้น กฎหมายอาจมีการแก้ไขเพิ่มเติม ควรตรวจสอบข้อเท็จจริง เอกสาร และกำหนดเวลาของแต่ละเรื่องก่อนใช้บังคับ'}
      </p>
      <Link
        href="/th/legal-knowledge#statutes"
        className="mt-3 inline-flex items-center gap-1.5 rounded-sm text-xs font-bold text-primary underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        {isEnglish ? 'Open the statutes database with official government sources' : 'เปิดฐานข้อมูลข้อบัญญัติกฎหมายและแหล่งหน่วยงานรัฐ'}
        <ArrowRight className="size-3.5" aria-hidden="true" />
      </Link>
    </section>
  )
}
