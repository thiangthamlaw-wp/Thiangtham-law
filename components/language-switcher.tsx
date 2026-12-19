'use client'

import { useEffect, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import { useTranslation, type Locale } from '@/lib/i18n'
import { cn } from '@/lib/utils'

type LanguageSwitcherProps = {
  className?: string
  size?: 'compact' | 'comfortable'
}

const languageOptions: Array<{
  locale: Locale
  label: string
  ariaLabel: readonly [th: string, en: string]
  changedLabel: readonly [th: string, en: string]
}> = [
  {
    locale: 'th',
    label: 'ไทย',
    ariaLabel: ['เปลี่ยนภาษาเป็นภาษาไทย', 'Switch language to Thai'],
    changedLabel: ['เปลี่ยนภาษาเป็นภาษาไทยแล้ว', 'Language changed to Thai'],
  },
  {
    locale: 'en',
    label: 'EN',
    ariaLabel: ['เปลี่ยนภาษาเป็นภาษาอังกฤษ', 'Switch language to English'],
    changedLabel: ['เปลี่ยนภาษาเป็นภาษาอังกฤษแล้ว', 'Language changed to English'],
  },
]

export function LanguageSwitcher({
  className,
  size = 'compact',
}: LanguageSwitcherProps) {
  const { t, targetLocale, successLocale, switchLocale } = useTranslation()
  const [rippleLocale, setRippleLocale] = useState<Locale | null>(null)
  const rippleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (rippleTimerRef.current) {
        clearTimeout(rippleTimerRef.current)
      }
    }
  }, [])

  function showRipple(locale: Locale) {
    setRippleLocale(locale)
    if (rippleTimerRef.current) {
      clearTimeout(rippleTimerRef.current)
    }
    rippleTimerRef.current = setTimeout(() => {
      setRippleLocale(null)
    }, 150)
  }

  const statusText = successLocale
    ? languageOptions.find((option) => option.locale === successLocale)?.changedLabel
    : null

  return (
    <div
      className={cn('language-switcher', className)}
      data-active-locale={targetLocale}
      data-size={size}
      role="group"
      aria-label={t('ตัวเลือกภาษา', 'Language switcher')}
    >
      <span className="language-switcher__indicator" aria-hidden="true" />
      {languageOptions.map((option) => {
        const active = targetLocale === option.locale
        const success = successLocale === option.locale

        return (
          <button
            key={option.locale}
            type="button"
            className="language-switcher__option"
            data-active={active ? 'true' : 'false'}
            data-ripple={rippleLocale === option.locale ? 'true' : 'false'}
            aria-label={t(option.ariaLabel[0], option.ariaLabel[1])}
            aria-pressed={active}
            onPointerDown={() => showRipple(option.locale)}
            onClick={() => switchLocale(option.locale)}
          >
            <span className="language-switcher__label">{option.label}</span>
            <Check
              className="language-switcher__check"
              data-visible={success ? 'true' : 'false'}
              aria-hidden="true"
            />
          </button>
        )
      })}
      <span className="sr-only" aria-live="polite">
        {statusText ? t(statusText[0], statusText[1]) : ''}
      </span>
    </div>
  )
}
