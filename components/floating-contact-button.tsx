'use client'

import { Mail, Phone } from 'lucide-react'
import { LineIcon } from '@/components/icons/brand-icons'
import { officeContact } from '@/lib/data/office'
import { useTranslation } from '@/lib/i18n'

export function FloatingContactButton() {
  const { t } = useTranslation()

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-gold-on-dark/30 bg-primary-dark/95 px-3 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] text-primary-foreground shadow-[0_-10px_30px_rgba(0,0,0,0.35)] backdrop-blur-md lg:hidden"
      aria-label={t('ติดต่อด่วนบนมือถือ', 'Mobile Quick Contact')}
    >
      <div className="mx-auto flex max-w-md items-center justify-between gap-2">
        <a
          href={`tel:${officeContact.phones[0].replace(/-/g, '')}`}
          className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg bg-gold px-3 py-2 text-xs font-bold text-white shadow-sm transition-colors active:scale-[0.98] hover:bg-gold-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          aria-label={t('โทรหาทนายด่วน', 'Call Lawyer Immediately')}
        >
          <Phone className="size-4 shrink-0" aria-hidden="true" />
          <span className="truncate">{t('โทรหาทนายด่วน', 'Call Lawyer')}</span>
        </a>

        <a
          href={officeContact.lineUrl}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg border border-gold-on-dark/40 bg-white/10 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-white/15 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-on-dark"
          aria-label={t('แอดไลน์ปรึกษา', 'Chat on LINE')}
        >
          <LineIcon className="size-5 shrink-0" />
          <span className="truncate">{t('แอดไลน์ปรึกษา', 'LINE Chat')}</span>
        </a>

        <a
          href={`mailto:${officeContact.email}`}
          className="flex min-h-[48px] items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-primary-foreground/90 transition-colors hover:bg-white/10 hover:text-gold-on-dark active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-on-dark"
          aria-label={t('ส่งอีเมลติดต่อสำนักงาน', 'Email the office')}
        >
          <Mail className="size-4 shrink-0 text-gold-on-dark" aria-hidden="true" />
          <span className="truncate">{t('อีเมล', 'Email')}</span>
        </a>
      </div>
    </nav>
  )
}
