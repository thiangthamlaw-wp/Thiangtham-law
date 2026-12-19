'use client'

import Image from 'next/image'
import Link from 'next/link'
import {
  Clock3,
  MapPin,
  Phone,
} from 'lucide-react'
import { Container } from '@/components/container'
import {
  FacebookIcon,
  LineIcon,
  WhatsAppIcon,
} from '@/components/icons/brand-icons'
import { articleCategories } from '@/lib/data/articles'
import { publicNavigation, serviceMenuLinks } from '@/lib/data/navigation'
import { officeContact, officeInfo } from '@/lib/data/office'
import { featuredLegalServices } from '@/lib/data/services'
import { siteConfig } from '@/lib/site-data'
import { getLocalePath, useTranslation } from '@/lib/i18n'

const socialLinkClass =
  'flex size-11 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-gold-on-dark transition-colors duration-200 hover:border-gold-on-dark hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-on-dark'

const footerLinkClass =
  'rounded-sm text-primary-foreground/70 transition-colors hover:text-gold-on-dark'

export function SiteFooter() {
  const { locale, t } = useTranslation()

  return (
    <footer className="relative border-t border-white/10 bg-primary-dark text-primary-foreground">
      <Container className="grid gap-12 py-16 md:py-20 sm:grid-cols-2 xl:grid-cols-[1.5fr_0.8fr_1fr_1fr_1.5fr]">
        <div className="max-w-xs">
          <div className="flex items-center gap-3">
            <Image
              src="/law-office-seal.png"
              alt=""
              width={52}
              height={52}
              className="size-[52px] shrink-0 object-contain"
              aria-hidden="true"
            />
            <span className="font-serif text-xl font-bold tracking-tight text-white">
              {t(siteConfig.name, officeInfo.englishName)}
            </span>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-primary-foreground/70">
            {t(
              `ก่อตั้งเมื่อปี พ.ศ. ${officeInfo.establishedYear} นำโดย${officeInfo.headLawyer} ผู้มีประสบการณ์เป็นทนายความมากกว่า 19 ปี พร้อมทีมทนายความ 8 คน`,
              'Established in 2007 and led by Mr. Kasem Chimphlee, who has over 19 years of legal experience, with a team of 8 lawyers.',
            )}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={officeContact.facebookUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className={socialLinkClass}
            >
              <FacebookIcon className="size-5" />
            </a>
            <a
              href={officeContact.lineUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Line"
              className={socialLinkClass}
            >
              <LineIcon className="size-5" />
            </a>
            <a
              href={`https://wa.me/${officeContact.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className={socialLinkClass}
            >
              <WhatsAppIcon className="size-5" />
            </a>
          </div>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gold-on-dark">{t('ลิงก์ด่วน', 'Quick Links')}</h2>
          <ul className="mt-6 space-y-3.5 text-sm">
            {publicNavigation.map((link) => (
              <li key={link.href}>
                <Link href={getLocalePath(link.href, locale)} className={footerLinkClass}>
                  {t(link.label, link.labelEn)}
                </Link>
              </li>
            ))}
            {locale === 'th' && (
              <>
                <li>
                  <Link href="/th/lawyer-det-udom" className={`${footerLinkClass} font-medium text-gold-on-dark`}>
                    ทนายความเดชอุดม
                  </Link>
                </li>
                <li>
                  <Link href="/th/lawyer-ubon-ratchathani" className={`${footerLinkClass} font-medium text-gold-on-dark`}>
                    ทนายความอุบลราชธานี
                  </Link>
                </li>
              </>
            )}
            <li>
              <Link href={getLocalePath('/team', locale)} className={footerLinkClass}>
                {t('ทนายความ และทีมงาน', 'Lawyers & Team')}
              </Link>
            </li>
            <li>
              <Link href={getLocalePath('/privacy', locale)} className={footerLinkClass}>
                {t('นโยบายความเป็นส่วนตัว', 'Privacy Policy')}
              </Link>
            </li>
            <li>
              <Link href={getLocalePath('/terms', locale)} className={footerLinkClass}>
                {t('ข้อกำหนดการใช้งาน', 'Terms of Use')}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gold-on-dark">{t('บริการกฎหมาย', 'Legal Services')}</h2>
          <ul className="mt-6 space-y-3.5 text-sm">
            {featuredLegalServices.map((service) => (
              <li key={service.slug}>
                <Link
                  href={getLocalePath(`/services/${service.slug}`, locale)}
                  className={footerLinkClass}
                >
                  {t(
                    service.title,
                    serviceMenuLinks.find((item) => item.href === `/services/${service.slug}`)?.labelEn ?? service.title,
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gold-on-dark">{t('หมวดบทความ', 'Article Categories')}</h2>
          <ul className="mt-6 space-y-3.5 text-sm">
            {articleCategories.slice(0, 6).map((category) => (
              <li key={category.key}>
                <Link
                  href={`${getLocalePath('/articles', locale)}?category=${category.key}`}
                  className={footerLinkClass}
                >
                  {t(category.label, category.labelEn)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-white/10 pt-6 xl:border-l xl:border-t-0 xl:pl-8 xl:pt-0">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gold-on-dark">{t('ติดต่อสำนักงาน', 'Contact Office')}</h2>
          <ul className="mt-6 space-y-5 text-sm leading-relaxed text-primary-foreground/75">
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-gold-on-dark" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                {officeContact.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/-/g, '')}`}
                    className="block rounded-sm font-semibold text-white transition-colors hover:text-gold-on-dark"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </li>
            <li className="flex gap-3">
              <LineIcon className="mt-1 size-4 shrink-0 text-gold-on-dark" />
              <a
                href={officeContact.lineUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-sm font-semibold text-white transition-colors hover:text-gold-on-dark"
              >
                Line ID: {officeContact.line}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold-on-dark" aria-hidden="true" />
              <a
                href={officeContact.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-sm text-primary-foreground/75 transition-colors hover:text-gold-on-dark"
              >
                {t(officeContact.address, officeContact.addressEn)}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock3 className="mt-0.5 size-4 shrink-0 text-gold-on-dark" aria-hidden="true" />
              <span className="text-primary-foreground/75">
                {t(officeContact.hours, officeContact.hoursEn)}
              </span>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10 bg-black/20">
        <Container className="flex flex-col gap-4 py-8 text-[12px] font-medium leading-relaxed text-primary-foreground/65 md:flex-row md:items-center md:justify-between">
          <p className="max-w-3xl text-balance">
            {t(
              'คำเตือน: ข้อมูลในเว็บไซต์นี้จัดทำขึ้นเพื่อให้ความรู้ทั่วไป ไม่ถือเป็นคำปรึกษาทางกฎหมายเฉพาะกรณี การให้คำแนะนำที่เหมาะสมต้องพิจารณาจากข้อเท็จจริง เอกสาร และกำหนดเวลาที่เกี่ยวข้องในแต่ละเรื่องโดยเฉพาะ',
              'Disclaimer: The information on this website is for general educational purposes only and does not constitute legal advice for any specific case. Appropriate legal counsel requires a thorough review of the specific facts, documents, and relevant deadlines.',
            )}
          </p>
          <div className="flex shrink-0 flex-col items-end gap-1">
            <p>© {new Date().getFullYear()} {t(siteConfig.name, officeInfo.englishName)}</p>
            <p className="opacity-60 tracking-[0.12em]">AUTHENTIC LEGAL COUNSEL</p>
            <a
              href="/llms.txt"
              className="rounded-sm text-[11px] underline decoration-gold-on-dark/40 underline-offset-4 transition-colors hover:text-gold-on-dark"
            >
              {t('ข้อมูลสำหรับ AI', 'AI-ready information')}
            </a>
          </div>
        </Container>
      </div>
    </footer>
  )
}
