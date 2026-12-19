import type { ArticleCategoryKey } from '@/lib/data/articles'
import type { Locale } from '@/lib/i18n-config'

/**
 * Rich content for the dedicated "คู่มือประชาชน" (public guide) pages under
 * /legal-knowledge/[slug].
 *
 * Statutory texts, Supreme Court co-citation counts and case references are
 * sourced from ThaiDeka (https://deka.in.th/laws) and are general orientation
 * only — they are not legal advice. Verify the current official text before
 * relying on any provision.
 */

export type GuideCoCitedSection = {
  ref: string
  lawShort: string
  lawShortEn: string
  count: number
  url: string
}

export type GuideCaseRef = {
  caseNo: string
  note: string
  noteEn: string
  url: string
}

export type GuideStatute = {
  id: string
  lawTitle: string
  lawShort: string
  section: string
  topic: string
  topicEn: string
  summary: string
  summaryEn: string
  url: string
  coCited?: GuideCoCitedSection[]
  cases?: GuideCaseRef[]
}

export type GuideStep = { title: string; description: string }
export type GuideDocumentGroup = { title: string; items: string[] }
export type GuideSection = { heading: string; paragraphs?: string[]; bullets?: string[] }
export type GuideFaq = { q: string; a: string }

export type GuideContent = {
  title: string
  metaTitle: string
  metaDescription: string
  keywords: string[]
  description: string
  readTime: string
  quickAnswer: string
  steps: GuideStep[]
  documentGroups: GuideDocumentGroup[]
  sections: GuideSection[]
  faqs: GuideFaq[]
  ctaTitle: string
  ctaDescription: string
}

export type RelatedGuideService = {
  href: string
  labelTh: string
  labelEn: string
  descriptionTh: string
  descriptionEn: string
}

export type LegalGuide = {
  slug: string
  articleCategoryKey: ArticleCategoryKey
  updated: string
  content: Record<Locale, GuideContent>
  statutes: GuideStatute[]
  relatedServices: RelatedGuideService[]
}

const DEKA = 'https://deka.in.th/laws'
const DEKA_CASE = 'https://deka.in.th/deka'
const DEKA_CCC = `${DEKA}/ccc`
const DEKA_CPC = `${DEKA}/ccp`
const DEKA_CPCRIM = `${DEKA}/cpc`
const DEKA_PC = `${DEKA}/pc`
const DEKA_LAWYERS = `${DEKA}/%E0%B8%970001-1b-0001`
const DEKA_LABOUR = `${DEKA}/%E0%B8%840077-1b-0001`
const DEKA_LABOUR_COURT = `${DEKA}/%E0%B8%880018-1b-0001`
const DEKA_CHEQUE = `${DEKA}/%E0%B8%A70017-1b-0001`
const DEKA_UNFAIR_TERMS = `${DEKA}/%E0%B8%A70049-1b-0001`

const co = (
  ref: string,
  lawShort: string,
  lawShortEn: string,
  count: number,
  url: string,
): GuideCoCitedSection => ({ ref, lawShort, lawShortEn, count, url })

export const legalGuides: LegalGuide[] = [
  {
    slug: 'hiring-lawyer',
    articleCategoryKey: 'lawyer-guide',
    updated: '2026-12-19',
    content: {
      th: {
        title: 'คู่มือว่าจ้างทนายความ',
        metaTitle: 'คู่มือว่าจ้างทนายความ วิธีเลือกทนาย เอกสาร และค่าจ้างที่ควรตกลง',
        metaDescription:
          'คู่มือการเลือกและว่าจ้างทนายความ: ตรวจสอบใบอนุญาต เตรียมเอกสารก่อนปรึกษา ถามแนวทางคดีและค่าจ้าง ทำข้อตกลงว่าจ้างเป็นหนังสือ รวมถึงข้อควรระวังเรื่องค่าจ้างว่าความและมาตราที่เกี่ยวข้อง โทร 082-377-2404',
        keywords: [
          'จ้างทนาย',
          'ค่าจ้างทนายความ',
          'เลือกทนายความ',
          'ปรึกษาทนาย',
          'หนังสือมอบอำนาจ',
          'สัญญาจ้างว่าความ',
        ],
        description:
          'แนวทางเตรียมข้อมูล เลือกทนายความ และตกลงขอบเขตงานก่อนว่าจ้าง เพื่อให้การทำงานคดีชัดเจนตั้งแต่ต้น',
        readTime: 'อ่าน 7 นาที',
        quickAnswer:
          'ก่อนว่าจ้างทนาย ควรตรวจสอบว่าเป็นทนายความที่ขึ้นทะเบียนกับสภาทนายความ เล่าข้อเท็จจริงและส่งเอกสารที่เกี่ยวข้องให้ครบ ถามแนวทางดำเนินคดี ความเป็นไปได้ ระยะเวลา และค่าใช้จ่ายทั้งหมดให้ชัดเจน แล้วจัดทำข้อตกลงว่าจ้างเป็นหนังสือที่ระบุขอบเขตงาน งวดชำระ ค่าใช้จ่ายอื่น และเงื่อนไขการบอกเลิกสัญญา',
        steps: [
          {
            title: 'รวบรวมข้อเท็จจริงและเอกสาร',
            description:
              'เขียนลำดับเหตุการณ์ วันเวลา บุคคลที่เกี่ยวข้อง และรายการเอกสารที่มีอยู่ พร้อมระบุว่าต้องการให้ทนายช่วยเรื่องใด เช่น ตรวจสัญญา เจรจา หรือต่อสู้คดี',
          },
          {
            title: 'เลือกทนายที่ตรงกับประเภทคดี',
            description:
              'ตรวจสอบชื่อและสถานะทนายความกับสภาทนายความ ดูประสบการณ์และผลงานในคดีลักษณะเดียวกับเรื่องของท่าน และถามว่าสำนักงานมีทนายคนใดดูแลคดี',
          },
          {
            title: 'ปรึกษาเบื้องต้นและประเมินแนวทาง',
            description:
              'เล่าข้อเท็จจริงตามจริงทั้งจุดแข็งและจุดอ่อน ถามทางเลือกทางกฎหมาย ความเป็นไปได้ ระยะเวลา และความเสี่ยง เพื่อใช้ตัดสินใจก่อนมอบหมายงาน',
          },
          {
            title: 'ตกลงขอบเขตงานและค่าจ้างเป็นหนังสือ',
            description:
              'ระบุงานที่รวมและไม่รวม วิธีคิดค่าจ้าง งวดชำระ ค่าใช้จ่ายศาล ค่าเดินทาง ค่าพยาน และเงื่อนไขเมื่อมีการบอกเลิกสัญญา',
          },
          {
            title: 'จัดทำหนังสือมอบอำนาจและเอกสารแต่งตั้ง',
            description:
              'ลงนามในหนังสือมอบอำนาจตามแบบที่สำนักงานหรือศาลกำหนด เก็บสำเนาเอกสารทุกฉบับ และกำหนดว่าทนายมีอำนาจดำเนินการใดได้บ้าง',
          },
          {
            title: 'ติดตามความคืบหน้าและเก็บหลักฐานการชำระ',
            description:
              'กำหนดช่องทางและความถี่ในการรายงานความคืบหน้า แจ้งข้อมูลใหม่ที่กระทบคดีทันที และขอใบเสร็จหรือหลักฐานการชำระเงินทุกครั้ง',
          },
        ],
        documentGroups: [
          {
            title: 'ข้อมูลส่วนตัวและคู่กรณี',
            items: [
              'บัตรประจำตัวประชาชนและทะเบียนบ้าน',
              'ข้อมูลติดต่อคู่กรณีหรือหน่วยงานที่เกี่ยวข้อง (ถ้ามี)',
              'รายชื่อพยานหรือบุคคลที่เกี่ยวข้อง (ถ้ามี)',
            ],
          },
          {
            title: 'เอกสารเกี่ยวกับเรื่อง',
            items: [
              'สัญญา ข้อตกลง หนังสือบอกกล่าว หรือหนังสือทวงถาม',
              'หลักฐานการชำระเงิน ใบเสร็จ รายการโอน และใบแจ้งหนี้',
              'ข้อความสนทนา อีเมล ภาพถ่าย หรือวิดีโอที่เกี่ยวข้อง',
              'เอกสารทรัพย์สิน หนี้สิน หรือรายได้ที่เกี่ยวข้องกับข้อพิพาท',
            ],
          },
          {
            title: 'เอกสารจากศาลหรือหน่วยงาน',
            items: [
              'หมายศาล คำฟ้อง หรือคำให้การ',
              'หนังสือเชิญ หนังสือแจ้งจากหน่วยงานของรัฐ',
              'บันทึกหรือคำสั่งใด ๆ ที่ได้รับก่อนปรึกษา',
            ],
          },
          {
            title: 'สรุปสำหรับการปรึกษา',
            items: [
              'ลำดับเหตุการณ์โดยย่อ 1–2 หน้า',
              'รายการคำถามและสิ่งที่ต้องการให้ทนายช่วยดำเนินการ',
              'เป้าหมายหรือผลลัพธ์ที่ต้องการ รวมถึงสิ่งที่ยอมรับได้',
            ],
          },
        ],
        sections: [
          {
            heading: 'ค่าจ้างทนายความคิดอย่างไร และควรตกลงอะไรบ้าง',
            paragraphs: [
              'ค่าจ้างว่าความอาจคิดแบบรายชั่วโมง เหมาจ่ายตามขั้นตอน เหมาจ่ายทั้งคดี หรือตามลักษณะงานที่ตกลงกันไว้ สิ่งสำคัญคือต้องระบุให้ชัดว่าเป็นแบบใด ครอบคลุมงานถึงขั้นตอนไหน และมีค่าใช้จ่ายใดแยกต่างหาก เช่น ค่าฤชาธรรมเนียมศาล ค่าเดินทาง ค่าถ่ายเอกสาร หรือค่าพยาน',
              'ควรทำข้อตกลงเป็นหนังสือและเก็บสำเนาไว้ ทั้งนี้ รูปแบบการคิดค่าจ้างบางลักษณะที่ให้ทนายเข้าไปมีส่วนได้เสียในทรัพย์สินหรือผลประโยชน์ที่จะได้รับจากคดีอาจขัดต่อข้อบังคับว่าด้วยมรรยาททนายความ และเสี่ยงต่อการตกเป็นโมฆะได้ จึงควรปรึกษาให้เข้าใจก่อนลงนาม',
            ],
            bullets: [
              'ระบุขอบเขตงานและขั้นตอนที่รวมอยู่ในค่าจ้าง',
              'ระบุจำนวนเงิน กำหนดชำระ และค่าใช้จ่ายที่ต้องจ่ายเพิ่มเติม',
              'ระบุเงื่อนไขการบอกเลิกสัญญาและค่าใช้จ่ายที่เกิดขึ้นแล้ว',
              'ขอใบเสร็จรับเงินทุกครั้งที่ชำระ',
            ],
          },
          {
            heading: 'คำถามที่ควรถามก่อนตัดสินใจ',
            bullets: [
              'ทนายเคยดำเนินคดีลักษณะเดียวกับเรื่องนี้มากน้อยเพียงใด',
              'จากข้อเท็จจริงและเอกสารตอนนี้ แนวทางดำเนินการมีทางเลือกใดบ้าง',
              'แต่ละทางเลือกใช้เวลาประมาณเท่าใด และมีข้อดีข้อเสียอย่างไร',
              'ใครเป็นผู้รับผิดชอบคดีและจะรายงานความคืบหน้าอย่างไร',
              'ค่าใช้จ่ายทั้งหมดมีอะไรบ้าง และจะเรียกเก็บเมื่อใด',
              'ความเสี่ยงหรือจุดอ่อนของคดีที่ควรทราบมีอะไรบ้าง',
            ],
          },
          {
            heading: 'ข้อควรระวังในการว่าจ้างทนาย',
            bullets: [
              'ระวังผู้ที่ไม่มีใบอนุญาตหรือแอบอ้างว่าเป็นทนายความ สามารถตรวจสอบรายชื่อทนายความได้จากสภาทนายความ',
              'ไม่ควรเชื่อคำรับรองว่าจะชนะคดีแน่นอน เพราะผลคดีขึ้นอยู่กับพยานหลักฐาน ข้อกฎหมาย และดุลพินิจของศาล',
              'เล่าข้อเท็จจริงตามจริงและไม่ปกปิดเอกสาร เพราะข้อมูลที่ไม่ครบอาจทำให้ประเมินแนวทางผิดพลาด',
              'เก็บสำเนาเอกสารที่มอบให้ทนายและสำเนาหนังสือมอบอำนาจทุกฉบับ',
              'หากต้องการเปลี่ยนทนายระหว่างคดี ควรตรวจข้อตกลงและปรึกษาถึงขั้นตอนการถอนตัวและการแจ้งศาล',
            ],
          },
          {
            heading: 'ทนายความมีหน้าที่รักษาความลับอย่างไร',
            paragraphs: [
              'ทนายความมีหน้าที่รักษาความลับของลูกความตามกฎหมายและข้อบังคับมรรยาททนายความ โดยจะเปิดเผยข้อมูลเท่าที่จำเป็นต่อการดำเนินคดีหรือเมื่อได้รับความยินยอมจากลูกความ ท่านจึงสามารถให้ข้อมูลที่ละเอียดและเป็นความจริงเพื่อให้ทนายประเมินคดีได้อย่างถูกต้อง',
            ],
          },
        ],
        faqs: [
          {
            q: 'ปรึกษาทนายครั้งแรกต้องเตรียมอะไรบ้าง?',
            a: 'เตรียมบัตรประชาชน เอกสารที่เกี่ยวข้องทั้งหมด และสรุปลำดับเหตุการณ์โดยย่อ หากมีหมายศาลหรือหนังสือจากหน่วยงานควรนำมาด้วย เพื่อให้ทนายประเมินข้อเท็จจริงได้ตั้งแต่ครั้งแรก',
          },
          {
            q: 'การปรึกษาเบื้องต้นมีค่าใช้จ่ายหรือไม่?',
            a: 'แล้วแต่ข้อตกลงของแต่ละสำนักงาน บางแห่งให้ปรึกษาเบื้องต้นก่อนประเมิน บางแห่งคิดค่าปรึกษาตามเวลาหรือเหมา ควรสอบถามอัตราค่าธรรมเนียมและขอบเขตการให้คำปรึกษาให้ชัดเจนก่อนนัดหมาย',
          },
          {
            q: 'เปลี่ยนทนายความระหว่างคดีได้หรือไม่?',
            a: 'ทำได้ แต่ต้องตรวจข้อตกลงการว่าจ้างเรื่องค่าจ้างและเงื่อนไขการบอกเลิก รวมถึงต้องดำเนินการขอถอนตัวหรือแต่งตั้งทนายใหม่ต่อศาลตามขั้นตอน ควรปรึกษาทนายคนใหม่หรือทนายทั้งสองฝ่ายก่อนดำเนินการ',
          },
          {
            q: 'ทนายต้องไปศาลเองทุกนัดหรือไม่?',
            a: 'โดยทั่วไปทนายผู้รับมอบอำนาจจะเป็นผู้ดำเนินการในคดี แต่บางกรณีอาจมอบหมายทนายร่วมในสำนักงานเดียวกันหรือขอเลื่อนนัดได้ตามเหตุผลที่เหมาะสม ควรตกลงเรื่องนี้ให้ชัดเจนตั้งแต่ต้น',
          },
          {
            q: 'หากไม่พอใจการทำงานของทนายจะทำอย่างไร?',
            a: 'ควรแจ้งข้อกังวลและขอคำชี้แจงจากทนายก่อน หากยังไม่ได้รับคำตอบหรือพบว่าทนายประพฤติผิดมรรยาท สามารถศึกษาขั้นตอนการร้องเรียนต่อสภาทนายความได้',
          },
        ],
        ctaTitle: 'มีคดีหรือข้อพิพาทที่ยังไม่แน่ใจว่าควรเริ่มอย่างไร?',
        ctaDescription:
          'ส่งรายละเอียดเบื้องต้นและเอกสารที่มี ทีมทนายของสำนักงานจะช่วยประเมินแนวทางและอธิบายขั้นตอนก่อนตัดสินใจว่าจ้าง',
      },
      en: {
        title: 'Guide to Hiring a Lawyer',
        metaTitle: 'Guide to Hiring a Lawyer in Thailand: How to Choose, Fees, and Documents',
        metaDescription:
          'A practical guide to hiring a lawyer in Thailand: verify a licence, prepare documents, ask the right questions about strategy and fees, and put the engagement in writing — with key statutory references from ThaiDeka.',
        keywords: [
          'hire a lawyer Thailand',
          'lawyer fees Thailand',
          'how to choose a lawyer',
          'power of attorney lawyer',
          'legal consultation Thailand',
        ],
        description:
          'How to prepare information, choose a lawyer, and agree the scope of work before you hire, so that your case is clear from day one.',
        readTime: '7 min read',
        quickAnswer:
          'Before hiring a lawyer, verify that they are registered with the Lawyers Council of Thailand, share the full facts and relevant documents, and ask about the legal options, likely timeline, risks, and all fees. Put the engagement in writing, setting out the scope of work, payment schedule, extra costs, and how the engagement can be ended.',
        steps: [
          {
            title: 'Gather the facts and documents',
            description:
              'Write a short chronology with dates, people involved, and the documents you hold. Identify what you want the lawyer to do — review a contract, negotiate, or defend a case.',
          },
          {
            title: 'Choose a lawyer who handles your type of case',
            description:
              'Verify the lawyer’s name and status with the Lawyers Council of Thailand, review their experience in similar matters, and ask who in the firm will actually handle your case.',
          },
          {
            title: 'Use the first consultation to assess your options',
            description:
              'Tell the full story, including the strengths and weaknesses. Ask about legal options, likely outcomes, timeframe, and risks before you decide to engage anyone.',
          },
          {
            title: 'Agree the scope and fees in writing',
            description:
              'State which work is included and excluded, how fees are calculated, payment stages, court fees, travel and witness expenses, and what happens if the engagement ends.',
          },
          {
            title: 'Sign the power of attorney and supporting documents',
            description:
              'Sign the power of attorney in the form required by the firm or the court, keep copies of everything, and confirm exactly what authority the lawyer will have.',
          },
          {
            title: 'Track progress and keep payment records',
            description:
              'Agree how often and through which channel you will receive updates, share new information promptly, and request a receipt for every payment.',
          },
        ],
        documentGroups: [
          {
            title: 'Personal details and the other party',
            items: [
              'ID card and house registration',
              'Contact details of the other party or relevant agency (if any)',
              'Names and contact details of witnesses or other people involved (if any)',
            ],
          },
          {
            title: 'Documents about the matter',
            items: [
              'Contracts, agreements, demand letters, or notices',
              'Proof of payment, receipts, bank transfer records, and invoices',
              'Relevant chats, emails, photos, or videos',
              'Documents about assets, debts, or income connected to the dispute',
            ],
          },
          {
            title: 'Court or official documents',
            items: [
              'Court summons, plaint, or answer',
              'Invitations or notices from government agencies',
              'Any orders or records you have already received',
            ],
          },
          {
            title: 'A summary for the consultation',
            items: [
              'A one-to-two page chronology of events',
              'A list of questions and what you want the lawyer to do',
              'Your goals and what outcomes you would accept',
            ],
          },
        ],
        sections: [
          {
            heading: 'How are lawyers’ fees set, and what should be agreed?',
            paragraphs: [
              'Fees may be charged hourly, as a fixed fee for each stage, as a fixed fee for the whole case, or in another structure you agree. What matters is that the written terms state which model applies, how far the work covers, and which costs are payable separately — for example court fees, travel, copying, or witness expenses.',
              'Always put the engagement in writing and keep a copy. Fee arrangements that give a lawyer a share of the property or benefit recovered in a case may conflict with the professional ethics regulations and risk being void, so seek advice and understand the terms before signing.',
            ],
            bullets: [
              'Set out the scope of work and the stages included in the fee',
              'State the amount, payment dates, and any extra costs',
              'Explain what happens on termination and how costs already incurred are handled',
              'Ask for a receipt every time you pay',
            ],
          },
          {
            heading: 'Questions to ask before you decide',
            bullets: [
              'How many matters like mine has the lawyer handled?',
              'Based on the facts and documents so far, what are the possible approaches?',
              'How long might each approach take, and what are the pros and cons?',
              'Who will be responsible for the case, and how will progress be reported?',
              'What are all the costs, and when will they be charged?',
              'What are the main risks or weaknesses I should know about?',
            ],
          },
          {
            heading: 'Practical cautions',
            bullets: [
              'Be wary of anyone who is not licensed to practise as a Thai lawyer; you can check the register with the Lawyers Council of Thailand.',
              'Treat guarantees of a certain win with caution — outcomes depend on evidence, the law, and the court’s discretion.',
              'Tell the truth and disclose the documents you have; incomplete facts lead to poor assessments.',
              'Keep copies of every document you give the lawyer and of the power of attorney.',
              'If you need to change lawyers during a case, review the engagement terms and ask about withdrawal and notifying the court.',
            ],
          },
          {
            heading: 'What about confidentiality?',
            paragraphs: [
              'Lawyers owe their clients a duty of confidentiality under the law and professional ethics regulations. Information is disclosed only as necessary to conduct the case or with the client’s consent, so you can give full and candid instructions for an accurate assessment.',
            ],
          },
        ],
        faqs: [
          {
            q: 'What should I bring to a first consultation?',
            a: 'Bring your ID card, all relevant documents, and a short chronology. If you have received a court summons or an official letter, bring those too so the lawyer can assess the facts immediately.',
          },
          {
            q: 'Is an initial consultation free?',
            a: 'It depends on the firm. Some offer an initial consultation before assessment; others charge by time or a flat fee. Ask about the rate and what the consultation covers before booking.',
          },
          {
            q: 'Can I change lawyers during a case?',
            a: 'Yes, but you must review the fee and termination terms in your engagement, and the change of lawyer must be notified to the court under its procedure. Speak to your new lawyer or both lawyers before acting.',
          },
          {
            q: 'Must the lawyer attend every court hearing in person?',
            a: 'Usually the lawyer holding the power of attorney conducts the case, but in some situations a colleague in the same firm may attend or a hearing may be adjourned for good reason. Agree this clearly at the start.',
          },
          {
            q: 'What can I do if I am unhappy with the lawyer’s work?',
            a: 'Raise your concerns with the lawyer and ask for an explanation first. If the issue is not resolved or involves a breach of professional ethics, you can ask the Lawyers Council of Thailand about its complaint process.',
          },
        ],
        ctaTitle: 'Not sure where to start with your case or dispute?',
        ctaDescription:
          'Send us the initial facts and available documents. Our legal team will review them and explain the options before you decide whether to hire us.',
      },
    },
    statutes: [
      {
        id: 'lawyers-act-27',
        lawTitle: 'พ.ร.บ.ทนายความ พ.ศ. 2528',
        lawShort: 'พ.ร.บ.ทนายความฯ',
        section: 'มาตรา 27',
        topic: 'อำนาจหน้าที่คณะกรรมการสภาทนายความ',
        topicEn: 'Powers of the Lawyers Council board',
        summary:
          'ให้คณะกรรมการมีอำนาจบริหารกิจการของสภาทนายความ แต่งตั้งคณะอนุกรรมการ และออกข้อบังคับสภาทนายความในเรื่องต่าง ๆ รวมถึงข้อบังคับว่าด้วยมรรยาททนายความ การเรียกเก็บค่าบำรุงและค่าธรรมเนียม และการแจ้งย้ายสำนักงานของทนายความ',
        summaryEn:
          'The board administers the Lawyers Council of Thailand, appoints subcommittees, and issues council regulations on matters such as professional ethics, fees, and changes to a lawyer’s office.',
        url: `${DEKA_LAWYERS}/27`,
        coCited: [
          co('มาตรา 150', 'ป.พ.พ.', 'CCC', 5, `${DEKA_CCC}/150`),
          co('มาตรา 51', 'พ.ร.บ.ทนายความฯ', 'Lawyers Act', 5, `${DEKA_LAWYERS}/51`),
          co('มาตรา 52', 'พ.ร.บ.ทนายความฯ', 'Lawyers Act', 2, `${DEKA_LAWYERS}/52`),
        ],
        cases: [
          {
            caseNo: '8590/2568',
            note: 'ข้อตกลงกำหนดค่าจ้างว่าความเป็นจำนวนแน่นอนใหม่ ไม่ใช่ข้อตกลงแบ่งเอาส่วนจากทรัพย์สินที่จะได้รับเมื่อชนะคดี จึงไม่ขัดต่อ พ.ร.บ.ทนายความ พ.ศ. 2528 และข้อบังคับมรรยาททนายความ และไม่เป็นโมฆะตาม ป.พ.พ. มาตรา 150',
            noteEn:
              'A new agreement setting a fixed professional fee — rather than a share of the property recovered in the case — did not breach the Lawyers Act or the ethics regulations and was not void under CCC section 150.',
            url: `${DEKA_CASE}/2568-8590`,
          },
        ],
      },
      {
        id: 'lawyers-act-51',
        lawTitle: 'พ.ร.บ.ทนายความ พ.ศ. 2528',
        lawShort: 'พ.ร.บ.ทนายความฯ',
        section: 'มาตรา 51',
        topic: 'หน้าที่ประพฤติตามข้อบังคับมรรยาททนายความ',
        topicEn: 'Duty to comply with professional ethics regulations',
        summary:
          'ทนายความต้องประพฤติตนตามข้อบังคับว่าด้วยมรรยาททนายความที่สภาทนายความตราขึ้น การฝ่าฝืนหรือไม่ปฏิบัติตามถือว่าทนายความนั้นประพฤติผิดมรรยาททนายความ',
        summaryEn:
          'A lawyer must comply with the Lawyers Council’s professional ethics regulations. A breach is treated as a breach of professional ethics.',
        url: `${DEKA_LAWYERS}/51`,
        coCited: [
          co('มาตรา 150', 'ป.พ.พ.', 'CCC', 6, `${DEKA_CCC}/150`),
          co('มาตรา 27', 'พ.ร.บ.ทนายความฯ', 'Lawyers Act', 5, `${DEKA_LAWYERS}/27`),
          co('มาตรา 587', 'ป.พ.พ.', 'CCC', 2, `${DEKA_CCC}/587`),
        ],
      },
      {
        id: 'ccc-150',
        lawTitle: 'ประมวลกฎหมายแพ่งและพาณิชย์',
        lawShort: 'ป.พ.พ.',
        section: 'มาตรา 150',
        topic: 'นิติกรรมที่มีวัตถุประสงค์ต้องห้ามหรือขัดต่อความสงบเรียบร้อย',
        topicEn: 'Juristic acts that are void',
        summary:
          'การใดมีวัตถุประสงค์เป็นการต้องห้ามชัดแจ้งโดยกฎหมาย เป็นการพ้นวิสัย หรือเป็นการขัดต่อความสงบเรียบร้อยหรือศีลธรรมอันดีของประชาชน การนั้นเป็นโมฆะ',
        summaryEn:
          'A juristic act whose object is expressly prohibited by law, impossible, or contrary to public order or good morals is void.',
        url: `${DEKA_CCC}/150`,
        coCited: [
          co('มาตรา 142', 'ป.วิ.พ.', 'CPC', 37, `${DEKA_CPC}/142`),
          co('มาตรา 55', 'ป.วิ.พ.', 'CPC', 29, `${DEKA_CPC}/55`),
          co('มาตรา 224', 'ป.พ.พ.', 'CCC', 23, `${DEKA_CCC}/224`),
          co('มาตรา 149', 'ป.พ.พ.', 'CCC', 22, `${DEKA_CCC}/149`),
        ],
      },
      {
        id: 'ccc-587',
        lawTitle: 'ประมวลกฎหมายแพ่งและพาณิชย์',
        lawShort: 'ป.พ.พ.',
        section: 'มาตรา 587',
        topic: 'สัญญาจ้างทำของ',
        topicEn: 'Hire-of-work contract',
        summary:
          'สัญญาจ้างทำของคือสัญญาซึ่งผู้รับจ้างตกลงรับจะทำการงานสิ่งใดสิ่งหนึ่งจนสำเร็จให้แก่ผู้ว่าจ้าง และผู้ว่าจ้างตกลงจะให้สินจ้างเพื่อผลสำเร็จแห่งการงานนั้น',
        summaryEn:
          'A hire-of-work contract is one where the contractor agrees to complete a defined piece of work for the hirer, who agrees to pay a fee for the completed result.',
        url: `${DEKA_CCC}/587`,
        coCited: [
          co('มาตรา 368', 'ป.พ.พ.', 'CCC', 34, `${DEKA_CCC}/368`),
          co('มาตรา 391', 'ป.พ.พ.', 'CCC', 29, `${DEKA_CCC}/391`),
          co('มาตรา 575', 'ป.พ.พ.', 'CCC', 27, `${DEKA_CCC}/575`),
          co('มาตรา 142', 'ป.วิ.พ.', 'CPC', 25, `${DEKA_CPC}/142`),
        ],
      },
      {
        id: 'ccc-797',
        lawTitle: 'ประมวลกฎหมายแพ่งและพาณิชย์',
        lawShort: 'ป.พ.พ.',
        section: 'มาตรา 797',
        topic: 'สัญญาตัวแทน',
        topicEn: 'Agency contract',
        summary:
          'สัญญาตัวแทนคือสัญญาซึ่งให้บุคคลหนึ่งเรียกว่าตัวแทน มีอำนาจทำการแทนบุคคลอีกคนหนึ่งเรียกว่าตัวการ และตกลงจะทำการนั้น การเป็นตัวแทนอาจเป็นโดยแสดงออกชัดหรือโดยปริยายก็ได้',
        summaryEn:
          'An agency contract authorises one person (the agent) to act on behalf of another (the principal) and the agent agrees to do so. Authority may be conferred expressly or impliedly.',
        url: `${DEKA_CCC}/797`,
        coCited: [
          co('มาตรา 820', 'ป.พ.พ.', 'CCC', 61, `${DEKA_CCC}/820`),
          co('มาตรา 55', 'ป.วิ.พ.', 'CPC', 52, `${DEKA_CPC}/55`),
          co('มาตรา 420', 'ป.พ.พ.', 'CCC', 47, `${DEKA_CCC}/420`),
          co('มาตรา 798', 'ป.พ.พ.', 'CCC', 39, `${DEKA_CCC}/798`),
        ],
      },
      {
        id: 'cpc-60',
        lawTitle: 'ประมวลกฎหมายวิธีพิจารณาความแพ่ง',
        lawShort: 'ป.วิ.พ.',
        section: 'มาตรา 60',
        topic: 'การตั้งแต่งทนายความให้ว่าความแทนคู่ความ',
        topicEn: 'Appointment of a lawyer to conduct a case',
        summary:
          'คู่ความฝ่ายใดฝ่ายหนึ่งหรือผู้แทนอาจว่าความและดำเนินกระบวนพิจารณาด้วยตนเอง หรือตั้งแต่งทนายความคนเดียวหรือหลายคนให้ว่าความและดำเนินกระบวนพิจารณาแทนตนก็ได้',
        summaryEn:
          'A party or their representative may conduct the case in person, or may appoint one or more lawyers to conduct the proceedings on their behalf.',
        url: `${DEKA_CPC}/60`,
        coCited: [
          co('มาตรา 55', 'ป.วิ.พ.', 'CPC', 39, `${DEKA_CPC}/55`),
          co('มาตรา 1', 'ป.วิ.พ.', 'CPC', 25, `${DEKA_CPC}/1`),
          co('มาตรา 61', 'ป.วิ.พ.', 'CPC', 25, `${DEKA_CPC}/61`),
          co('มาตรา 797', 'ป.พ.พ.', 'CCC', 25, `${DEKA_CCC}/797`),
        ],
      },
    ],
    relatedServices: [
      {
        href: '/services/civil',
        labelTh: 'คดีแพ่ง',
        labelEn: 'Civil Cases',
        descriptionTh: 'ให้คำปรึกษาเรื่องสัญญา หนี้สิน ละเมิด และการเรียกร้องค่าเสียหาย',
        descriptionEn: 'Advice and representation on contracts, debts, tort claims, and damages.',
      },
      {
        href: '/services/criminal',
        labelTh: 'คดีอาญา',
        labelEn: 'Criminal Cases',
        descriptionTh: 'ให้คำปรึกษาแก่ผู้เสียหาย ผู้ต้องหา และจำเลยในทุกขั้นตอนสำคัญ',
        descriptionEn: 'Advice for victims, suspects, and defendants at every key stage.',
      },
      {
        href: '/services/family',
        labelTh: 'คดีครอบครัว',
        labelEn: 'Family Cases',
        descriptionTh: 'ดูแลเรื่องการหย่า สินสมรส บุตร ค่าอุปการะ และข้อพิพาทในครอบครัว',
        descriptionEn: 'Divorce, marital property, children, maintenance, and family disputes.',
      },
      {
        href: '/process',
        labelTh: 'ขั้นตอนการใช้บริการ',
        labelEn: 'Service Process',
        descriptionTh: 'ดูลำดับขั้นตอนการปรึกษาและขอบเขตการทำงานของสำนักงาน',
        descriptionEn: 'See how consultations and case work proceed at our office.',
      },
    ],
  },
  {
    slug: 'contracts',
    articleCategoryKey: 'contracts',
    updated: '2026-12-19',
    content: {
      th: {
        title: 'สัญญาและธุรกิจ',
        metaTitle: 'คู่มือสัญญาและธุรกิจ ตรวจสัญญาก่อนลงนาม เงื่อนไขสำคัญ และข้อพิพาททางธุรกิจ',
        metaDescription:
          'คู่มือการทำและตรวจสัญญาทางธุรกิจ: สาระสำคัญของสัญญาซื้อขาย เช่า จ้างทำของ ค้ำประกัน ข้อสัญญาที่ไม่เป็นธรรม การเตรียมเอกสาร และขั้นตอนเมื่อคู่สัญญาผิดสัญญา อ้างอิงมาตราจาก ThaiDeka โทร 082-377-2404',
        keywords: [
          'ตรวจสัญญา',
          'ร่างสัญญา',
          'สัญญาซื้อขาย',
          'สัญญาเช่า',
          'สัญญาจ้างทำของ',
          'สัญญาค้ำประกัน',
          'ข้อสัญญาที่ไม่เป็นธรรม',
          'ผิดสัญญา',
        ],
        description:
          'หลักการทำและตรวจสัญญาทางธุรกิจ ตั้งแต่การกำหนดขอบเขตงาน เงื่อนไขชำระเงิน ความรับผิด ไปจนถึงแนวทางเมื่อคู่สัญญาไม่ปฏิบัติตามข้อตกลง',
        readTime: 'อ่าน 8 นาที',
        quickAnswer:
          'ก่อนลงนามในสัญญา ควรตรวจว่าคู่สัญญาเป็นใคร มีอำนาจลงนามหรือไม่ และขอบเขตงาน สิ่งที่ต้องส่งมอบ ราคาและกำหนดชำระ เงื่อนไขการรับประกัน ความรับผิด การเลิกสัญญา และวิธีระงับข้อพิพาทถูกระบุชัดเจนหรือไม่ ถ้อยคำในสัญญาควรวัดผลได้และสอดคล้องกับการทำงานจริง เพราะข้อตกลงที่ไม่ชัดเป็นสาเหตุหลักของข้อพิพาททางธุรกิจ',
        steps: [
          {
            title: 'ระบุคู่สัญญาและอำนาจลงนาม',
            description:
              'ตรวจชื่อนิติบุคคลหรือบุคคลธรรมดา หนังสือรับรอง วัตถุประสงค์ และผู้มีอำนาจลงนามหรือผู้รับมอบอำนาจ พร้อมแนบเอกสารประกอบให้ครบถ้วน',
          },
          {
            title: 'กำหนดขอบเขตงานและสิ่งที่ต้องส่งมอบ',
            description:
              'เขียนสิ่งที่คู่สัญญาต้องทำ จำนวน คุณภาพ กำหนดเวลา และเกณฑ์การตรวจรับให้ชัดเจนและวัดผลได้',
          },
          {
            title: 'ตกลงราคา งวดชำระ และภาษี',
            description:
              'ระบุราคารวมหรือแยกภาษี เงื่อนไขการชำระแต่ละงวด เอกสารที่ต้องออก เช่น ใบแจ้งหนี้หรือใบกำกับภาษี และผลของการชำระล่าช้า',
          },
          {
            title: 'ตรวจเงื่อนไขความรับผิดและการเลิกสัญญา',
            description:
              'กำหนดความรับผิดเมื่อส่งมอบล่าช้าหรือไม่เป็นไปตามข้อตกลง เหตุบอกเลิกสัญญา วิธีแจ้ง และผลหลังการเลิกสัญญา',
          },
          {
            title: 'กำหนดวิธีระงับข้อพิพาทและกฎหมายที่ใช้บังคับ',
            description:
              'เลือกศาลหรืออนุญาโตตุลาการ ระบุภาษาที่ใช้ และข้อตกลงการรักษาความลับหรือข้อมูลส่วนบุคคลหากเกี่ยวข้อง',
          },
          {
            title: 'ลงนามและเก็บสำเนาให้ครบถ้วน',
            description:
              'ตรวจเอกสารแนบท้ายและภาคผนวกให้ตรงกับร่างสุดท้าย ลงนามทุกหน้า และเก็บสำเนาที่ลงนามแล้วไว้ทุกฝ่าย',
          },
        ],
        documentGroups: [
          {
            title: 'ข้อมูลคู่สัญญา',
            items: [
              'ชื่อและเลขทะเบียนนิติบุคคลหรือเลขบัตรประชาชน',
              'หนังสือรับรองบริษัทหรือเอกสารแสดงอำนาจลงนาม',
              'ที่อยู่และช่องทางติดต่อตามสัญญา',
            ],
          },
          {
            title: 'ข้อมูลธุรกรรม',
            items: [
              'ร่างสัญญาหรือข้อตกลงฉบับปัจจุบัน',
              'ใบเสนอราคา ขอบเขตงาน (Scope of Work) และกำหนดส่งมอบ',
              'รายละเอียดราคา เงื่อนไขการชำระ และภาษี',
            ],
          },
          {
            title: 'เอกสารประกอบ',
            items: [
              'หลักฐานการเจรจา อีเมล หรือข้อความตกลงก่อนหน้า',
              'เอกสารทรัพย์สินหรือหลักประกัน (ถ้ามี)',
              'หนังสือมอบอำนาจหากผู้ลงนามไม่ใช่กรรมการผู้มีอำนาจโดยตรง',
            ],
          },
          {
            title: 'เอกสารเมื่อเกิดข้อพิพาท',
            items: [
              'หลักฐานการผิดนัดหรือการส่งมอบที่ไม่เป็นไปตามข้อตกลง',
              'หนังสือทวงถามหรือหนังสือบอกกล่าว',
              'หลักฐานความเสียหายและค่าใช้จ่ายที่เกิดขึ้น',
            ],
          },
        ],
        sections: [
          {
            heading: 'สาระสำคัญที่สัญญาทางธุรกิจควรมี',
            paragraphs: [
              'สัญญาที่ดีควรตอบได้ว่าใครทำอะไร เมื่อใด คุณภาพเพียงใด ชำระเงินอย่างไร และหากทำไม่ได้จะมีผลอย่างไร ถ้อยคำที่กว้างเกินไป เช่น “ตามความเหมาะสม” หรือ “โดยเร็ว” มักทำให้แต่ละฝ่ายตีความต่างกัน',
              'ควรตรวจเอกสารแนบท้ายให้สอดคล้องกับตัวสัญญา และระบุลำดับความสำคัญของเอกสารหากมีข้อความขัดกัน',
            ],
            bullets: [
              'คู่สัญญาและผู้มีอำนาจลงนาม',
              'ขอบเขตงาน กำหนดส่งมอบ และการตรวจรับ',
              'ราคา ภาษี งวดชำระ และดอกเบี้ยผิดนัด',
              'การรับประกัน ความรับผิด และข้อยกเว้นความรับผิด',
              'เหตุเลิกสัญญา การบอกกล่าว และผลหลังเลิกสัญญา',
              'การรักษาความลับ ข้อมูลส่วนบุคคล และวิธีระงับข้อพิพาท',
            ],
          },
          {
            heading: 'ข้อสัญญาที่ไม่เป็นธรรมและข้อควรระวัง',
            paragraphs: [
              'สัญญาสำเร็จรูปหรือข้อตกลงที่ผู้ประกอบธุรกิจกำหนดไว้ฝ่ายเดียวอาจมีข้อสัญญาที่ทำให้อีกฝ่ายได้เปรียบเกินสมควรได้ ตาม พ.ร.บ.ว่าด้วยข้อสัญญาที่ไม่เป็นธรรม พ.ศ. 2540 ข้อตกลงเช่นนั้นมีผลบังคับได้เพียงเท่าที่เป็นธรรมและพอสมควรแก่กรณี',
              'ก่อนลงนามควรตรวจข้อจำกัดความรับผิด การตัดสิทธิเรียกร้อง หรือเงื่อนไขการต่ออายุอัตโนมัติ และเก็บหลักฐานการเจรจาไว้',
            ],
          },
          {
            heading: 'เมื่อคู่สัญญาไม่ปฏิบัติตามข้อตกลง',
            paragraphs: [
              'เริ่มจากการตรวจว่าหน้าที่ใดยังไม่ครบถ้วนและมีหลักฐานใดยืนยัน จากนั้นจึงส่งหนังสือบอกกล่าวหรือหนังสือทวงถามเพื่อให้โอกาสแก้ไขตามสมควรและเพื่อให้มีหลักฐานเรื่องวันเวลาที่ชัดเจน',
              'หากยังไม่มีการชำระหรือแก้ไข อาจพิจารณาเจรจา ไกล่เกลี่ย หรือดำเนินคดีตามข้อตกลง โดยต้องคำนึงถึงอายุความและค่าใช้จ่ายในการดำเนินการ',
            ],
          },
          {
            heading: 'การเก็บเอกสารและการลงลายมือชื่ออิเล็กทรอนิกส์',
            paragraphs: [
              'การทำธุรกรรมทางอิเล็กทรอนิกส์มีกฎหมายรองรับ แต่ควรเก็บสำเนาสัญญา หลักฐานการยืนยันตัวตน และบันทึกการส่งเอกสารให้ครบถ้วน เพื่อให้ตรวจสอบได้หากเกิดข้อโต้แย้งภายหลัง',
            ],
          },
        ],
        faqs: [
          {
            q: 'สัญญาปากเปล่ามีผลบังคับใช้หรือไม่?',
            a: 'โดยหลักสัญญาบางประเภทสามารถเกิดขึ้นด้วยวาจาได้ แต่การพิสูจน์ข้อตกลงจะยากกว่า และกฎหมายกำหนดให้สัญญาบางประเภทต้องมีหลักฐานเป็นหนังสือ เช่น สัญญาค้ำประกันหรือสัญญากู้ยืมเกินกว่าที่กฎหมายกำหนด จึงควรทำเป็นหนังสือเสมอ',
          },
          {
            q: 'ตรวจสัญญาก่อนลงนามควรเริ่มจากอะไร?',
            a: 'เริ่มจากคู่สัญญาและอำนาจลงนาม ขอบเขตงาน ราคาและเงื่อนไขชำระ ตามด้วยความรับผิด การเลิกสัญญา และวิธีระงับข้อพิพาท',
          },
          {
            q: 'คู่สัญญาผิดสัญญา แจ้งความฉ้อโกงได้หรือไม่?',
            a: 'โดยทั่วไปการผิดสัญญาเป็นข้อพิพาททางแพ่ง การแจ้งความในข้อหาฉ้อโกงต้องพิจารณาว่ามีเจตนาทุจริตหรือหลอกลวงมาตั้งแต่แรกหรือไม่ ควรปรึกษาทนายก่อนดำเนินการ',
          },
          {
            q: 'ควรใส่ข้อตกลงอนุญาโตตุลาการหรือไม่?',
            a: 'ขึ้นอยู่กับลักษณะธุรกิจและคู่สัญญา อนุญาโตตุลาการอาจรวดเร็วและเป็นความลับกว่า แต่มีค่าใช้จ่ายและขั้นตอนเฉพาะ ควรตกลงให้ชัดเรื่องสถานที่และภาษา',
          },
          {
            q: 'สัญญาที่ลงนามแล้วแก้ไขได้หรือไม่?',
            a: 'ทำได้หากคู่สัญญาทั้งสองฝ่ายตกลงกันเป็นหนังสือ โดยระบุข้อความที่แก้ไขให้ชัดเจนและลงนามรับรองทั้งสองฝ่าย',
          },
        ],
        ctaTitle: 'ต้องการให้ทนายตรวจหรือร่างสัญญาก่อนลงนาม?',
        ctaDescription:
          'ส่งร่างสัญญาและรายละเอียดธุรกรรมเบื้องต้น ทีมทนายของสำนักงานจะช่วยตรวจเงื่อนไขสำคัญและข้อควรระวังก่อนตัดสินใจ',
      },
      en: {
        title: 'Contracts and Business',
        metaTitle: 'Contracts and Business Guide: Reviewing Contracts Before You Sign',
        metaDescription:
          'A practical guide to business contracts in Thailand: key terms in sale, lease, hire-of-work, and suretyship contracts, unfair contract terms, documents to prepare, and what to do when the other party breaches.',
        keywords: [
          'contract review Thailand',
          'business contract Thailand',
          'sale contract',
          'lease agreement',
          'hire of work',
          'surety contract',
          'unfair contract terms',
          'breach of contract',
        ],
        description:
          'How to prepare and review business contracts — scope of work, payment terms, liability, and what to do when the other party does not perform.',
        readTime: '8 min read',
        quickAnswer:
          'Before signing, check who the parties are and whether the signatory has authority, and make sure the scope of work, deliverables, price and payment dates, warranties, liability, termination, and dispute resolution are clearly set out. Terms should be measurable and match how the business actually operates, because unclear agreements are a leading cause of commercial disputes.',
        steps: [
          {
            title: 'Identify the parties and signing authority',
            description:
              'Check the company name or individual, company certificate, objectives, and authorised signatories or attorneys, and attach the supporting documents.',
          },
          {
            title: 'Define the scope and deliverables',
            description:
              'State what each party must do, the quantity, quality standard, deadlines, and acceptance criteria in clear and measurable terms.',
          },
          {
            title: 'Agree price, payment stages, and tax',
            description:
              'Specify whether prices include tax, the payment schedule, required invoices or tax documents, and the consequences of late payment.',
          },
          {
            title: 'Review liability and termination',
            description:
              'Agree liability for late or defective delivery, termination events, notice requirements, and the consequences of ending the contract.',
          },
          {
            title: 'Choose dispute resolution and governing law',
            description:
              'Choose court or arbitration, specify the language, and include confidentiality or data protection terms where relevant.',
          },
          {
            title: 'Sign and keep complete copies',
            description:
              'Check schedules and annexes against the final draft, sign each page, and keep a signed copy for every party.',
          },
        ],
        documentGroups: [
          {
            title: 'Party information',
            items: [
              'Legal name and company registration number or ID number',
              'Company certificate or evidence of signing authority',
              'Addresses and notice contacts stated in the contract',
            ],
          },
          {
            title: 'Transaction details',
            items: [
              'The current draft contract or agreement',
              'Quotation, scope of work, and delivery schedule',
              'Pricing, payment terms, and tax details',
            ],
          },
          {
            title: 'Supporting documents',
            items: [
              'Negotiation records, emails, or earlier written terms',
              'Documents about collateral or security (if any)',
              'A power of attorney if the signatory is not a director with direct authority',
            ],
          },
          {
            title: 'Documents if a dispute arises',
            items: [
              'Evidence of default or non-conforming delivery',
              'Demand letter or notice',
              'Evidence of the loss and costs incurred',
            ],
          },
        ],
        sections: [
          {
            heading: 'Essential terms of a business contract',
            paragraphs: [
              'A good contract answers who does what, when, to what standard, how payment is made, and what happens if something goes wrong. Vague wording such as “as appropriate” or “promptly” often leads to different interpretations.',
              'Check that schedules match the main contract and state which document prevails if there is a conflict.',
            ],
            bullets: [
              'The parties and authorised signatories',
              'Scope of work, delivery deadlines, and acceptance',
              'Price, tax, payment stages, and default interest',
              'Warranties, liability, and exclusions',
              'Termination events, notice, and consequences',
              'Confidentiality, personal data, and dispute resolution',
            ],
          },
          {
            heading: 'Unfair contract terms and practical cautions',
            paragraphs: [
              'Standard-form contracts or terms set by one side may give that party an unfair advantage. Under the Unfair Contract Terms Act B.E. 2540 (1997), such terms are enforceable only to the extent that they are fair and reasonable.',
              'Before signing, review liability caps, waivers of claims, and automatic renewal clauses, and keep a record of the negotiations.',
            ],
          },
          {
            heading: 'When the other party does not perform',
            paragraphs: [
              'Start by checking which obligations remain unperformed and what evidence you hold. Then send a notice or demand letter giving a reasonable opportunity to remedy the breach and creating a clear record of dates.',
              'If payment or performance is still not made, consider negotiation, mediation, or court proceedings under the contract, while keeping limitation periods and costs in mind.',
            ],
          },
          {
            heading: 'Record keeping and electronic signatures',
            paragraphs: [
              'Electronic transactions are recognised by Thai law, but keep copies of the contract, identity verification records, and delivery logs so that they can be verified if a dispute arises later.',
            ],
          },
        ],
        faqs: [
          {
            q: 'Is an oral contract enforceable?',
            a: 'Some contracts can be made orally, but proving the terms is harder, and certain contracts — such as suretyship or loans above the statutory threshold — require written evidence. Always put important agreements in writing.',
          },
          {
            q: 'Where should a contract review start?',
            a: 'Start with the parties and signing authority, scope of work, price and payment terms, then move to liability, termination, and dispute resolution.',
          },
          {
            q: 'Can a breach of contract be reported as fraud?',
            a: 'A breach of contract is generally a civil dispute. A fraud complaint requires dishonest intent or deception from the outset. Consult a lawyer before filing any criminal complaint.',
          },
          {
            q: 'Should the contract include an arbitration clause?',
            a: 'It depends on the business and the counterparty. Arbitration can be faster and more confidential, but has its own costs and procedure. Agree the seat and language clearly.',
          },
          {
            q: 'Can a signed contract be amended?',
            a: 'Yes, if both parties agree in writing. State the amended clauses clearly and have both parties sign the amendment.',
          },
        ],
        ctaTitle: 'Need a contract reviewed or drafted before you sign?',
        ctaDescription:
          'Send us the draft contract and the key transaction details. Our legal team will review the important terms and risks before you decide.',
      },
    },
    statutes: [
      {
        id: 'ccc-453',
        lawTitle: 'ประมวลกฎหมายแพ่งและพาณิชย์',
        lawShort: 'ป.พ.พ.',
        section: 'มาตรา 453',
        topic: 'สัญญาซื้อขาย',
        topicEn: 'Sale contract',
        summary:
          'สัญญาซื้อขายคือสัญญาซึ่งผู้ขายโอนกรรมสิทธิ์แห่งทรัพย์สินให้แก่ผู้ซื้อ และผู้ซื้อตกลงจะใช้ราคาทรัพย์สินนั้นให้แก่ผู้ขาย',
        summaryEn:
          'A sale contract is one where the seller transfers ownership of property to the buyer, and the buyer agrees to pay the price for it.',
        url: `${DEKA_CCC}/453`,
        coCited: [
          co('มาตรา 456', 'ป.พ.พ.', 'CCC', 52, `${DEKA_CCC}/456`),
          co('มาตรา 55', 'ป.วิ.พ.', 'CPC', 32, `${DEKA_CPC}/55`),
          co('มาตรา 172', 'ป.วิ.พ.', 'CPC', 31, `${DEKA_CPC}/172`),
          co('มาตรา 142', 'ป.วิ.พ.', 'CPC', 28, `${DEKA_CPC}/142`),
        ],
      },
      {
        id: 'ccc-537',
        lawTitle: 'ประมวลกฎหมายแพ่งและพาณิชย์',
        lawShort: 'ป.พ.พ.',
        section: 'มาตรา 537',
        topic: 'สัญญาเช่าทรัพย์สิน',
        topicEn: 'Lease of property',
        summary:
          'สัญญาเช่าทรัพย์สินคือสัญญาซึ่งผู้ให้เช่าตกลงให้ผู้เช่าได้ใช้หรือได้รับประโยชน์ในทรัพย์สินชั่วระยะเวลาอันมีจำกัด และผู้เช่าตกลงจะให้ค่าเช่าเพื่อการนั้น',
        summaryEn:
          'A lease is a contract where the lessor lets the lessee use or enjoy property for a limited period in exchange for rent.',
        url: `${DEKA_CCC}/537`,
        coCited: [
          co('มาตรา 55', 'ป.วิ.พ.', 'CPC', 149, `${DEKA_CPC}/55`),
          co('มาตรา 538', 'ป.พ.พ.', 'CCC', 88, `${DEKA_CCC}/538`),
          co('มาตรา 420', 'ป.พ.พ.', 'CCC', 66, `${DEKA_CCC}/420`),
          co('มาตรา 142', 'ป.วิ.พ.', 'CPC', 57, `${DEKA_CPC}/142`),
        ],
      },
      {
        id: 'ccc-587',
        lawTitle: 'ประมวลกฎหมายแพ่งและพาณิชย์',
        lawShort: 'ป.พ.พ.',
        section: 'มาตรา 587',
        topic: 'สัญญาจ้างทำของ',
        topicEn: 'Hire-of-work contract',
        summary:
          'สัญญาจ้างทำของคือสัญญาซึ่งผู้รับจ้างตกลงรับจะทำการงานสิ่งใดสิ่งหนึ่งจนสำเร็จให้แก่ผู้ว่าจ้าง และผู้ว่าจ้างตกลงจะให้สินจ้างเพื่อผลสำเร็จแห่งการงานนั้น',
        summaryEn:
          'A hire-of-work contract is one where the contractor agrees to complete a defined piece of work for the hirer, who agrees to pay a fee for the completed result.',
        url: `${DEKA_CCC}/587`,
        coCited: [
          co('มาตรา 368', 'ป.พ.พ.', 'CCC', 34, `${DEKA_CCC}/368`),
          co('มาตรา 391', 'ป.พ.พ.', 'CCC', 29, `${DEKA_CCC}/391`),
          co('มาตรา 575', 'ป.พ.พ.', 'CCC', 27, `${DEKA_CCC}/575`),
          co('มาตรา 142', 'ป.วิ.พ.', 'CPC', 25, `${DEKA_CPC}/142`),
        ],
      },
      {
        id: 'ccc-680',
        lawTitle: 'ประมวลกฎหมายแพ่งและพาณิชย์',
        lawShort: 'ป.พ.พ.',
        section: 'มาตรา 680',
        topic: 'สัญญาค้ำประกัน',
        topicEn: 'Suretyship',
        summary:
          'สัญญาค้ำประกันคือสัญญาซึ่งผู้ค้ำประกันผูกพันตนต่อเจ้าหนี้เพื่อชำระหนี้ในเมื่อลูกหนี้ไม่ชำระหนี้ และถ้าไม่มีหลักฐานเป็นหนังสือลงลายมือชื่อผู้ค้ำประกันเป็นสำคัญ จะฟ้องร้องบังคับคดีไม่ได้',
        summaryEn:
          'Under a suretyship, the guarantor undertakes to the creditor to pay the debt if the debtor does not. Without written evidence signed by the guarantor, the guarantee cannot be enforced through the courts.',
        url: `${DEKA_CCC}/680`,
        coCited: [
          co('มาตรา 653', 'ป.พ.พ.', 'CCC', 43, `${DEKA_CCC}/653`),
          co('มาตรา 368', 'ป.พ.พ.', 'CCC', 37, `${DEKA_CCC}/368`),
          co('มาตรา 172', 'ป.วิ.พ.', 'CPC', 32, `${DEKA_CPC}/172`),
        ],
      },
      {
        id: 'unfair-terms-4',
        lawTitle: 'พ.ร.บ.ว่าด้วยข้อสัญญาที่ไม่เป็นธรรม พ.ศ. 2540',
        lawShort: 'พ.ร.บ.ข้อสัญญาฯ',
        section: 'มาตรา 4',
        topic: 'ข้อสัญญาที่ไม่เป็นธรรม',
        topicEn: 'Unfair contract terms',
        summary:
          'ข้อตกลงในสัญญาระหว่างผู้บริโภคกับผู้ประกอบธุรกิจ หรือในสัญญาสำเร็จรูป ที่ทำให้ผู้ประกอบธุรกิจหรือผู้กำหนดสัญญาสำเร็จรูปได้เปรียบคู่สัญญาอีกฝ่ายหนึ่งเกินสมควร เป็นข้อสัญญาที่ไม่เป็นธรรม และมีผลบังคับได้เพียงเท่าที่เป็นธรรมและพอสมควรแก่กรณี',
        summaryEn:
          'A term in a consumer contract, standard-form contract, or conditional sale that gives the business or drafter an unfair advantage is an unfair contract term and is enforceable only to the extent that is fair and reasonable.',
        url: `${DEKA_UNFAIR_TERMS}/4`,
        coCited: [
          co('มาตรา 3', 'พ.ร.บ.ข้อสัญญาฯ', 'Unfair Terms Act', 9, `${DEKA_UNFAIR_TERMS}/3`),
          co('มาตรา 249', 'ป.วิ.พ.', 'CPC', 4, `${DEKA_CPC}/249`),
          co('มาตรา 383', 'ป.พ.พ.', 'CCC', 4, `${DEKA_CCC}/383`),
        ],
      },
    ],
    relatedServices: [
      {
        href: '/services/contracts',
        labelTh: 'ร่างและตรวจสัญญา',
        labelEn: 'Contract Drafting & Review',
        descriptionTh: 'ร่างหรือตรวจสัญญาซื้อขาย เช่า จ้างทำของ ค้ำประกัน และเอกสารนิติกรรม',
        descriptionEn: 'Drafting and reviewing sale, lease, hire-of-work, suretyship, and other legal documents.',
      },
      {
        href: '/services/business',
        labelTh: 'ธุรกิจและสัญญา',
        labelEn: 'Business & Contracts',
        descriptionTh: 'ที่ปรึกษาและร่างสัญญาเพื่อลดความเสี่ยงทางธุรกิจและจัดการเมื่อเกิดข้อพิพาท',
        descriptionEn: 'Business legal advice, contract drafting, and dispute management.',
      },
      {
        href: '/services/business-registration',
        labelTh: 'จดทะเบียนบริษัทและทะเบียนพาณิชย์',
        labelEn: 'Business Registration',
        descriptionTh: 'จดทะเบียนจัดตั้ง แก้ไข และเลิกบริษัทหรือห้างหุ้นส่วน',
        descriptionEn: 'Company and partnership incorporation, amendments, and dissolution.',
      },
    ],
  },
  {
    slug: 'cheque',
    articleCategoryKey: 'cheque',
    updated: '2026-12-19',
    content: {
      th: {
        title: 'กฎหมายเช็ค',
        metaTitle: 'กฎหมายเช็ค เช็คเด้ง หนังสือบอกกล่าว มาตรา 4 และการฟ้องเรียกเงิน',
        metaDescription:
          'คู่มือกฎหมายเช็คและเช็คเด้ง: เก็บหลักฐานอะไร หนังสือบอกกล่าวและโอกาสชำระเงินตามมาตรา 7 องค์ประกอบความผิดมาตรา 4 การฟ้องคดีแพ่งและคดีอาญา พร้อมมาตราที่ศาลอ้างคู่กันจาก ThaiDeka โทร 082-377-2404',
        keywords: [
          'กฎหมายเช็ค',
          'เช็คเด้ง',
          'เช็คขึ้นเงินไม่ได้',
          'พ.ร.บ.เช็ค',
          'มาตรา 4',
          'ฟ้องเช็ค',
          'หนังสือบอกกล่าวเช็ค',
        ],
        description:
          'ทำความเข้าใจขั้นตอนเมื่อเช็คถูกปฏิเสธการจ่ายเงิน ตั้งแต่การเก็บหลักฐาน หนังสือบอกกล่าว ไปจนถึงการเลือกแนวทางแพ่งหรืออาญา',
        readTime: 'อ่าน 7 นาที',
        quickAnswer:
          'เมื่อเช็คถูกปฏิเสธการจ่ายเงิน ควรเก็บเช็คฉบับจริงและใบคืนเช็คหรือเอกสารแจ้งเหตุจากธนาคารไว้ทันที ตรวจสอบวันที่ออกเช็ค วันที่นำฝาก และเหตุผลที่ธนาคารปฏิเสธ จากนั้นส่งหนังสือบอกกล่าวให้ผู้ออกเช็คทราบและนำเอกสารทั้งหมดมาปรึกษาทนายความโดยเร็ว เพราะการเรียกหนี้ทางแพ่งกับความผิดตาม พ.ร.บ.ว่าด้วยความผิดอันเกิดจากการใช้เช็คมีองค์ประกอบและเงื่อนไขเวลาแตกต่างกัน',
        steps: [
          {
            title: 'เก็บหลักฐานจากธนาคาร',
            description:
              'เก็บเช็คฉบับจริง ใบคืนเช็คหรือสลิปแจ้งเหตุปฏิเสธการจ่ายเงิน พร้อมจดวันที่นำเช็คเข้าบัญชีและวันที่ธนาคารปฏิเสธ อย่าขีดฆ่าหรือแก้ไขเช็ค',
          },
          {
            title: 'ตรวจสอบมูลหนี้และเอกสารประกอบ',
            description:
              'รวบรวมสัญญา ข้อตกลง ใบแจ้งหนี้ หลักฐานการส่งมอบสินค้าหรือให้บริการ และหลักฐานการชำระหนี้เดิม เพื่อแสดงว่าเช็คนั้นออกเพื่อชำระหนี้ที่มีอยู่จริง',
          },
          {
            title: 'ส่งหนังสือบอกกล่าวอย่างเป็นทางการ',
            description:
              'หนังสือบอกกล่าวช่วยยืนยันว่าผู้ออกเช็คได้รับทราบเหตุปฏิเสธการจ่ายเงินและเป็นการเริ่มนับระยะเวลาตามมาตรา 7 ควรส่งโดยมีหลักฐานการรับหรือการส่งที่ตรวจสอบได้',
          },
          {
            title: 'ประเมินแนวทางแพ่งและอาญา',
            description:
              'ทางแพ่งเป็นการฟ้องเรียกเงินตามเช็คหรือตามมูลหนี้ ส่วนทางอาญาต้องพิจารณาว่าเข้าองค์ประกอบตาม พ.ร.บ.ว่าด้วยความผิดอันเกิดจากการใช้เช็คหรือความผิดฐานฉ้อโกงหรือไม่ ควรให้ทนายตรวจข้อเท็จจริงก่อนเลือกดำเนินการ',
          },
          {
            title: 'ยื่นฟ้องหรือร้องทุกข์และติดตามคดี',
            description:
              'เมื่อยื่นฟ้องหรือร้องทุกข์แล้ว ควรติดตามหมายนัดและกำหนดยื่นพยานหลักฐาน หากคู่ความไม่ชำระตามคำพิพากษาอาจต้องสืบทรัพย์และบังคับคดีต่อไป',
          },
        ],
        documentGroups: [
          {
            title: 'เอกสารเกี่ยวกับเช็ค',
            items: [
              'เช็คฉบับจริง (เก็บไว้ในที่ปลอดภัย)',
              'สำเนาเช็คทั้งสองด้าน',
              'ใบคืนเช็คหรือเอกสารแจ้งเหตุปฏิเสธจากธนาคาร',
              'หลักฐานการนำเช็คเข้าบัญชีหรือการเรียกเก็บ',
            ],
          },
          {
            title: 'เอกสารมูลหนี้',
            items: [
              'สัญญา ข้อตกลง หรือหนังสือรับรองหนี้',
              'ใบแจ้งหนี้ ใบส่งของ หรือใบเสร็จ',
              'หลักฐานการโอนเงินหรือการชำระหนี้บางส่วน',
              'หนังสือทวงถามและหลักฐานการส่ง',
            ],
          },
          {
            title: 'ข้อมูลผู้ออกเช็คและพยาน',
            items: [
              'ชื่อ-ที่อยู่ และเลขประจำตัวประชาชนหรือเลขทะเบียนนิติบุคคลของผู้ออกเช็ค',
              'ชื่อธนาคารและสาขาที่มีบัญชี',
              'รายชื่อพยานหรือผู้เกี่ยวข้อง (ถ้ามี) และข้อมูลติดต่อ',
            ],
          },
          {
            title: 'สรุปสำหรับการปรึกษา',
            items: [
              'ลำดับเหตุการณ์ตั้งแต่ออกเช็คจนถึงวันที่ธนาคารปฏิเสธ',
              'จำนวนเงินตามเช็คและยอดหนี้คงเหลือ',
              'คำถามและเป้าหมายที่ต้องการ เช่น เรียกเงินคืนหรือดำเนินคดีอาญา',
            ],
          },
        ],
        sections: [
          {
            heading: 'เช็คเด้งเป็นความผิดอาญาเมื่อใด',
            paragraphs: [
              'พ.ร.บ.ว่าด้วยความผิดอันเกิดจากการใช้เช็ค พ.ศ. 2534 มาตรา 4 กำหนดให้การออกเช็คเพื่อชำระหนี้ที่มีอยู่จริงและบังคับได้ตามกฎหมายเป็นความผิด เมื่อมีลักษณะอย่างใดอย่างหนึ่ง เช่น เจตนาที่จะไม่ให้มีการใช้เงินตามเช็คนั้น ในขณะที่ออกเช็คนั้นไม่มีเงินในบัญชี มีเงินไม่พอ หรือให้ใช้เงินสูงกว่ายอดในบัญชี ถอนเงินออกจนเหลือไม่พอ หรือห้ามธนาคารมิให้ใช้เงินโดยเจตนาทุจริต',
              'ดังนั้น เช็คเด้งทุกกรณีไม่ใช่ความผิดอาญาเสมอไป ต้องพิจารณาว่ามีมูลหนี้จริง องค์ประกอบตามกฎหมาย และเจตนาของผู้ออกเช็คหรือไม่',
              'อัตราโทษตามมาตรา 4 คือปรับไม่เกินหกหมื่นบาท หรือจำคุกไม่เกินหนึ่งปี หรือทั้งปรับทั้งจำ และตามมาตรา 5 ความผิดนี้เป็นความผิดอันยอมความได้',
            ],
          },
          {
            heading: 'หนังสือบอกกล่าวและโอกาสชำระเงินภายใน 30 วัน',
            paragraphs: [
              'มาตรา 7 กำหนดว่า หากผู้ออกเช็คได้ชำระเงินตามเช็คแก่ผู้ทรงเช็คหรือแก่ธนาคารภายในสามสิบวันนับแต่วันที่ผู้ออกเช็คได้รับหนังสือบอกกล่าวจากผู้ทรงเช็คว่าธนาคารไม่ใช้เงินตามเช็คนั้น หรือหนี้ที่ออกเช็คเพื่อใช้เงินนั้นได้สิ้นผลผูกพันไปก่อนศาลมีคำพิพากษาถึงที่สุด ให้ถือว่าคดีเลิกกันตามประมวลกฎหมายวิธีพิจารณาความอาญา',
              'ผู้ทรงเช็คจึงควรส่งหนังสือบอกกล่าวให้ชัดเจนและเก็บหลักฐานการส่งไว้ ส่วนผู้ออกเช็คที่ประสงค์จะชำระหนี้ควรชำระภายในระยะเวลาดังกล่าวและเก็บหลักฐานการชำระไว้',
            ],
          },
          {
            heading: 'การฟ้องเรียกเงินทางแพ่ง',
            paragraphs: [
              'การฟ้องคดีแพ่งเพื่อเรียกเงินตามเช็คหรือตามมูลหนี้เป็นการเยียวยาความเสียหายทางทรัพย์สิน โดยต้องมีหลักฐานแสดงมูลหนี้และการผิดนัด และต้องยื่นคำฟ้องต่อศาลภายในอายุความตามประเภทของสิทธิเรียกร้อง',
              'ก่อนฟ้องควรตรวจว่ามีการฟ้องหรือชำระหนี้ในมูลเดียวกันไปแล้วหรือไม่ และพิจารณาความสามารถในการชำระหนี้ของลูกหนี้รวมถึงแนวทางบังคับคดี',
            ],
          },
          {
            heading: 'ความผิดฐานฉ้อโกงเกี่ยวข้องอย่างไร',
            paragraphs: [
              'หากการออกเช็คเกิดจากเจตนาทุจริตหลอกลวงตั้งแต่แรกเพื่อให้ได้ทรัพย์สินไป อาจเข้าองค์ประกอบความผิดฐานฉ้อโกงตามประมวลกฎหมายอาญา มาตรา 341 ได้ นอกเหนือจากความผิดตามกฎหมายเช็ค',
              'การฟ้องหรือร้องทุกข์ในข้อหาที่ไม่มีมูลอาจเสี่ยงต่อการถูกฟ้องกลับได้ ควรให้ทนายตรวจข้อเท็จจริงและหลักฐานก่อนดำเนินการ',
            ],
          },
        ],
        faqs: [
          {
            q: 'เช็คเด้งต้องแจ้งความภายในกี่วัน?',
            a: 'ขึ้นอยู่กับข้อเท็จจริงและประเภทความผิดที่พิจารณา เช่น วันที่ออกเช็ค วันที่นำเช็คไปเรียกเก็บ วันที่ธนาคารปฏิเสธ และวันที่ผู้ออกเช็คได้รับหนังสือบอกกล่าว ควรนำเอกสารมาประเมินโดยเร็วเพื่อไม่ให้เสียกำหนดเวลา',
          },
          {
            q: 'ไม่มีสัญญาแต่มีเช็ค ฟ้องได้หรือไม่?',
            a: 'ต้องพิจารณาว่าเช็คนั้นออกเพื่อชำระหนี้อะไรและมีพยานหลักฐานอื่นประกอบหรือไม่ เช่น ข้อความสนทนา ใบแจ้งหนี้ หรือพยานบุคคล ควรให้ทนายตรวจเอกสารก่อนฟ้อง',
          },
          {
            q: 'เช็คค้ำประกันฟ้องได้ไหม?',
            a: 'ขึ้นอยู่กับว่าผู้ออกเช็คมีฐานะเป็นผู้ค้ำประกันหรือออกเช็คเพื่อชำระหนี้ของตนเอง และมีหลักฐานใดแสดงเจตนา ควรปรึกษาทนายเพื่อประเมินก่อนดำเนินคดี',
          },
          {
            q: 'ฟ้องแพ่งแล้วยังแจ้งความอาญาได้หรือไม่?',
            a: 'ดำเนินการได้ทั้งสองทาง แต่มีประเด็นเรื่องมูลหนี้ซ้ำและผลทางกฎหมายที่ต่างกัน ควรปรึกษาทนายก่อนดำเนินการทั้งสองทางพร้อมกัน',
          },
          {
            q: 'ต้องใช้ทนายความในการฟ้องเช็คหรือไม่?',
            a: 'กฎหมายไม่ได้บังคับให้ต้องมีทนายในทุกคดี แต่คดีที่มีประเด็นข้อกฎหมาย กำหนดเวลา และการรวบรวมพยานหลักฐาน การมีทนายความช่วยลดความเสี่ยงในการดำเนินการผิดขั้นตอนได้',
          },
        ],
        ctaTitle: 'มีเช็คที่ถูกปฏิเสธการจ่ายเงินและยังไม่แน่ใจว่าจะเริ่มอย่างไร?',
        ctaDescription:
          'ส่งรายละเอียดเช็ค ใบคืนเช็ค และเอกสารมูลหน้ามาให้ทีมงานตรวจสอบเบื้องต้น เพื่อวางแนวทางแพ่งหรืออาญาที่เหมาะสมกับกรณีของคุณ',
      },
      en: {
        title: 'Cheque Law',
        metaTitle: 'Cheque Law in Thailand: Dishonoured Cheques, Notice, and Civil Claims',
        metaDescription:
          'A practical guide to dishonoured cheques in Thailand: evidence to keep, the written notice and 30-day payment under section 7, the offence under section 4, and civil versus criminal action — with Supreme Court co-citation data from ThaiDeka.',
        keywords: [
          'cheque law Thailand',
          'dishonoured cheque Thailand',
          'bounced cheque',
          'cheque offences act',
          'section 4 cheque',
          'civil claim cheque',
        ],
        description:
          'What to do when a cheque is dishonoured — from preserving evidence and sending a written notice to choosing between civil and criminal action.',
        readTime: '7 min read',
        quickAnswer:
          'When a cheque is dishonoured, keep the original cheque and the bank’s return slip or refusal record immediately, and note the issue date, deposit date, and reason for refusal. Send a written notice to the drawer and consult a lawyer promptly: a civil claim for payment and an offence under the Cheque Offences Act have different elements and timing conditions.',
        steps: [
          {
            title: 'Preserve the bank evidence',
            description:
              'Keep the original cheque, the return slip or bank refusal record, and note the deposit date and refusal date. Do not alter or mark the cheque.',
          },
          {
            title: 'Review the underlying debt and documents',
            description:
              'Collect the contract, invoices, delivery or service records, and evidence of any earlier payments to show that the cheque was issued for an existing, enforceable debt.',
          },
          {
            title: 'Send a formal written notice',
            description:
              'A written notice confirms that the drawer knows the cheque was refused and starts the section 7 period. Send it by a method that gives you verifiable proof of delivery.',
          },
          {
            title: 'Assess civil and criminal options',
            description:
              'A civil claim seeks payment under the cheque or the underlying debt. Criminal action depends on whether the facts meet the Cheque Offences Act or fraud. Have a lawyer review the evidence before choosing a route.',
          },
          {
            title: 'File and follow up the case',
            description:
              'Once a claim or complaint is filed, track hearing dates and evidence deadlines. If the debtor does not pay under a judgment, asset investigation and enforcement may follow.',
          },
        ],
        documentGroups: [
          {
            title: 'Cheque documents',
            items: [
              'The original cheque (stored safely)',
              'Copies of both sides of the cheque',
              'The return slip or bank refusal record',
              'Proof of deposit or collection',
            ],
          },
          {
            title: 'Documents proving the debt',
            items: [
              'Contract, agreement, or acknowledgment of debt',
              'Invoices, delivery notes, or receipts',
              'Bank transfer records or evidence of partial payment',
              'Demand letters and proof of delivery',
            ],
          },
          {
            title: 'Drawer and witness details',
            items: [
              'Name, address, and ID or company registration number of the drawer',
              'Bank and branch holding the account',
              'Names and contact details of witnesses or others involved (if any)',
            ],
          },
          {
            title: 'A summary for the consultation',
            items: [
              'Chronology from the cheque date to the refusal date',
              'The cheque amount and the outstanding balance',
              'Your questions and goals, such as recovery of payment or criminal action',
            ],
          },
        ],
        sections: [
          {
            heading: 'When is a dishonoured cheque a criminal offence?',
            paragraphs: [
              'Section 4 of the Cheque Offences Act B.E. 2534 (1991) makes it an offence to issue a cheque for an existing and legally enforceable debt where one of the listed circumstances exists — for example, intending that the cheque not be paid; having insufficient funds when issuing it; drawing a cheque for more than the account balance; withdrawing funds so that the balance is insufficient; or dishonestly instructing the bank not to pay.',
              'Not every dishonoured cheque is a criminal offence. It is necessary to examine whether there was a real debt, whether the statutory elements are met, and what the drawer intended.',
              'The penalty under section 4 is a fine of up to 60,000 baht, imprisonment of up to one year, or both. Under section 5, the offence is compoundable.',
            ],
          },
          {
            heading: 'The written notice and the 30-day payment opportunity',
            paragraphs: [
              'Section 7 provides that if the drawer pays the cheque to the holder or to the bank within thirty days from the date the drawer receives the holder’s written notice that the bank did not pay, or if the debt for which the cheque was issued is extinguished before the final judgment, the case is deemed to be terminated under the Criminal Procedure Code.',
              'A holder should therefore send a clear written notice and keep proof of delivery. A drawer wishing to pay should do so within that period and retain proof of payment.',
            ],
          },
          {
            heading: 'Civil claims for payment',
            paragraphs: [
              'A civil claim to recover the cheque amount or the underlying debt compensates the loss. It requires evidence of the debt and default, and the claim must be filed within the limitation period for that type of claim.',
              'Before filing, check whether the same debt has already been sued on or paid, and consider the debtor’s ability to pay and the prospects of enforcement.',
            ],
          },
          {
            heading: 'How does fraud apply?',
            paragraphs: [
              'Where a cheque is issued with dishonest intent to deceive and obtain property from the outset, the facts may also amount to fraud under section 341 of the Criminal Code, in addition to the Cheque Offences Act.',
              'Filing a criminal complaint without a proper basis carries risk, including a possible counterclaim. Have a lawyer review the facts and evidence first.',
            ],
          },
        ],
        faqs: [
          {
            q: 'How quickly must I act on a dishonoured cheque?',
            a: 'It depends on the facts and the offence considered — including the issue date, the deposit date, the refusal date, and the date the drawer received the written notice. Bring the documents for assessment promptly so that no deadline is missed.',
          },
          {
            q: 'Can I sue on a cheque if there is no written contract?',
            a: 'You need to show what debt the cheque was issued to pay and what other evidence supports it, such as messages, invoices, or witnesses. Have a lawyer review the documents before filing.',
          },
          {
            q: 'Can a cheque given as security be enforced?',
            a: 'It depends on whether the drawer was acting as a guarantor or issuing the cheque for their own debt, and what evidence shows their intention. Consult a lawyer to assess the position before taking action.',
          },
          {
            q: 'Can I bring both a civil claim and a criminal complaint?',
            a: 'Both routes may be available, but issues of double recovery on the same debt and the different legal consequences must be considered. Speak to a lawyer before pursuing both at once.',
          },
          {
            q: 'Do I need a lawyer to sue on a cheque?',
            a: 'A lawyer is not mandatory in every case, but legal issues, deadlines, and evidence gathering make professional assistance valuable in reducing the risk of procedural mistakes.',
          },
        ],
        ctaTitle: 'Holding a dishonoured cheque and unsure how to begin?',
        ctaDescription:
          'Send us the cheque details, return slip, and documents proving the debt. Our team will assess the position and outline suitable civil or criminal options.',
      },
    },
    statutes: [
      {
        id: 'cheque-act-4',
        lawTitle: 'พ.ร.บ.ว่าด้วยความผิดอันเกิดจากการใช้เช็ค พ.ศ. 2534',
        lawShort: 'พ.ร.บ.เช็คฯ',
        section: 'มาตรา 4',
        topic: 'ความผิดฐานออกเช็คโดยมีลักษณะตามที่กฎหมายกำหนด',
        topicEn: 'Offence of issuing a cheque in the listed circumstances',
        summary:
          'ผู้ออกเช็คเพื่อชำระหนี้ที่มีอยู่จริงและบังคับได้ตามกฎหมาย เป็นความผิดหากมีลักษณะอย่างใดอย่างหนึ่ง เช่น เจตนาไม่ให้มีการใช้เงินตามเช็ค ในขณะออกเช็คไม่มีเงินในบัญชี ให้ใช้เงินสูงกว่ายอดในบัญชี ถอนเงินจนไม่พอ หรือห้ามธนาคารมิให้ใช้เงินโดยเจตนาทุจริต ต้องระวางโทษปรับไม่เกินหกหมื่นบาท หรือจำคุกไม่เกินหนึ่งปี หรือทั้งปรับทั้งจำ',
        summaryEn:
          'Issuing a cheque for an existing, enforceable debt is an offence where the drawer intends to stop payment, has insufficient funds when issuing it, draws it for more than the balance, withdraws funds leaving too little, or dishonestly orders the bank not to pay. The penalty is a fine of up to 60,000 baht, imprisonment of up to one year, or both.',
        url: `${DEKA_CHEQUE}/4`,
        coCited: [
          co('มาตรา 158', 'ป.วิ.อ.', 'CrPC', 41, `${DEKA_CPCRIM}/158`),
          co('มาตรา 39', 'ป.วิ.อ.', 'CrPC', 25, `${DEKA_CPCRIM}/39`),
          co('มาตรา 225', 'ป.วิ.อ.', 'CrPC', 22, `${DEKA_CPCRIM}/225`),
          co('มาตรา 195', 'ป.วิ.อ.', 'CrPC', 21, `${DEKA_CPCRIM}/195`),
        ],
      },
      {
        id: 'cheque-act-5',
        lawTitle: 'พ.ร.บ.ว่าด้วยความผิดอันเกิดจากการใช้เช็ค พ.ศ. 2534',
        lawShort: 'พ.ร.บ.เช็คฯ',
        section: 'มาตรา 5',
        topic: 'ความผิดอันยอมความได้',
        topicEn: 'Compoundable offence',
        summary: 'ความผิดตามมาตรา 4 เป็นความผิดอันยอมความได้',
        summaryEn: 'An offence under section 4 is a compoundable offence.',
        url: `${DEKA_CHEQUE}/5`,
      },
      {
        id: 'cheque-act-7',
        lawTitle: 'พ.ร.บ.ว่าด้วยความผิดอันเกิดจากการใช้เช็ค พ.ศ. 2534',
        lawShort: 'พ.ร.บ.เช็คฯ',
        section: 'มาตรา 7',
        topic: 'การชำระเงินภายใน 30 วันนับแต่ได้รับหนังสือบอกกล่าว',
        topicEn: 'Payment within 30 days of the written notice',
        summary:
          'ถ้าผู้กระทำความผิดตามมาตรา 4 ได้ใช้เงินตามเช็คแก่ผู้ทรงเช็คหรือแก่ธนาคารภายในสามสิบวันนับแต่วันที่ผู้ออกเช็คได้รับหนังสือบอกกล่าวจากผู้ทรงเช็คว่าธนาคารไม่ใช้เงินตามเช็คนั้น หรือหนี้ที่ออกเช็คเพื่อใช้เงินนั้นได้สิ้นผลผูกพันไปก่อนศาลมีคำพิพากษาถึงที่สุด ให้ถือว่าคดีเลิกกันตามประมวลกฎหมายวิธีพิจารณาความอาญา',
        summaryEn:
          'If the drawer pays the cheque to the holder or the bank within thirty days from receiving the holder’s written notice that the cheque was not paid, or the underlying debt is extinguished before the final judgment, the case is deemed to be terminated under the Criminal Procedure Code.',
        url: `${DEKA_CHEQUE}/7`,
        coCited: [
          co('มาตรา 39', 'ป.วิ.อ.', 'CrPC', 49, `${DEKA_CPCRIM}/39`),
          co('มาตรา 852', 'ป.พ.พ.', 'CCC', 15, `${DEKA_CCC}/852`),
          co('มาตรา 4', 'พ.ร.บ.เช็คฯ', 'Cheque Act', 14, `${DEKA_CHEQUE}/4`),
        ],
      },
      {
        id: 'pc-341',
        lawTitle: 'ประมวลกฎหมายอาญา',
        lawShort: 'ป.อาญา',
        section: 'มาตรา 341',
        topic: 'ความผิดฐานฉ้อโกง',
        topicEn: 'Fraud',
        summary:
          'ผู้ใดโดยทุจริต หลอกลวงผู้อื่นด้วยการแสดงข้อความอันเป็นเท็จ หรือปกปิดข้อความจริงซึ่งควรบอกให้แจ้ง และโดยการหลอกลวงดังว่านั้นได้ไปซึ่งทรัพย์สินจากผู้ถูกหลอกลวงหรือบุคคลที่สาม หรือทำให้ผู้ถูกหลอกลวงหรือบุคคลที่สามทำ ถอน หรือทำลายเอกสารสิทธิ ผู้นั้นกระทำความผิดฐานฉ้อโกง ต้องระวางโทษจำคุกไม่เกินสามปี หรือปรับไม่เกินหกหมื่นบาท หรือทั้งจำทั้งปรับ',
        summaryEn:
          'A person who, dishonestly and by deception through false statements or concealment of a fact that should be disclosed, obtains property from another or induces another to execute, withdraw, or destroy a document of title commits fraud, punishable by up to three years’ imprisonment, a fine of up to 60,000 baht, or both.',
        url: `${DEKA_PC}/341`,
        coCited: [
          co('มาตรา 91', 'ป.อาญา', 'Penal Code', 73, `${DEKA_PC}/91`),
          co('มาตรา 343', 'ป.อาญา', 'Penal Code', 72, `${DEKA_PC}/343`),
          co('มาตรา 158', 'ป.วิ.อ.', 'CrPC', 70, `${DEKA_CPCRIM}/158`),
          co('มาตรา 83', 'ป.อาญา', 'Penal Code', 62, `${DEKA_PC}/83`),
        ],
      },
      {
        id: 'cpc-172',
        lawTitle: 'ประมวลกฎหมายวิธีพิจารณาความแพ่ง',
        lawShort: 'ป.วิ.พ.',
        section: 'มาตรา 172',
        topic: 'การเสนอข้อหาด้วยคำฟ้อง',
        topicEn: 'Filing a claim by plaint',
        summary:
          'ภายใต้บังคับบทบัญญัติมาตรา 57 ให้โจทก์เสนอข้อหาของตนโดยทำคำฟ้องเป็นหนังสือยื่นต่อศาลชั้นต้น คำฟ้องต้องแสดงโดยแจ้งชัดซึ่งสภาพแห่งข้อหาของโจทก์และคำขอบังคับ ทั้งข้ออ้างที่อาศัยเป็นหลักแห่งข้อหาเช่นว่านั้น',
        summaryEn:
          'Subject to section 57, a plaintiff asserts a claim by filing a written plaint with the court of first instance. The plaint must clearly state the nature of the claim, the relief sought, and the facts on which the claim is based.',
        url: `${DEKA_CPC}/172`,
        coCited: [
          co('มาตรา 142', 'ป.วิ.พ.', 'CPC', 354, `${DEKA_CPC}/142`),
          co('มาตรา 55', 'ป.วิ.พ.', 'CPC', 300, `${DEKA_CPC}/55`),
          co('มาตรา 420', 'ป.พ.พ.', 'CCC', 254, `${DEKA_CCC}/420`),
          co('มาตรา 183', 'ป.วิ.พ.', 'CPC', 247, `${DEKA_CPC}/183`),
        ],
      },
    ],
    relatedServices: [
      {
        href: '/services/cheque',
        labelTh: 'คดีเช็ค',
        labelEn: 'Cheque Cases',
        descriptionTh: 'ตรวจเช็ค ใบคืนเช็ค และมูลหนี้ ประเมินแนวทางคดีแพ่งและอาญา',
        descriptionEn: 'Review of cheques, return slips, and the underlying debt, with civil and criminal options.',
      },
      {
        href: '/services/civil',
        labelTh: 'คดีแพ่ง',
        labelEn: 'Civil Cases',
        descriptionTh: 'ฟ้องเรียกเงินตามเช็คหรือตามมูลหนี้ และดำเนินการบังคับคดี',
        descriptionEn: 'Civil claims for payment under a cheque or debt, and enforcement of judgments.',
      },
      {
        href: '/services/enforcement',
        labelTh: 'สืบทรัพย์และบังคับคดี',
        labelEn: 'Asset Investigation & Enforcement',
        descriptionTh: 'สืบหาทรัพย์สินของลูกหนี้และดำเนินการบังคับคดีตามคำพิพากษา',
        descriptionEn: 'Locating a debtor’s assets and enforcing judgments.',
      },
    ],
  },
  {
    slug: 'labor',
    articleCategoryKey: 'labor',
    updated: '2026-12-19',
    content: {
      th: {
        title: 'กฎหมายแรงงาน',
        metaTitle: 'กฎหมายแรงงาน ค่าชดเชย เลิกจ้างไม่เป็นธรรม เวลาพัก และข้อพิพาทแรงงาน',
        metaDescription:
          'คู่มือกฎหมายแรงงานสำหรับลูกจ้างและนายจ้าง: ค่าชดเชยตามมาตรา 118 กรณีไม่จ่ายค่าชดเชยตามมาตรา 119 เวลาพักตามมาตรา 27 การบอกกล่าวล่วงหน้า เอกสารที่ต้องเตรียม และขั้นตอนในศาลแรงงาน อ้างอิงมาตราจาก ThaiDeka โทร 082-377-2404',
        keywords: [
          'กฎหมายแรงงาน',
          'เลิกจ้างไม่เป็นธรรม',
          'ค่าชดเชย',
          'มาตรา 118',
          'เวลาพัก มาตรา 27',
          'ค่าล่วงเวลา',
          'ศาลแรงงาน',
          'ทนายแรงงาน',
        ],
        description:
          'ความรู้เบื้องต้นสำหรับลูกจ้างและนายจ้างเกี่ยวกับสิทธิและหน้าที่ตามกฎหมายแรงงาน การเก็บหลักฐาน และขั้นตอนการระงับข้อพิพาท',
        readTime: 'อ่าน 9 นาที',
        quickAnswer:
          'เมื่อเกิดข้อพิพาทแรงงาน เช่น ถูกเลิกจ้าง ไม่ได้รับค่าจ้างหรือค่าชดเชย ควรเก็บสัญญาจ้าง สลิปเงินเดือน หนังสือเลิกจ้าง และบันทึกเวลาทำงานไว้ทันที จากนั้นตรวจสอบสิทธิเบื้องต้นตาม พ.ร.บ.คุ้มครองแรงงาน พ.ศ. 2541 เช่น ค่าชดเชยตามมาตรา 118 หรือกรณีไม่ต้องจ่ายค่าชดเชยตามมาตรา 119 และปรึกษาทนายความก่อนยื่นเรื่องต่อหน่วยงานหรือฟ้องคดีต่อศาลแรงงาน เพราะสิทธิแต่ละประเภทขึ้นอยู่กับเหตุแห่งการเลิกจ้าง อายุงาน และพยานหลักฐาน',
        steps: [
          {
            title: 'เก็บเอกสารและหลักฐานการจ้างงาน',
            description:
              'รวบรวมสัญญาจ้าง หนังสือเลิกจ้าง หนังสือเตือน สลิปเงินเดือน หลักฐานการโอนค่าจ้าง บันทึกเวลาทำงาน และข้อความติดต่อกับนายจ้าง',
          },
          {
            title: 'ตรวจสอบสิทธิที่อาจได้รับ',
            description:
              'แยกประเภทสิทธิ เช่น ค่าจ้างค้างจ่าย ค่าล่วงเวลา ค่าทำงานวันหยุด ค่าชดเชย สินจ้างแทนการบอกกล่าวล่วงหน้า และค่าเสียหายจากการเลิกจ้างไม่เป็นธรรม',
          },
          {
            title: 'เจรจาหรือยื่นเรื่องต่อหน่วยงาน',
            description:
              'อาจเริ่มจากการเจรจาเป็นหนังสือกับอีกฝ่าย หรือยื่นเรื่องต่อพนักงานตรวจแรงงานตามช่องทางที่กฎหมายกำหนด และแจ้งสำนักงานประกันสังคมในกรณีว่างงานหากเข้าเงื่อนไข',
          },
          {
            title: 'พิจารณาไกล่เกลี่ยหรือฟ้องคดีต่อศาลแรงงาน',
            description:
              'หากเจรจาไม่สำเร็จ ควรให้ทนายตรวจสอบอายุความและเขตอำนาจของศาลแรงงานก่อนยื่นฟ้อง พร้อมจัดเตรียมพยานหลักฐานและคำนวณจำนวนเงินที่เรียกร้อง',
          },
          {
            title: 'ติดตามผลและบังคับคดี',
            description:
              'เมื่อศาลมีคำพิพากษาหรือมีข้อตกลงประนีประนอม ควรติดตามการชำระเงิน และหากคู่ความไม่ปฏิบัติตามอาจดำเนินการบังคับคดีต่อไป',
          },
        ],
        documentGroups: [
          {
            title: 'เอกสารการจ้างงาน',
            items: [
              'สัญญาจ้างแรงงานหรือหนังสือรับรองการทำงาน',
              'หนังสือเลิกจ้าง หนังสือเตือน หรือหนังสือลาออก',
              'ข้อบังคับเกี่ยวกับการทำงานหรือระเบียบบริษัท (ถ้ามี)',
              'บัตรพนักงานหรือหลักฐานการทำงาน',
            ],
          },
          {
            title: 'หลักฐานค่าจ้างและเวลา',
            items: [
              'สลิปเงินเดือนหรือหลักฐานการจ่ายค่าจ้าง',
              'หลักฐานการโอนเงินผ่านธนาคาร',
              'บันทึกเวลาทำงาน บัตรตอก หรือบันทึกค่าล่วงเวลา',
              'หนังสือรับรองการหักภาษี ณ ที่จ่าย (ถ้ามี)',
            ],
          },
          {
            title: 'หลักฐานประกอบอื่น',
            items: [
              'ข้อความสนทนา อีเมล หรือหนังสือโต้ตอบกับนายจ้าง',
              'ภาพถ่ายหรือบันทึกเหตุการณ์ที่เกี่ยวข้อง',
              'ชื่อ-ที่อยู่ของนายจ้างและข้อมูลพยาน',
            ],
          },
          {
            title: 'สรุปสำหรับการปรึกษา',
            items: [
              'ลำดับเหตุการณ์ตั้งแต่วันเริ่มทำงานจนถึงวันที่ถูกเลิกจ้าง',
              'อัตราค่าจ้างสุดท้ายและอายุงานโดยประมาณ',
              'รายการสิทธิที่ต้องการเรียกร้องและจำนวนเงินเบื้องต้น',
            ],
          },
        ],
        sections: [
          {
            heading: 'สิทธิของลูกจ้างเมื่อถูกเลิกจ้าง',
            paragraphs: [
              'ลูกจ้างที่ถูกเลิกจ้างอาจมีสิทธิได้รับเงินหลายประเภท เช่น ค่าจ้างที่ค้างชำระ ค่าล่วงเวลา ค่าทำงานในวันหยุด ค่าชดเชยตามอายุงานตามมาตรา 118 แห่ง พ.ร.บ.คุ้มครองแรงงาน พ.ศ. 2541 และสินจ้างแทนการบอกกล่าวล่วงหน้าตามมาตรา 17 และ 17/1 แล้วแต่กรณี',
              'อัตราค่าชดเชยตามมาตรา 118 คิดจากค่าจ้างอัตราสุดท้าย (หรือค่าจ้างของการทำงานช่วงสุดท้ายสำหรับลูกจ้างที่ได้รับค่าจ้างตามผลงาน) โดยลูกจ้างที่ทำงานครบ 120 วันแต่ไม่ครบ 1 ปี ได้รับไม่น้อยกว่า 30 วัน, ครบ 1 ปีแต่ไม่ครบ 3 ปี ไม่น้อยกว่า 90 วัน, ครบ 3 ปีแต่ไม่ครบ 6 ปี ไม่น้อยกว่า 180 วัน, ครบ 6 ปีแต่ไม่ครบ 10 ปี ไม่น้อยกว่า 240 วัน, ครบ 10 ปีแต่ไม่ครบ 20 ปี ไม่น้อยกว่า 300 วัน และครบ 20 ปีขึ้นไป ไม่น้อยกว่า 400 วัน',
              'อย่างไรก็ตาม สิทธิและจำนวนเงินต้องตรวจสอบจากเอกสารและข้อเท็จจริงรายกรณี รวมถึงข้อยกเว้นตามกฎหมาย',
            ],
          },
          {
            heading: 'กรณีที่นายจ้างไม่ต้องจ่ายค่าชดเชย (มาตรา 119)',
            paragraphs: [
              'มาตรา 119 กำหนดกรณีนายจ้างไม่ต้องจ่ายค่าชดเชย เช่น ลูกจ้างทุจริตต่อหน้าที่หรือกระทำความผิดอาญาโดยเจตนาแก่นายจ้าง จงใจทำให้นายจ้างเสียหาย ประมาทเลินเล่ออย่างร้ายแรง ฝ่าฝืนข้อบังคับเกี่ยวกับการทำงานที่ชอบด้วยกฎหมายและเป็นธรรมหลังจากถูกตักเตือนเป็นหนังสือ ละทิ้งหน้าที่สามวันทำงานติดต่อกันโดยไม่มีเหตุอันสมควร หรือได้รับโทษจำคุกตามคำพิพากษาถึงที่สุดในบางกรณี',
              'หากนายจ้างจะอ้างเหตุเหล่านี้เพื่อไม่จ่ายค่าชดเชย ต้องระบุข้อเท็จจริงไว้ในหนังสือบอกเลิกสัญญาจ้างหรือแจ้งให้ลูกจ้างทราบในขณะที่เลิกจ้าง มิฉะนั้นอาจยกเหตุนั้นขึ้นอ้างภายหลังไม่ได้',
            ],
          },
          {
            heading: 'เวลาทำงาน เวลาพัก และค่าล่วงเวลา',
            paragraphs: [
              'มาตรา 23 กำหนดให้นายจ้างประกาศเวลาทำงานปกติ โดยวันหนึ่งไม่เกินแปดชั่วโมงตามที่กฎกระทรวงกำหนดสำหรับงานประเภทนั้น ส่วนมาตรา 24 ห้ามให้นายจ้างให้ลูกจ้างทำงานล่วงเวลาในวันทำงาน เว้นแต่ได้รับความยินยอมจากลูกจ้างก่อนเป็นคราว ๆ ไป',
              'มาตรา 27 กำหนดให้ในวันที่มีการทำงาน นายจ้างต้องจัดให้ลูกจ้างมีเวลาพักระหว่างการทำงานวันละไม่น้อยกว่าหนึ่งชั่วโมง หลังจากที่ลูกจ้างทำงานมาแล้วไม่เกินห้าชั่วโมงติดต่อกัน โดยอาจตกลงกันล่วงหน้าให้พักครั้งละน้อยกว่าหนึ่งชั่วโมงได้ แต่รวมกันแล้วต้องไม่น้อยกว่าหนึ่งชั่วโมง และหากให้ทำงานล่วงเวลาต่อจากเวลาทำงานปกติไม่น้อยกว่าสองชั่วโมง ต้องจัดเวลาพักไม่น้อยกว่ายี่สิบนาทีก่อนเริ่มทำงานล่วงเวลา',
              'ทั้งนี้ มีข้อยกเว้นสำหรับงานที่มีลักษณะต้องทำติดต่อกันไปโดยได้รับความยินยอมจากลูกจ้างหรือเป็นงานฉุกเฉิน และในทางปฏิบัติศาลอาจพิจารณาว่าการจัดเวลาพักต้องอยู่ในช่วงเวลาที่เหมาะสมเพื่อให้ลูกจ้างได้ฟื้นฟูร่างกายด้วย',
            ],
          },
          {
            heading: 'บทบาทของนายจ้างและช่องทางระงับข้อพิพาท',
            paragraphs: [
              'ฝ่ายนายจ้างควรมีสัญญาจ้าง ข้อบังคับการทำงาน หนังสือเตือน บันทึกการจ่ายค่าจ้าง และขั้นตอนการเลิกจ้างที่ชัดเจนและชอบด้วยกฎหมาย เพื่อลดความเสี่ยงจากข้อพิพาท',
              'ข้อพิพาทแรงงานอาจระงับได้โดยการเจรจา ไกล่เกลี่ยต่อพนักงานตรวจแรงงานหรือต่อศาลแรงงาน และในกรณีข้อพิพาทแรงงานระหว่างฝ่ายลูกจ้างกับนายจ้างอาจเกี่ยวข้องกับกระบวนการตาม พ.ร.บ.แรงงานสัมพันธ์ พ.ศ. 2518 อีกด้วย',
            ],
          },
        ],
        faqs: [
          {
            q: 'ถูกเลิกจ้างกะทันหันต้องได้รับอะไรบ้าง?',
            a: 'ขึ้นอยู่กับอายุงานและเหตุแห่งการเลิกจ้าง โดยอาจมีค่าจ้างค้างจ่าย สินจ้างแทนการบอกกล่าวล่วงหน้า และค่าชดเชยตามอายุงาน รวมถึงสิทธิประโยชน์อื่นตามกฎหมาย ควรนำหนังสือเลิกจ้างและเอกสารการจ่ายค่าจ้างให้ทนายตรวจสอบ',
          },
          {
            q: 'ลาออกเองได้ค่าชดเชยหรือไม่?',
            a: 'โดยหลักการลาออกเป็นการบอกเลิกสัญญาโดยลูกจ้างเอง จึงไม่เกิดสิทธิได้รับค่าชดเชยตามมาตรา 118 แต่หากมีข้อเท็จจริงอื่น เช่น นายจ้างปฏิบัติไม่ชอบด้วยกฎหมาย อาจมีสิทธิเรียกร้องอื่นได้ ต้องตรวจสอบเป็นรายกรณี',
          },
          {
            q: 'ทำงานเกินห้าชั่วโมงต้องมีเวลาพักเท่าใด?',
            a: 'ตามมาตรา 27 ในวันที่มีการทำงาน ลูกจ้างต้องได้พักระหว่างการทำงานไม่น้อยกว่าหนึ่งชั่วโมง และไม่ควรทำงานต่อเนื่องเกินห้าชั่วโมงก่อนถึงเวลาพัก ทั้งนี้อาจมีข้อยกเว้นตามลักษณะงาน',
          },
          {
            q: 'ต้องฟ้องภายในกี่ปี?',
            a: 'อายุความของสิทธิเรียกร้องแรงงานขึ้นอยู่กับประเภทของสิทธิและข้อเท็จจริง ควรให้ทนายตรวจสอบก่อนยื่นเรื่องหรือฟ้องคดี เพราะหากพ้นกำหนดอาจเสียสิทธิได้',
          },
          {
            q: 'ลูกจ้างต้องเสียค่าฤชาธรรมเนียมศาลหรือไม่?',
            a: 'คดีแรงงานมีหลักเกณฑ์เรื่องค่าฤชาธรรมเนียมเฉพาะ โดยลูกจ้างซึ่งเป็นโจทก์อาจได้รับยกเว้นตามที่กฎหมายกำหนด ควรตรวจสอบกับศาลหรือทนายความก่อนยื่นฟ้อง',
          },
        ],
        ctaTitle: 'ถูกเลิกจ้างหรือมีข้อพิพาทแรงงานที่ยังไม่แน่ใจว่ามีสิทธิอะไรบ้าง?',
        ctaDescription:
          'ส่งเอกสารการจ้าง สลิปเงินเดือน และหนังสือเลิกจ้างมาให้ทีมงานตรวจสอบเบื้องต้น เพื่อประเมินสิทธิและแนวทางดำเนินการที่เหมาะสม',
      },
      en: {
        title: 'Labor Law',
        metaTitle: 'Thai Labor Law Guide: Severance, Unfair Dismissal, Rest Breaks, and Disputes',
        metaDescription:
          'A practical guide to Thai labor law for employees and employers: severance pay under section 118, exceptions under section 119, rest breaks under section 27, notice pay, documents to prepare, and the Labour Court process — with statutory references from ThaiDeka.',
        keywords: [
          'Thai labor law',
          'unfair dismissal Thailand',
          'severance pay Thailand',
          'section 118 labour protection act',
          'rest break section 27',
          'overtime pay Thailand',
          'labour court Thailand',
        ],
        description:
          'An introduction for employees and employers to rights and duties under Thai labor law, evidence to keep, and how labor disputes are resolved.',
        readTime: '9 min read',
        quickAnswer:
          'When a labor dispute arises — dismissal, unpaid wages, or unpaid severance — keep the employment contract, payslips, termination letter, and attendance records immediately. Review your basic rights under the Labour Protection Act B.E. 2541 (1998), including severance under section 118 and the exceptions in section 119, and consult a lawyer before filing with an agency or the Labour Court, because each entitlement depends on the reason for termination, length of service, and evidence.',
        steps: [
          {
            title: 'Collect employment records and evidence',
            description:
              'Gather the employment contract, termination or warning letters, payslips, bank transfer records, attendance records, and messages exchanged with the employer.',
          },
          {
            title: 'Identify the entitlements that may apply',
            description:
              'Separate the possible claims: unpaid wages, overtime, holiday pay, severance pay, pay in lieu of notice, and damages for unfair dismissal.',
          },
          {
            title: 'Negotiate or file with the relevant agency',
            description:
              'You may start with a written demand to the other side, or file a complaint with a labor inspector through the statutory channel, and notify the Social Security Office about unemployment benefits where eligible.',
          },
          {
            title: 'Consider mediation or a claim in the Labour Court',
            description:
              'If negotiation fails, have a lawyer check limitation periods and the jurisdiction of the Labour Court before filing, prepare the evidence, and calculate the amount claimed.',
          },
          {
            title: 'Follow up and enforce',
            description:
              'After judgment or a settlement agreement, monitor payment. If the other party does not comply, enforcement proceedings may follow.',
          },
        ],
        documentGroups: [
          {
            title: 'Employment documents',
            items: [
              'Employment contract or work certificate',
              'Termination letter, warning letter, or resignation letter',
              'Work rules or company regulations (if any)',
              'Employee card or other proof of employment',
            ],
          },
          {
            title: 'Wage and time records',
            items: [
              'Payslips or wage payment records',
              'Bank transfer records',
              'Attendance records, time cards, or overtime records',
              'Withholding tax certificate (if any)',
            ],
          },
          {
            title: 'Other supporting evidence',
            items: [
              'Chats, emails, or correspondence with the employer',
              'Photos or notes of relevant events',
              'Employer’s name and address, and witness details',
            ],
          },
          {
            title: 'A summary for the consultation',
            items: [
              'Chronology from the start of employment to termination',
              'Last wage rate and approximate length of service',
              'List of claims and an initial estimate of amounts',
            ],
          },
        ],
        sections: [
          {
            heading: 'Employee entitlements on dismissal',
            paragraphs: [
              'A dismissed employee may be entitled to several payments: unpaid wages, overtime, holiday pay, severance pay based on length of service under section 118 of the Labour Protection Act B.E. 2541 (1998), and pay in lieu of notice under sections 17 and 17/1, as applicable.',
              'Severance under section 118 is calculated on the last rate of wages (or the last period’s wages for piece-rate workers). Employees with 120 days but less than one year of continuous service receive at least 30 days’ wages; one to less than three years, at least 90 days; three to less than six years, at least 180 days; six to less than ten years, at least 240 days; ten to less than twenty years, at least 300 days; and twenty years or more, at least 400 days.',
              'Entitlements and amounts must still be checked against the documents and facts of each case, including statutory exceptions.',
            ],
          },
          {
            heading: 'When no severance is payable (section 119)',
            paragraphs: [
              'Section 119 lists cases where an employer need not pay severance — for example, where the employee is dishonest, intentionally causes loss to the employer, is grossly negligent, breaches lawful and fair work rules after written warning, abandons work for three consecutive working days without good reason, or receives a final imprisonment sentence in certain cases.',
              'If the employer relies on these grounds to withhold severance, the facts must be stated in the termination notice or communicated to the employee at the time of dismissal; otherwise the employer may not raise them later.',
            ],
          },
          {
            heading: 'Working hours, rest breaks, and overtime',
            paragraphs: [
              'Section 23 requires the employer to announce normal working hours, not exceeding eight hours per day as prescribed for the type of work. Section 24 prohibits overtime work on a working day unless the employee consents in advance on a case-by-case basis.',
              'Section 27 requires the employer, on a working day, to allow a rest break of at least one hour per day after no more than five consecutive hours of work. The parties may agree in advance to shorter breaks that total at least one hour. Where overtime continues for at least two hours after normal hours, a break of at least twenty minutes must be given before overtime begins.',
              'There are exceptions for work that must be performed continuously with the employee’s consent or in emergencies. In practice, courts may also consider whether the break was scheduled at an appropriate time so that the employee can recover.',
            ],
          },
          {
            heading: 'Employer safeguards and dispute resolution channels',
            paragraphs: [
              'Employers should maintain clear and lawful employment contracts, work rules, written warnings, wage records, and termination procedures to reduce the risk of disputes.',
              'Labor disputes may be resolved through negotiation, mediation with a labor inspector, or the Labour Court. Collective labor relations may also involve the procedures under the Labour Relations Act B.E. 2518 (1975).',
            ],
          },
        ],
        faqs: [
          {
            q: 'What am I entitled to if dismissed immediately?',
            a: 'It depends on your length of service and the reason for dismissal. Possible claims include unpaid wages, pay in lieu of notice, severance based on length of service, and other statutory benefits. Have a lawyer review the termination letter and wage records.',
          },
          {
            q: 'Do I get severance if I resign?',
            a: 'As a general rule, resignation is termination by the employee and does not give rise to severance under section 118. Other claims may arise if the employer acted unlawfully or other facts apply, so each case needs review.',
          },
          {
            q: 'How long a break should I get after five hours of work?',
            a: 'Under section 27, on a working day an employee must receive a rest break of at least one hour per day, and work should not continue beyond five consecutive hours before the break. Exceptions apply to certain types of work.',
          },
          {
            q: 'How long do I have to file a labor claim?',
            a: 'Limitation periods depend on the type of claim and the facts. Have a lawyer check before filing a complaint or claim, because a claim filed out of time may be barred.',
          },
          {
            q: 'Are employees exempt from court fees?',
            a: 'Special rules apply to court fees in labor cases, and employees who are plaintiffs may be exempt as provided by law. Confirm the position with the court or your lawyer before filing.',
          },
        ],
        ctaTitle: 'Dismissed or facing a labor dispute and unsure of your rights?',
        ctaDescription:
          'Send us your employment documents, payslips, and termination letter. Our team will review them and assess your entitlements and next steps.',
      },
    },
    statutes: [
      {
        id: 'lpa-27',
        lawTitle: 'พ.ร.บ.คุ้มครองแรงงาน พ.ศ. 2541',
        lawShort: 'พ.ร.บ.คุ้มครองแรงงานฯ',
        section: 'มาตรา 27',
        topic: 'เวลาพักระหว่างการทำงาน',
        topicEn: 'Rest breaks during working hours',
        summary:
          'ในวันที่มีการทำงาน ให้นายจ้างจัดให้ลูกจ้างมีเวลาพักระหว่างการทำงานวันหนึ่งไม่น้อยกว่าหนึ่งชั่วโมง หลังจากที่ลูกจ้างทำงานมาแล้วไม่เกินห้าชั่วโมงติดต่อกัน อาจตกลงล่วงหน้าให้พักครั้งละน้อยกว่าหนึ่งชั่วโมงได้ แต่รวมกันแล้วต้องไม่น้อยกว่าหนึ่งชั่วโมง หากทำงานล่วงเวลาต่อจากเวลาปกติไม่น้อยกว่าสองชั่วโมง ต้องจัดเวลาพักไม่น้อยกว่ายี่สิบนาทีก่อนเริ่มทำงานล่วงเวลา (มีข้อยกเว้นสำหรับงานต่อเนื่องที่ลูกจ้างยินยอมหรืองานฉุกเฉิน)',
        summaryEn:
          'On a working day, the employer must provide a rest break of at least one hour per day after no more than five consecutive hours of work. Shorter breaks may be agreed in advance if they total at least one hour. Where overtime continues for at least two hours, a break of at least twenty minutes must be given before it starts (with exceptions for continuous work with consent or emergencies).',
        url: `${DEKA_LABOUR}/27`,
        cases: [
          {
            caseNo: '3407/2564',
            note: 'นายจ้างจัดเวลาพัก 12:00–13:00 น. แต่หลัง 13:00 น. ให้ลูกจ้างทำงานต่อจนถึง 18:30–19:00 น. โดยไม่มีเวลาพักระหว่างช่วงบ่าย ศาลฎีกาเห็นว่าเป็นการจัดเวลาพักที่ไม่ชอบด้วยมาตรา 27 วรรคหนึ่ง เพราะนอกจากต้องมีเวลาพักไม่น้อยกว่าหนึ่งชั่วโมงแล้ว เวลาพักยังต้องอยู่ในช่วงเวลาที่เหมาะสมด้วย',
            noteEn:
              'The employer gave a 12:00–13:00 break but required work to continue until 18:30–19:00 without any afternoon break. The Supreme Court held that this breached section 27 paragraph 1: not only must the break last at least one hour, it must also be arranged at an appropriate time.',
            url: `${DEKA_CASE}/2564-3407`,
          },
        ],
      },
      {
        id: 'lpa-118',
        lawTitle: 'พ.ร.บ.คุ้มครองแรงงาน พ.ศ. 2541',
        lawShort: 'พ.ร.บ.คุ้มครองแรงงานฯ',
        section: 'มาตรา 118',
        topic: 'สิทธิได้รับค่าชดเชยเมื่อถูกเลิกจ้าง',
        topicEn: 'Severance pay on termination',
        summary:
          'ให้นายจ้างจ่ายค่าชดเชยแก่ลูกจ้างซึ่งถูกเลิกจ้าง โดยคิดจากค่าจ้างอัตราสุดท้าย (หรือค่าจ้างช่วงสุดท้ายสำหรับลูกจ้างที่ได้รับค่าจ้างตามผลงาน): ทำงานครบ 120 วันแต่ไม่ครบ 1 ปี ไม่น้อยกว่า 30 วัน; ครบ 1 ปีแต่ไม่ครบ 3 ปี ไม่น้อยกว่า 90 วัน; ครบ 3 ปีแต่ไม่ครบ 6 ปี ไม่น้อยกว่า 180 วัน; ครบ 6 ปีแต่ไม่ครบ 10 ปี ไม่น้อยกว่า 240 วัน; ครบ 10 ปีแต่ไม่ครบ 20 ปี ไม่น้อยกว่า 300 วัน; ครบ 20 ปีขึ้นไป ไม่น้อยกว่า 400 วัน (ไม่ใช้บังคับแก่การจ้างมีกำหนดระยะเวลาที่ชอบด้วยกฎหมายตามที่มาตรากำหนด)',
        summaryEn:
          'An employer must pay severance to a dismissed employee based on the last wage rate (or last period’s wages for piece-rate workers): 120 days to under one year — at least 30 days; one to under three years — at least 90 days; three to under six years — at least 180 days; six to under ten years — at least 240 days; ten to under twenty years — at least 300 days; twenty years or more — at least 400 days. Fixed-term employment meeting the statutory conditions is excluded.',
        url: `${DEKA_LABOUR}/118`,
        coCited: [
          co('มาตรา 119', 'พ.ร.บ.คุ้มครองแรงงานฯ', 'LPA', 26, `${DEKA_LABOUR}/119`),
          co('มาตรา 49', 'พ.ร.บ.ศาลแรงงานฯ', 'Labour Court Act', 19, `${DEKA_LABOUR_COURT}/49`),
          co('มาตรา 17', 'พ.ร.บ.คุ้มครองแรงงานฯ', 'LPA', 19, `${DEKA_LABOUR}/17`),
          co('มาตรา 583', 'ป.พ.พ.', 'CCC', 13, `${DEKA_CCC}/583`),
        ],
      },
      {
        id: 'lpa-119',
        lawTitle: 'พ.ร.บ.คุ้มครองแรงงาน พ.ศ. 2541',
        lawShort: 'พ.ร.บ.คุ้มครองแรงงานฯ',
        section: 'มาตรา 119',
        topic: 'กรณีที่นายจ้างไม่ต้องจ่ายค่าชดเชย',
        topicEn: 'Cases where severance is not payable',
        summary:
          'นายจ้างไม่ต้องจ่ายค่าชดเชยเมื่อลูกจ้างถูกเลิกจ้างในกรณี เช่น ทุจริตต่อหน้าที่หรือกระทำความผิดอาญาโดยเจตนาแก่นายจ้าง จงใจทำให้นายจ้างเสียหาย ประมาทเลินเล่อเป็นเหตุให้นายจ้างเสียหายอย่างร้ายแรง ฝ่าฝืนข้อบังคับเกี่ยวกับการทำงานที่ชอบด้วยกฎหมายและเป็นธรรมหลังจากถูกตักเตือนเป็นหนังสือ ละทิ้งหน้าที่สามวันทำงานติดต่อกันโดยไม่มีเหตุอันสมควร หรือได้รับโทษจำคุกตามคำพิพากษาถึงที่สุดในบางกรณี และนายจ้างต้องระบุเหตุนั้นในหนังสือบอกเลิกสัญญาจ้างหรือแจ้งให้ลูกจ้างทราบในขณะที่เลิกจ้าง',
        summaryEn:
          'No severance is payable where dismissal is based on dishonesty or an intentional criminal offence against the employer, intentionally causing loss, gross negligence causing serious loss, breach of lawful and fair work rules after written warning, abandonment of work for three consecutive working days without good reason, or a final imprisonment sentence in certain cases. The employer must state the ground in the termination notice or inform the employee at the time of dismissal.',
        url: `${DEKA_LABOUR}/119`,
        coCited: [
          co('มาตรา 583', 'ป.พ.พ.', 'CCC', 77, `${DEKA_CCC}/583`),
          co('มาตรา 17', 'พ.ร.บ.คุ้มครองแรงงานฯ', 'LPA', 49, `${DEKA_LABOUR}/17`),
          co('มาตรา 49', 'พ.ร.บ.ศาลแรงงานฯ', 'Labour Court Act', 47, `${DEKA_LABOUR_COURT}/49`),
          co('มาตรา 118', 'พ.ร.บ.คุ้มครองแรงงานฯ', 'LPA', 26, `${DEKA_LABOUR}/118`),
        ],
      },
      {
        id: 'lpa-17',
        lawTitle: 'พ.ร.บ.คุ้มครองแรงงาน พ.ศ. 2541',
        lawShort: 'พ.ร.บ.คุ้มครองแรงงานฯ',
        section: 'มาตรา 17',
        topic: 'การสิ้นสุดสัญญาจ้างและการบอกกล่าวล่วงหน้า',
        topicEn: 'Termination of employment and notice',
        summary:
          'สัญญาจ้างย่อมสิ้นสุดลงเมื่อครบกำหนดระยะเวลาในสัญญาจ้างโดยมิต้องบอกกล่าวล่วงหน้า หากสัญญาจ้างไม่มีกำหนดระยะเวลา นายจ้างหรือลูกจ้างอาจบอกเลิกสัญญาจ้างโดยบอกกล่าวล่วงหน้าเป็นหนังสือให้อีกฝ่ายทราบเพื่อให้เป็นผลเลิกสัญญาเมื่อถึงกำหนดจ่ายค่าจ้างคราวถัดไป แต่ไม่จำต้องบอกกล่าวล่วงหน้าเกินสามเดือน และนายจ้างอาจจ่ายค่าจ้างจนถึงเวลาเลิกสัญญาและให้ลูกจ้างออกจากงานทันทีได้',
        summaryEn:
          'A fixed-term contract ends on its expiry date without notice. For an open-ended contract, either party may terminate by written notice effective at the next wage payment date, with no requirement to give more than three months’ notice. The employer may instead pay wages through the effective termination date and release the employee immediately.',
        url: `${DEKA_LABOUR}/17`,
        coCited: [
          co('มาตรา 119', 'พ.ร.บ.คุ้มครองแรงงานฯ', 'LPA', 49, `${DEKA_LABOUR}/119`),
          co('มาตรา 583', 'ป.พ.พ.', 'CCC', 30, `${DEKA_CCC}/583`),
          co('มาตรา 582', 'ป.พ.พ.', 'CCC', 25, `${DEKA_CCC}/582`),
          co('มาตรา 118', 'พ.ร.บ.คุ้มครองแรงงานฯ', 'LPA', 19, `${DEKA_LABOUR}/118`),
        ],
      },
      {
        id: 'lpa-17-1',
        lawTitle: 'พ.ร.บ.คุ้มครองแรงงาน พ.ศ. 2541',
        lawShort: 'พ.ร.บ.คุ้มครองแรงงานฯ',
        section: 'มาตรา 17/1',
        topic: 'เงินแทนการบอกกล่าวล่วงหน้า',
        topicEn: 'Pay in lieu of notice',
        summary:
          'ในกรณีที่นายจ้างบอกเลิกสัญญาจ้างโดยไม่บอกกล่าวล่วงหน้าให้ลูกจ้างทราบตามมาตรา 17 วรรคสอง ให้นายจ้างจ่ายเงินให้แก่ลูกจ้างเป็นจำนวนเท่ากับค่าจ้างที่ลูกจ้างควรจะได้รับนับแต่วันที่ให้ลูกจ้างออกจากงานจนถึงวันที่การเลิกสัญญาจ้างมีผลตามมาตรา 17 วรรคสอง โดยให้จ่ายในวันที่ให้ลูกจ้างออกจากงาน',
        summaryEn:
          'Where an employer terminates without giving the notice required by section 17 paragraph 2, it must pay the employee an amount equal to the wages the employee would have earned from the day of release until the termination would have taken effect, payable on the day of release.',
        url: `${DEKA_LABOUR}/17/1`,
      },
      {
        id: 'lpa-23',
        lawTitle: 'พ.ร.บ.คุ้มครองแรงงาน พ.ศ. 2541',
        lawShort: 'พ.ร.บ.คุ้มครองแรงงานฯ',
        section: 'มาตรา 23',
        topic: 'เวลาทำงานปกติ',
        topicEn: 'Normal working hours',
        summary:
          'ให้นายจ้างประกาศเวลาทำงานปกติให้ลูกจ้างทราบ โดยกำหนดเวลาเริ่มต้นและเวลาสิ้นสุดการทำงานแต่ละวันได้ไม่เกินเวลาทำงานของแต่ละประเภทงานตามที่กำหนดในกฎกระทรวง แต่วันหนึ่งต้องไม่เกินแปดชั่วโมง',
        summaryEn:
          'The employer must announce normal working hours, with start and end times for each day not exceeding the hours prescribed by ministerial regulation for that type of work and in any event not more than eight hours per day.',
        url: `${DEKA_LABOUR}/23`,
      },
      {
        id: 'lpa-24',
        lawTitle: 'พ.ร.บ.คุ้มครองแรงงาน พ.ศ. 2541',
        lawShort: 'พ.ร.บ.คุ้มครองแรงงานฯ',
        section: 'มาตรา 24',
        topic: 'การทำงานล่วงเวลา',
        topicEn: 'Overtime work',
        summary:
          'ห้ามมิให้นายจ้างให้ลูกจ้างทำงานล่วงเวลาในวันทำงาน เว้นแต่ได้รับความยินยอมจากลูกจ้างก่อนเป็นคราว ๆ ไป หรือเป็นกรณีที่ลักษณะหรือสภาพของงานต้องทำติดต่อกันไปหากหยุดจะเสียหายแก่งาน เป็นงานฉุกเฉิน หรือเป็นงานอื่นตามที่กำหนดในกฎกระทรวง',
        summaryEn:
          'An employer may not require overtime on a working day unless the employee consents in advance on each occasion, or the work by its nature must continue without interruption, is emergency work, or falls under categories prescribed by ministerial regulation.',
        url: `${DEKA_LABOUR}/24`,
        coCited: [
          co('มาตรา 582', 'ป.พ.พ.', 'CCC', 2, `${DEKA_CCC}/582`),
          co('มาตรา 583', 'ป.พ.พ.', 'CCC', 2, `${DEKA_CCC}/583`),
          co('มาตรา 49', 'พ.ร.บ.ศาลแรงงานฯ', 'Labour Court Act', 2, `${DEKA_LABOUR_COURT}/49`),
          co('มาตรา 22', 'พ.ร.บ.คุ้มครองแรงงานฯ', 'LPA', 2, `${DEKA_LABOUR}/22`),
        ],
      },
      {
        id: 'labour-court-49',
        lawTitle: 'พ.ร.บ.จัดตั้งศาลแรงงานและวิธีพิจารณาคดีแรงงาน พ.ศ. 2522',
        lawShort: 'พ.ร.บ.ศาลแรงงานฯ',
        section: 'มาตรา 49',
        topic: 'การเลิกจ้างที่ไม่เป็นธรรม',
        topicEn: 'Unfair dismissal',
        summary:
          'ในกรณีที่นายจ้างเลิกจ้างลูกจ้าง ถ้าศาลแรงงานเห็นว่าการเลิกจ้างนั้นไม่เป็นธรรมต่อลูกจ้าง ศาลอาจสั่งให้นายจ้างรับลูกจ้างกลับเข้าทำงานในอัตราค่าจ้างเดิม หรือหากไม่อาจทำงานร่วมกันต่อไปได้ ให้ศาลกำหนดจำนวนค่าเสียหายให้นายจ้างชดใช้แก่ลูกจ้างตามที่ศาลเห็นสมควร',
        summaryEn:
          'Where an employer dismisses an employee and the Labour Court finds the dismissal unfair, it may order reinstatement at the previous wage rate or, if the parties cannot work together, award damages against the employer as the court thinks fit.',
        url: `${DEKA_LABOUR_COURT}/49`,
        coCited: [
          co('มาตรา 583', 'ป.พ.พ.', 'CCC', 96, `${DEKA_CCC}/583`),
          co('มาตรา 31', 'พ.ร.บ.ศาลแรงงานฯ', 'Labour Court Act', 61, `${DEKA_LABOUR_COURT}/31`),
          co('มาตรา 119', 'พ.ร.บ.คุ้มครองแรงงานฯ', 'LPA', 47, `${DEKA_LABOUR}/119`),
          co('มาตรา 54', 'พ.ร.บ.ศาลแรงงานฯ', 'Labour Court Act', 42, `${DEKA_LABOUR_COURT}/54`),
        ],
      },
    ],
    relatedServices: [
      {
        href: '/services/labor',
        labelTh: 'คดีแรงงาน',
        labelEn: 'Labor Cases',
        descriptionTh: 'ให้คำปรึกษาแก่ลูกจ้างและนายจ้างเรื่องสิทธิและข้อพิพาทแรงงาน',
        descriptionEn: 'Advice for employees and employers on labor rights and disputes.',
      },
      {
        href: '/services/enforcement',
        labelTh: 'สืบทรัพย์และบังคับคดี',
        labelEn: 'Asset Investigation & Enforcement',
        descriptionTh: 'สืบหาทรัพย์สินและดำเนินการบังคับคดีตามคำพิพากษาของศาลแรงงาน',
        descriptionEn: 'Asset investigation and enforcement of Labour Court judgments.',
      },
    ],
  },
]

export const legalGuideSlugs = legalGuides.map((guide) => guide.slug)

export function getLegalGuide(slug: string) {
  return legalGuides.find((guide) => guide.slug === slug)
}

/** Dedicated category pages served by app/[locale]/legal-knowledge/[slug]. */
export const legalKnowledgeCategorySlugs = [
  'civil-law',
  'criminal-law',
  'family-law',
  'inheritance-law',
  'land-law',
  'litigation-guide',
  'court-process',
  'legal-documents',
] as const

/** Every statically generated /legal-knowledge/[slug] route. */
export const legalKnowledgeRouteSlugs = Array.from(
  new Set<string>([...legalKnowledgeCategorySlugs, ...legalGuideSlugs]),
)
