import type { Metadata } from 'next'
import { Container } from '@/components/container'
import { CTASection } from '@/components/cta-section'
import { PageHero } from '@/components/page-hero'

export const metadata: Metadata = {
  title: 'ขั้นตอนการใช้บริการ',
  description:
    'ขั้นตอนการติดต่อ แจ้งข้อเท็จจริง ตรวจเอกสาร วางแนวทาง และดำเนินการทางกฎหมายกับสำนักกฎหมายเที่ยงธรรมทนายความ',
}

const steps = [
  {
    title: 'ติดต่อสำนักงาน',
    description: 'ติดต่อผ่านโทรศัพท์ Line Facebook WhatsApp หรืออีเมลของสำนักงาน',
  },
  {
    title: 'แจ้งข้อเท็จจริงเบื้องต้น',
    description: 'เล่าเหตุการณ์ตามลำดับ ระบุคู่กรณี กำหนดเวลาที่เกี่ยวข้อง และเป้าหมายที่ต้องการ',
  },
  {
    title: 'ตรวจเอกสารและประเมินแนวทาง',
    description: 'ทีมงานตรวจข้อมูล เอกสาร พยานหลักฐาน และสอบถามประเด็นที่จำเป็นเพิ่มเติม',
  },
  {
    title: 'วางกลยุทธ์ทางคดี',
    description: 'อธิบายสิทธิ ทางเลือก ขั้นตอน ค่าใช้จ่าย ความเสี่ยง และขอบเขตงานก่อนตัดสินใจ',
  },
  {
    title: 'ดำเนินการตามขั้นตอนทางกฎหมาย',
    description: 'เจรจา จัดทำหนังสือ ยื่นคำร้อง ฟ้องคดี ต่อสู้คดี หรือดำเนินงานตามขอบเขตที่ตกลง',
  },
] as const

export default function ProcessPage() {
  return (
    <main>
      <PageHero
        title="ขั้นตอนการใช้บริการ"
        description="เริ่มต้นได้โดยเล่าข้อเท็จจริงตามลำดับและส่งเอกสารที่มี โดยไม่จำเป็นต้องรู้ศัพท์กฎหมาย"
        crumbs={[{ href: '/', label: 'หน้าแรก' }, { label: 'ขั้นตอนการใช้บริการ' }]}
      />
      <section className="py-14 md:py-20">
        <Container>
          <ol className="grid gap-x-8 gap-y-10 border-t border-border pt-8 md:grid-cols-2 lg:grid-cols-5">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className="font-serif text-2xl font-bold text-gold-ink" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h2 className="mt-2 font-serif text-xl font-bold leading-snug text-primary">{step.title}</h2>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{step.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <CTASection
        title="พร้อมแจ้งข้อมูลเบื้องต้น?"
        description="ส่งข้อเท็จจริงและเอกสารที่มี ทีมงานจะติดต่อกลับเพื่อแจ้งขั้นตอนที่เหมาะสม"
      />
    </main>
  )
}
