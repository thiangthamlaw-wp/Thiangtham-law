'use client'

import { officeContact } from '@/lib/data/office'
import { GoogleIcon } from '@/components/icons/brand-icons'
import { useTranslation } from '@/lib/i18n'

/**
 * การ์ดเชิญรีวิว Google — ไม่แสดงคะแนนสมมติ
 * เชื่อมกับ Google Business Profile ผ่าน mapUrl จริงของสำนักงาน
 */
export function ReviewsCard() {
  const { t } = useTranslation()
  return (
    <div className="rounded-xl border border-gold/25 bg-card p-8 shadow-card">
      <div className="flex items-center gap-4">
        <div className="flex size-12 items-center justify-center rounded-lg bg-gold/10 text-gold-ink">
          <GoogleIcon className="size-6" />
        </div>
        <h3 className="font-serif text-2xl font-bold text-primary">
          {t('รีวิวจากลูกความ', 'Client Reviews')}
        </h3>
      </div>
      <p className="mt-5 text-sm leading-7 text-muted-foreground">
        {t(
          'ความเห็นของท่านช่วยให้ลูกความท่านอื่นตัดสินใจได้ง่ายขึ้น อ่านรีวิวจริงบน Google หรือร่วมเขียนรีวิวประสบการณ์ของท่านได้ที่นี่',
          'Your feedback helps future clients choose with confidence. Read genuine Google reviews or share your own experience here.',
        )}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={officeContact.mapUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
        >
          <GoogleIcon className="size-4 shrink-0 rounded-full bg-white p-0.5" />
          {t('อ่านรีวิวบน Google', 'Read Google Reviews')}
        </a>
        <a
          href={officeContact.mapUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-12 items-center justify-center rounded-lg border border-gold/50 px-6 py-3 text-sm font-bold text-gold-ink transition-colors hover:bg-gold/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
        >
          {t('เขียนรีวิวบน Google Maps', 'Write a Review on Google Maps')}
        </a>
      </div>
    </div>
  )
}
