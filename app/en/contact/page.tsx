'use client'

import { Clock3, Mail, MapPin, Phone } from 'lucide-react'
import { Container } from '@/components/container'
import { CTASection } from '@/components/cta-section'
import { LineIcon } from '@/components/icons/brand-icons'
import { MapSection } from '@/components/map-section'
import { PageHero } from '@/components/page-hero'
import { officeContact } from '@/lib/data/office'
import { useTranslation } from '@/lib/i18n'

export default function EnglishContactPage() {
  const { t } = useTranslation()

  const contacts = [
    { icon: Phone, label: t('โทรศัพท์', 'Phone'), value: officeContact.phones.join(' / '), href: `tel:${officeContact.phones[0].replace(/-/g, '')}` },
    { icon: LineIcon, label: 'Line', value: officeContact.line, href: officeContact.lineUrl },
    { icon: Mail, label: 'Email', value: officeContact.email, href: `mailto:${officeContact.email}` },
    { icon: Clock3, label: t('เวลาทำการ', 'Office Hours'), value: officeContact.hoursEn },
  ]

  return (
    <main>
      <PageHero
        title={t('ติดต่อเรา', 'Contact Us')}
        description={t('เลือกช่องทางที่สะดวกเพื่อสอบถาม หรือนัดหมายล่วงหน้าเพื่อให้ทีมงานเตรียมข้อมูลสำหรับเรื่องของคุณ', 'Choose a convenient contact channel or arrange an appointment so our team can prepare for your matter and documents.')}
        locale="en"
        crumbs={[{ href: '/en', label: t('หน้าแรก', 'Home') }, { label: t('ติดต่อเรา', 'Contact Us') }]}
      />
      <section className="py-14 md:py-20">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {contacts.map((item) => {
              const ItemIcon = item.icon
              const content = (
                <>
                  <span className="flex size-10 items-center justify-center rounded-lg bg-secondary text-primary">
                    <ItemIcon className="size-5" aria-hidden="true" />
                  </span>
                  <p className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">{item.label}</p>
                  <p className="mt-1.5 break-words font-serif text-lg font-bold leading-7 text-primary">{item.value}</p>
                </>
              )
              const cardClass = 'flex flex-col rounded-xl border border-border bg-card p-6 shadow-card transition-colors hover:border-gold/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold'
              return item.href ? (
                <a key={item.label} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={cardClass}>
                  {content}
                </a>
              ) : (
                <div key={item.label} className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-card">{content}</div>
              )
            })}
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-[0.45fr_1fr]">
            <div className="rounded-2xl bg-primary p-7 text-primary-foreground">
              <MapPin className="size-6 text-gold-on-dark" aria-hidden="true" />
              <h2 className="mt-4 font-serif text-2xl font-bold text-gold-on-dark">{t('ที่ตั้งสำนักงาน', 'Office Address')}</h2>
              <p className="mt-3 leading-8 text-primary-foreground/85">{officeContact.addressEn}</p>
              <p className="mt-5 text-sm leading-7 text-primary-foreground/75">
                {t(
                  'กรุณานัดหมายล่วงหน้าก่อนเข้าพบ เพื่อให้ทีมงานยืนยันวันเวลาและแจ้งเอกสารที่ควรเตรียมมาให้พร้อม',
                  'Please arrange an appointment before visiting so our team can confirm the time and advise which documents to bring.',
                )}
              </p>
            </div>
            <MapSection />
          </div>
        </Container>
      </section>
      <CTASection title={t('ต้องการปรึกษาเรื่องของคุณก่อนนัดหมาย?', 'Would You Like to Speak With Our Team Before Your Appointment?')} />
    </main>
  )
}
