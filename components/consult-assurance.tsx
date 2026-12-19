import { Container } from '@/components/container'
import { SectionHeading } from '@/components/section-heading'

/**
 * แถบจุดยืนสำนักงาน: ปรึกษาเบื้องต้นฟรี + ประสบการณ์ 19+ ปี + ทีม 8 ทนาย
 * (ไม่มีตารางราคา — ค่าบริการแจ้งเป็นรายคดีก่อนเริ่มงาน)
 */
export function ConsultAssurance({ locale = 'th' }: { locale?: 'th' | 'en' }) {
  const isEnglish = locale === 'en'
  const points = isEnglish
    ? [
        { title: 'Free initial assessment', description: 'Tell your story, send documents, and get a preliminary evaluation at no charge.' },
        { title: '19+ years of experience', description: 'Established in 2007, led by a lawyer with over 19 years of practice.' },
        { title: '8 litigation lawyers', description: 'A team covering almost every type of court case, civil and criminal.' },
        { title: 'Nationwide representation', description: 'Online consultation and court representation across Thailand.' },
      ]
    : [
        { title: 'ปรึกษาเบื้องต้นฟรี', description: 'เล่าเรื่อง ส่งเอกสาร รับการประเมินแนวทางเบื้องต้น ไม่เสียค่าใช้จ่าย' },
        { title: 'ประสบการณ์กว่า 19 ปี', description: 'ก่อตั้ง พ.ศ. 2550 นำโดยทนายความประสบการณ์กว่า 19 ปี' },
        { title: 'ทีมทนาย 8 คน', description: 'เชี่ยวชาญงานอรรถคดีแทบทุกประเภทคดี ทั้งแพ่งและอาญา' },
        { title: 'รับว่าความทั่วราชอาณาจักร', description: 'ปรึกษาออนไลน์ นัดหมาย และว่าความทั่วประเทศ' },
      ]
  return (
    <section className="py-14 md:py-20">
      <Container className="max-w-5xl">
        <SectionHeading
          align="center"
          title={isEnglish ? 'Free First Advice From 19+ Years of Practice' : 'ปรึกษาฟรีก่อน ด้วยประสบการณ์กว่า 19 ปี'}
        />
        <div className="mt-10 grid gap-x-8 gap-y-8 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((point) => (
            <div key={point.title}>
              <h3 className="font-serif text-lg font-bold text-primary">{point.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{point.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
