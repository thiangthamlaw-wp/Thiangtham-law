export type LawCategoryKey =
  | 'civil'
  | 'criminal'
  | 'family'
  | 'inheritance'
  | 'land'
  | 'procedure'
  | 'labour'
  | 'cheque'
  | 'administrative'
  | 'tax'
  | 'business'

export type LawCategory = {
  key: LawCategoryKey
  label: string
  description: string
}

export const lawCategories: LawCategory[] = [
  { key: 'civil', label: 'กฎหมายแพ่ง', description: 'หนี้ สัญญา ละเมิด ทรัพย์สิน และอายุความ' },
  { key: 'criminal', label: 'กฎหมายอาญา', description: 'ความผิด โทษ อายุความคดีอาญา และสิทธิผู้ต้องหา' },
  { key: 'family', label: 'กฎหมายครอบครัว', description: 'การสมรส หย่า บุตร อำนาจปกครอง และค่าอุปการะ' },
  { key: 'inheritance', label: 'กฎหมายมรดก', description: 'ทายาท พินัยกรรม ผู้จัดการมรดก และการแบ่งทรัพย์' },
  { key: 'land', label: 'กฎหมายที่ดิน', description: 'กรรมสิทธิ์ ครอบครอง ทางจำเป็น และเอกสารสิทธิ' },
  { key: 'procedure', label: 'วิธีพิจารณาความ', description: 'การฟ้อง คำให้การ อุทธรณ์ ฎีกา และการบังคับคดี' },
  { key: 'labour', label: 'กฎหมายแรงงาน', description: 'ค่าจ้าง ค่าชดเชย ข้อพิพาทแรงงาน และประกันสังคม' },
  { key: 'cheque', label: 'กฎหมายเช็ค', description: 'เช็คเด้ง ความผิดฐานออกเช็ค และการเรียกหนี้' },
  { key: 'administrative', label: 'กฎหมายปกครอง', description: 'คำสั่งทางปกครอง คดีปกครอง และการตรวจสอบทุจริต' },
  { key: 'tax', label: 'กฎหมายภาษี', description: 'ภาษีเงินได้ การยื่นแบบ และการอุทธรณ์การประเมิน' },
  { key: 'business', label: 'ธุรกิจและต่างประเทศ', description: 'สัญญาธุรกิจ คนเข้าเมือง ข้อมูลส่วนบุคคล และผู้บริโภค' },
]

export type GovernmentAgency = {
  id: string
  name: string
  shortName: string
  description: string
  url: string
}

/**
 * หน่วยงานรัฐและเว็บไซต์ทางการที่ใช้เป็นแหล่งอ้างอิงตัวบทกฎหมาย
 * URL ทั้งหมดเป็นโดเมนทางการของหน่วยงานนั้น ๆ
 */
export const governmentAgencies: GovernmentAgency[] = [
  {
    id: 'krisdika',
    name: 'สำนักงานคณะกรรมการกฤษฎีกา',
    shortName: 'กฤษฎีกา',
    description: 'หน่วยงานกลางด้านการร่างและตรวจสอบกฎหมาย เผยแพร่ประมวลกฎหมายและพระราชบัญญัติผ่านระบบฐานข้อมูลกฎหมายของรัฐ',
    url: 'https://www.krisdika.go.th',
  },
  {
    id: 'ratchakitcha',
    name: 'สำนักเลขาธิการคณะรัฐมนตรี (ราชกิจจานุเบกษา)',
    shortName: 'ราชกิจจานุเบกษา',
    description: 'เว็บไซต์ทางการสำหรับประกาศและเผยแพร่กฎหมาย พระราชบัญญัติ และกฎกระทรวงในราชกิจจานุเบกษา',
    url: 'https://www.ratchakitcha.soc.go.th',
  },
  {
    id: 'coj',
    name: 'ศาลยุติธรรม',
    shortName: 'ศาลยุติธรรม',
    description: 'ข้อมูลศาล เขตอำนาจศาล กระบวนการพิจารณาคดี และระบบค้นหาคำพิพากษาศาลฎีกา',
    url: 'https://www.coj.go.th',
  },
  {
    id: 'ago',
    name: 'สำนักงานอัยการสูงสุด',
    shortName: 'อัยการสูงสุด',
    description: 'ข้อมูลอำนาจหน้าที่พนักงานอัยการและการดำเนินคดีอาญาในชั้นอัยการ',
    url: 'https://www.ago.go.th',
  },
  {
    id: 'rlpd',
    name: 'กรมคุ้มครองสิทธิและเสรีภาพ กระทรวงยุติธรรม',
    shortName: 'กรมคุ้มครองสิทธิฯ',
    description: 'ข้อมูลสิทธิเสรีภาพของประชาชน การช่วยเหลือทางกฎหมาย และการคุ้มครองพยาน/ผู้เสียหาย',
    url: 'https://www.rlpd.go.th',
  },
  {
    id: 'dol',
    name: 'กรมที่ดิน กระทรวงมหาดไทย',
    shortName: 'กรมที่ดิน',
    description: 'ข้อมูลประมวลกฎหมายที่ดิน หนังสือแสดงสิทธิในที่ดิน และขั้นตอนการจดทะเบียนสิทธิและนิติกรรม',
    url: 'https://www.dol.go.th',
  },
  {
    id: 'led',
    name: 'กรมบังคับคดี กระทรวงยุติธรรม',
    shortName: 'กรมบังคับคดี',
    description: 'ข้อมูลขั้นตอนการบังคับคดีตามคำพิพากษา การยึด อายัด และขายทอดตลาดทรัพย์สิน',
    url: 'https://www.led.go.th',
  },
  {
    id: 'labour',
    name: 'กรมสวัสดิการและคุ้มครองแรงงาน กระทรวงแรงงาน',
    shortName: 'กรมสวัสดิการฯ',
    description: 'ข้อมูลพระราชบัญญัติคุ้มครองแรงงาน พระราชบัญญัติแรงงานสัมพันธ์ และการร้องทุกข์ด้านแรงงาน',
    url: 'https://www.labour.go.th',
  },
  {
    id: 'sso',
    name: 'สำนักงานประกันสังคม',
    shortName: 'ประกันสังคม',
    description: 'ข้อมูลสิทธิผู้ประกันตนตามพระราชบัญญัติประกันสังคม พ.ศ. 2533 และการจ่ายประโยชน์ทดแทน',
    url: 'https://www.sso.go.th',
  },
  {
    id: 'rd',
    name: 'กรมสรรพากร',
    shortName: 'สรรพากร',
    description: 'ข้อมูลประมวลรัษฎากร ภาษีเงินได้บุคคลธรรมดา ภาษีเงินได้นิติบุคคล และการอุทธรณ์ภาษี',
    url: 'https://www.rd.go.th',
  },
  {
    id: 'admincourt',
    name: 'สำนักงานศาลปกครอง',
    shortName: 'ศาลปกครอง',
    description: 'ข้อมูลเขตอำนาจศาลปกครอง ระยะเวลาฟ้องคดี และขั้นตอนการพิจารณาคดีปกครอง',
    url: 'https://www.admincourt.go.th',
  },
  {
    id: 'nacc',
    name: 'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตแห่งชาติ',
    shortName: 'สำนักงาน ป.ป.ช.',
    description: 'ข้อมูลกฎหมายป้องกันและปราบปรามการทุจริต การยื่นบัญชีทรัพย์สิน และการดำเนินการทางจริยธรรม',
    url: 'https://www.nacc.go.th',
  },
  {
    id: 'dopa',
    name: 'สำนักบริหารการทะเบียน กรมการปกครอง กระทรวงมหาดไทย',
    shortName: 'สำนักบริหารการทะเบียน',
    description: 'ข้อมูลงานทะเบียนราษฎร ทะเบียนครอบครัว และการจดทะเบียนสมรส/หย่า',
    url: 'https://www.bora.dopa.go.th',
  },
  {
    id: 'immigration',
    name: 'สำนักงานตรวจคนเข้าเมือง',
    shortName: 'ตรวจคนเข้าเมือง',
    description: 'ข้อมูลการตรวจลงตรา การต่ออายุการพักอาศัย และการแจ้งที่พักอาศัยของคนต่างด้าว',
    url: 'https://www.immigration.go.th',
  },
  {
    id: 'consular',
    name: 'กรมการกงสุล กระทรวงการต่างประเทศ',
    shortName: 'กรมการกงสุล',
    description: 'ข้อมูลการรับรองเอกสาร (Apostille) การนิติกรณ์เอกสาร และบริการด้านกงสุลสำหรับเอกสารใช้ต่างประเทศ',
    url: 'https://www.consular.go.th',
  },
  {
    id: 'ocpb',
    name: 'สำนักงานคณะกรรมการคุ้มครองผู้บริโภค',
    shortName: 'สคบ.',
    description: 'ข้อมูลสิทธิผู้บริโภคตามพระราชบัญญัติคุ้มครองผู้บริโภค พ.ศ. 2522 และช่องทางการร้องเรียน',
    url: 'https://www.ocpb.go.th',
  },
  {
    id: 'pdpc',
    name: 'สำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคล',
    shortName: 'สคส.',
    description: 'ข้อมูลพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA) และแนวทางปฏิบัติสำหรับผู้ควบคุมข้อมูล',
    url: 'https://www.pdpc.or.th',
  },
]

export type KeySection = {
  section: string
  topic: string
  summary: string
  category?: LawCategoryKey
}

export type StatuteEntry = {
  id: string
  title: string
  shortTitle: string
  year?: string
  categories: LawCategoryKey[]
  agencyId: string
  officialSources: { label: string; url: string }[]
  summary: string
  keySections: KeySection[]
  relatedServiceSlugs?: string[]
}

export const legalStatutes: StatuteEntry[] = [
  {
    id: 'civil-commercial-code',
    title: 'ประมวลกฎหมายแพ่งและพาณิชย์ (ป.พ.พ.)',
    shortTitle: 'ป.พ.พ.',
    categories: ['civil', 'family', 'inheritance', 'land', 'business'],
    agencyId: 'krisdika',
    officialSources: [
      { label: 'สำนักงานคณะกรรมการกฤษฎีกา', url: 'https://www.krisdika.go.th' },
      { label: 'ราชกิจจานุเบกษา', url: 'https://www.ratchakitcha.soc.go.th' },
    ],
    summary:
      'ประมวลกฎหมายกลางด้านกฎหมายเอกชน ครอบคลุมบุคคล ครอบครัว ทรัพย์สิน นิติกรรม หนี้ สัญญา และมรดก เป็นฐานหลักของคดีแพ่ง คดีครอบครัว และคดีมรดกส่วนใหญ่',
    relatedServiceSlugs: ['civil', 'family', 'inheritance', 'land', 'contracts', 'business'],
    keySections: [
      { section: 'มาตรา 194', topic: 'มูลเหตุแห่งหนี้', summary: 'หนี้เกิดจากนิติกรรม จัดการงานนอกสั่ง ลาภมิควรได้ และละเมิด', category: 'civil' },
      { section: 'มาตรา 420', topic: 'ความรับผิดฐานละเมิด', summary: 'ผู้ใดจงใจหรือประมาทเลินเล่อทำต่อบุคคลอื่นโดยผิดกฎหมายจนเกิดความเสียหาย ต้องชดใช้ค่าสินไหมทดแทน', category: 'civil' },
      { section: 'มาตรา 438', topic: 'ค่าสินไหมทดแทน', summary: 'กำหนดขอบเขตค่าเสียหายที่ผู้กระทำละเมิดต้องชดใช้ รวมถึงดอกเบี้ยระหว่างผิดนัด', category: 'civil' },
      { section: 'มาตรา 193/9', topic: 'อายุความทั่วไป', summary: 'สิทธิเรียกร้องที่มีได้กำหนดอายุความเป็นอย่างอื่น มีกำหนด 10 ปี', category: 'civil' },
      { section: 'มาตรา 193/33', topic: 'อายุความ 5 ปี', summary: 'อายุความ 5 ปีสำหรับดอกเบี้ยค้างชำระ ค่าเช่า เงินเพิ่ม และสิทธิเรียกร้องบางประเภท', category: 'civil' },
      { section: 'มาตรา 453', topic: 'สัญญาซื้อขาย', summary: 'ลักษณะของสัญญาซื้อขาย หน้าที่ของผู้ขายในการส่งมอบทรัพย์สินและความรับผิดเมื่อทรัพย์สินชำรุดหรือขาดส่ง', category: 'business' },
      { section: 'มาตรา 537', topic: 'สัญญาเช่าทรัพย์', summary: 'ลักษณะของสัญญาเช่าทรัพย์และการใช้ทรัพย์สินที่เช่า', category: 'business' },
      { section: 'มาตรา 587', topic: 'สัญญาจ้างทำของ', summary: 'ผู้รับจ้างตกลงทำการงานให้สำเร็จ และผู้ว่าจ้างตกลงชำระค่าจ้าง', category: 'business' },
      { section: 'มาตรา 680', topic: 'สัญญาค้ำประกัน', summary: 'ผู้ค้ำประกันตกลงเข้าผูกพันชำระหนี้แทนลูกหนี้เมื่อลูกหนี้ไม่ชำระ', category: 'business' },
      { section: 'มาตรา 1336', topic: 'ขอบเขตกรรมสิทธิ์', summary: 'เจ้าของทรัพย์สินมีสิทธิใช้สอย จำหน่าย และได้ดอกผล ตลอดจนติดตามเอาทรัพย์คืนจากผู้ครอบครองโดยมิชอบ', category: 'land' },
      { section: 'มาตรา 1350', topic: 'ทางจำเป็น', summary: 'ที่ดินใดไม่มีทางออกสู่ทางสาธารณะ เจ้าของที่ดินอาจขอใช้ทางผ่านที่ดินข้างเคียงได้ตามเงื่อนไขของกฎหมาย', category: 'land' },
      { section: 'มาตรา 1382', topic: 'ครอบครองปรปักษ์', summary: 'ผู้ครอบครองอสังหาริมทรัพย์ของผู้อื่นโดยสงบ เปิดเผย และด้วยเจตนาเป็นเจ้าของติดต่อกัน 10 ปี ได้กรรมสิทธิ์', category: 'land' },
      { section: 'มาตรา 1516', topic: 'เหตุฟ้องหย่า', summary: 'บัญญัติเหตุที่ทำให้ฟ้องหย่าได้ เช่น การอุปการะเลี้ยงดูหรือยกย่องผู้อื่นฉันท์ชู้สาว การประพฤติชั่วร้ายแรง', category: 'family' },
      { section: 'มาตรา 1522', topic: 'การแบ่งสินสมรส', summary: 'เมื่อหย่า ให้แบ่งสินสมรสระหว่างสามีภริยาเป็นจำนวนเท่า ๆ กัน', category: 'family' },
      { section: 'มาตรา 1523', topic: 'ค่าทดแทน', summary: 'สิทธิเรียกค่าทดแทนในกรณีที่สามีหรือภริยามีเหตุหย่าจากการประพฤติของผู้ที่เกี่ยวข้อง', category: 'family' },
      { section: 'มาตรา 1564', topic: 'ค่าอุปการะเลี้ยงดูบุตร', summary: 'พ่อแม่ต้องอุปการะเลี้ยงดูบุตรซึ่งยังไม่บรรลุนิติภาวะตามสมควรแก่อัตภาพ', category: 'family' },
      { section: 'มาตรา 1629–1631', topic: 'ลำดับทายาทโดยธรรม', summary: 'กำหนดลำดับผู้มีสิทธิรับมรดกตามกฎหมาย ได้แก่ ผู้สืบสันดาน บุพการี พี่น้องร่วมบิดามารดา และญาติอื่นตามลำดับ', category: 'inheritance' },
      { section: 'มาตรา 1656', topic: 'แบบของพินัยกรรม', summary: 'พินัยกรรมต้องทำตามแบบที่กฎหมายกำหนด เช่น พินัยกรรมแบบเขียนเองทั้งฉบับหรือแบบธรรมดา', category: 'inheritance' },
      { section: 'มาตรา 1711', topic: 'ผู้จัดการมรดก', summary: 'เมื่อผู้จัดการมรดกยังไม่ได้ตั้งหรือไม่สามารถปฏิบัติหน้าที่ ผู้มีส่วนได้เสียหรือพนักงานอัยการอาจร้องขอให้ศาลตั้งผู้จัดการมรดกได้', category: 'inheritance' },
    ],
  },
  {
    id: 'criminal-code',
    title: 'ประมวลกฎหมายอาญา (ป.อาญา)',
    shortTitle: 'ป.อาญา',
    categories: ['criminal'],
    agencyId: 'krisdika',
    officialSources: [
      { label: 'สำนักงานคณะกรรมการกฤษฎีกา', url: 'https://www.krisdika.go.th' },
      { label: 'ราชกิจจานุเบกษา', url: 'https://www.ratchakitcha.soc.go.th' },
    ],
    summary:
      'ประมวลกฎหมายหลักว่าด้วยความผิดและโทษทางอาญา เจตนา การพยายามกระทำความผิด ตัวการ ผู้สนับสนุน อายุความ และความผิดฐานสำคัญ เช่น ฉ้อโกง ทุจริต และบุกรุก',
    relatedServiceSlugs: ['criminal', 'cheque', 'anti-corruption', 'land'],
    keySections: [
      { section: 'มาตรา 59', topic: 'เจตนาและประมาท', summary: 'การกระทำโดยเจตนาและการกระทำโดยประมาทตามนิยามของประมวลกฎหมายอาญา' },
      { section: 'มาตรา 68', topic: 'พยายามกระทำความผิด', summary: 'ผู้ลงมือกระทำความผิดแต่ไม่บรรลุผลเพราะเหตุสุดวิสัย ต้องรับโทษตามที่กฎหมายกำหนด' },
      { section: 'มาตรา 83', topic: 'ตัวการร่วม', summary: 'ผู้ร่วมกระทำความผิดตั้งแต่สองคนขึ้นไปโดยได้ร่วมกันลงมือกระทำความผิด' },
      { section: 'มาตรา 86', topic: 'ผู้สนับสนุน', summary: 'ผู้กระทำการใด ๆ เพื่อช่วยเหลือหรือสนับสนุนการกระทำความผิดก่อนหรือขณะกระทำ' },
      { section: 'มาตรา 95', topic: 'อายุความคดีอาญา', summary: 'กำหนดอายุความในการดำเนินคดีอาญาตามระดับโทษของความผิดนั้น ๆ' },
      { section: 'มาตรา 96', topic: 'การเริ่มนับอายุความ', summary: 'หลักการเริ่มนับอายุความคดีอาญาและการสะดุดหยุดลงของอายุความ' },
      { section: 'มาตรา 147', topic: 'เจ้าพนักงานทุจริต', summary: 'เจ้าพนักงานปฏิบัติหรือละเว้นการปฏิบัติหน้าที่โดยทุจริตเพื่อแสวงหาประโยชน์ที่มิควรได้' },
      { section: 'มาตรา 148', topic: 'เจ้าพนักงานรับทรัพย์', summary: 'เจ้าพนักงานเรียก รับ หรือยอมรับทรัพย์สินโดยทุจริตเพื่อปฏิบัติหรือละเว้นการปฏิบัติหน้าที่' },
      { section: 'มาตรา 157', topic: 'ปฏิบัติหน้าที่มิชอบ', summary: 'เจ้าพนักงานปฏิบัติหรือละเว้นการปฏิบัติหน้าที่โดยมิชอบเพื่อให้เกิดความเสียหายแก่ผู้อื่น' },
      { section: 'มาตรา 341', topic: 'ฉ้อโกง', summary: 'การหลอกลวงด้วยประการใด ๆ ให้ได้มาซึ่งทรัพย์สินของผู้อื่นโดยทุจริต' },
      { section: 'มาตรา 362–365', topic: 'ความผิดฐานบุกรุก', summary: 'การบุกรุกเข้าไปในเคหสถาน สถานที่ราชการ หรือที่ดินของผู้อื่นโดยปราศจากเหตุอันสมควร' },
    ],
  },
  {
    id: 'civil-procedure-code',
    title: 'ประมวลกฎหมายวิธีพิจารณาความแพ่ง (ป.วิ.พ.)',
    shortTitle: 'ป.วิ.พ.',
    categories: ['procedure', 'civil', 'inheritance'],
    agencyId: 'krisdika',
    officialSources: [
      { label: 'สำนักงานคณะกรรมการกฤษฎีกา', url: 'https://www.krisdika.go.th' },
      { label: 'ศาลยุติธรรม', url: 'https://www.coj.go.th' },
    ],
    summary:
      'กฎหมายว่าด้วยการยื่นฟ้อง การยื่นคำให้การ การไกล่เกลี่ย การพิจารณาคดี การอุทธรณ์ ฎีกา และการบังคับคดีตามคำพิพากษาในคดีแพ่ง',
    relatedServiceSlugs: ['civil', 'inheritance', 'contracts', 'labor'],
    keySections: [
      { section: 'มาตรา 172', topic: 'การยื่นฟ้องคดี', summary: 'การฟ้องคดีแพ่งต้องยื่นต่อศาลชั้นต้นที่มีเขตอำนาจตามกฎหมาย' },
      { section: 'มาตรา 177', topic: 'กำหนดเวลายื่นคำให้การ', summary: 'โดยทั่วไปจำเลยต้องยื่นคำให้การภายใน 15 วันนับแต่วันที่ได้รับหมายเรียกให้ยื่นคำให้การ' },
      { section: 'มาตรา 188', topic: 'คดีที่ไม่มีข้อพิพาท', summary: 'การยื่นคำร้องต่อศาลในคดีที่ไม่มีข้อพิพาท เช่น คำร้องขอตั้งผู้จัดการมรดก' },
      { section: 'มาตรา 223', topic: 'การอุทธรณ์', summary: 'หลักเกณฑ์และระยะเวลาในการอุทธรณ์คำพิพากษาหรือคำสั่งของศาลชั้นต้น' },
      { section: 'มาตรา 247', topic: 'การฎีกา', summary: 'หลักเกณฑ์การฎีกาคำพิพากษาหรือคำสั่งต่อศาลฎีกา' },
      { section: 'มาตรา 274', topic: 'การบังคับคดี', summary: 'เมื่อคู่ความไม่ปฏิบัติตามคำพิพากษาหรือคำสั่งศาล คู่ความอีกฝ่ายอาจร้องขอให้บังคับคดีได้' },
    ],
  },
  {
    id: 'criminal-procedure-code',
    title: 'ประมวลกฎหมายวิธีพิจารณาความอาญา (ป.วิ.อ.)',
    shortTitle: 'ป.วิ.อ.',
    categories: ['procedure', 'criminal'],
    agencyId: 'krisdika',
    officialSources: [
      { label: 'สำนักงานคณะกรรมการกฤษฎีกา', url: 'https://www.krisdika.go.th' },
      { label: 'สำนักงานอัยการสูงสุด', url: 'https://www.ago.go.th' },
    ],
    summary:
      'กฎหมายวิธีพิจารณาคดีอาญา ตั้งแต่การจับกุม การค้น การสอบสวน การฟ้องคดี การปล่อยชั่วคราว การพิจารณาในศาล ตลอดจนการอุทธรณ์และฎีกา',
    relatedServiceSlugs: ['criminal', 'cheque', 'anti-corruption'],
    keySections: [
      { section: 'มาตรา 78', topic: 'การจับกุม', summary: 'หลักการว่าการจับบุคคลต้องมีหมายจับหรือเป็นกรณีที่กฎหมายอนุญาตให้จับได้โดยไม่ต้องมีหมาย' },
      { section: 'มาตรา 106', topic: 'การปล่อยชั่วคราว', summary: 'หลักเกณฑ์การยื่นคำร้องขอปล่อยชั่วคราวผู้ต้องหาหรือจำเลยต่อศาล' },
      { section: 'มาตรา 193', topic: 'การอุทธรณ์คดีอาญา', summary: 'สิทธิและระยะเวลาในการอุทธรณ์คำพิพากษาหรือคำสั่งในคดีอาญา' },
      { section: 'มาตรา 216', topic: 'การฎีกาคดีอาญา', summary: 'หลักเกณฑ์การยื่นฎีกาคำพิพากษาหรือคำสั่งในคดีอาญา' },
    ],
  },
  {
    id: 'cheque-offences-act',
    title: 'พระราชบัญญัติว่าด้วยความผิดอันเกิดจากการใช้เช็ค พ.ศ. 2534',
    shortTitle: 'พ.ร.บ.เช็ค 2534',
    year: '2534',
    categories: ['cheque', 'criminal'],
    agencyId: 'krisdika',
    officialSources: [
      { label: 'สำนักงานคณะกรรมการกฤษฎีกา', url: 'https://www.krisdika.go.th' },
      { label: 'ราชกิจจานุเบกษา', url: 'https://www.ratchakitcha.soc.go.th' },
    ],
    summary:
      'กำหนดความผิดอาญาสำหรับผู้ออกเช็คโดยเจตนาไม่ให้มีการใช้เงินตามเช็ค และกำหนดให้ความผิดดังกล่าวเป็นความผิดอันยอมความได้',
    relatedServiceSlugs: ['cheque', 'criminal'],
    keySections: [
      { section: 'มาตรา 4', topic: 'ความผิดฐานออกเช็คโดยเจตนาไม่ให้ใช้เงิน', summary: 'ผู้ออกเช็คเพื่อชำระหนี้และเจตนาไม่ให้มีการใช้เงินตามเช็ค ต้องระวางโทษตามที่กฎหมายกำหนด; หากมีเจตนาทุจริตตั้งแต่ต้นอาจเข้าข่ายฉ้อโกงตามประมวลกฎหมายอาญา มาตรา 341' },
    ],
  },
  {
    id: 'labour-protection-act',
    title: 'พระราชบัญญัติคุ้มครองแรงงาน พ.ศ. 2541',
    shortTitle: 'พ.ร.บ.คุ้มครองแรงงาน',
    year: '2541',
    categories: ['labour'],
    agencyId: 'labour',
    officialSources: [
      { label: 'กรมสวัสดิการและคุ้มครองแรงงาน', url: 'https://www.labour.go.th' },
      { label: 'ราชกิจจานุเบกษา', url: 'https://www.ratchakitcha.soc.go.th' },
    ],
    summary:
      'กฎหมายกลางด้านการคุ้มครองแรงงาน กำหนดสิทธิลูกจ้างเรื่องค่าจ้าง เวลาทำงาน วันหยุด วันลา ค่าชดเชย และการเลิกจ้าง',
    relatedServiceSlugs: ['labor'],
    keySections: [
      { section: 'มาตรา 118', topic: 'ค่าชดเชยเมื่อเลิกจ้าง', summary: 'นายจ้างต้องจ่ายค่าชดเชยให้แก่ลูกจ้างซึ่งเลิกจ้างตามอัตราที่กำหนดตามอายุงาน เว้นแต่เข้าข้อยกเว้นตามกฎหมาย' },
    ],
  },
  {
    id: 'labour-relations-act',
    title: 'พระราชบัญญัติแรงงานสัมพันธ์ พ.ศ. 2518',
    shortTitle: 'พ.ร.บ.แรงงานสัมพันธ์',
    year: '2518',
    categories: ['labour'],
    agencyId: 'labour',
    officialSources: [
      { label: 'กรมสวัสดิการและคุ้มครองแรงงาน', url: 'https://www.labour.go.th' },
      { label: 'ราชกิจจานุเบกษา', url: 'https://www.ratchakitcha.soc.go.th' },
    ],
    summary:
      'วางกรอบความสัมพันธ์ระหว่างนายจ้างและลูกจ้างเกี่ยวกับข้อเรียกร้อง การเจรจา การไกล่เกลี่ยข้อพิพาทแรงงาน และการนัดหยุดงาน/ปิดงาน',
    relatedServiceSlugs: ['labor'],
    keySections: [],
  },
  {
    id: 'labour-court-act',
    title: 'พระราชบัญญัติจัดตั้งศาลแรงงานและวิธีพิจารณาคดีแรงงาน พ.ศ. 2522',
    shortTitle: 'พ.ร.บ.ศาลแรงงาน',
    year: '2522',
    categories: ['labour', 'procedure'],
    agencyId: 'coj',
    officialSources: [
      { label: 'ศาลยุติธรรม', url: 'https://www.coj.go.th' },
      { label: 'ราชกิจจานุเบกษา', url: 'https://www.ratchakitcha.soc.go.th' },
    ],
    summary:
      'กำหนดเขตอำนาจของศาลแรงงานและวิธีพิจารณาคดีแรงงานโดยเฉพาะ รวมถึงการไกล่เกลี่ยและกระบวนพิจารณาที่เป็นทางการน้อยกว่าคดีแพ่งทั่วไป',
    relatedServiceSlugs: ['labor'],
    keySections: [],
  },
  {
    id: 'social-security-act',
    title: 'พระราชบัญญัติประกันสังคม พ.ศ. 2533',
    shortTitle: 'พ.ร.บ.ประกันสังคม',
    year: '2533',
    categories: ['labour'],
    agencyId: 'sso',
    officialSources: [
      { label: 'สำนักงานประกันสังคม', url: 'https://www.sso.go.th' },
      { label: 'ราชกิจจานุเบกษา', url: 'https://www.ratchakitcha.soc.go.th' },
    ],
    summary:
      'กำหนดสิทธิประโยชน์ของผู้ประกันตน ได้แก่ ผู้ประกันตนภาคบังคับ (มาตรา 33) และผู้ประกันตนที่สมัครใจต่ออายุ (มาตรา 39) ในกรณีเจ็บป่วย คลอดบุตร ทุพพลภาพ ชราภาพ และว่างงาน',
    relatedServiceSlugs: ['labor'],
    keySections: [
      { section: 'มาตรา 33', topic: 'ผู้ประกันตนภาคบังคับ', summary: 'ลูกจ้างซึ่งทำงานให้แก่นายจ้างที่มีลูกจ้างตั้งแต่จำนวนที่กฎหมายกำหนดเป็นผู้ประกันตนโดยอัตโนมัติ' },
      { section: 'มาตรา 39', topic: 'ผู้ประกันตนโดยสมัครใจ', summary: 'ผู้เคยเป็นผู้ประกันตนตามมาตรา 33 แล้วลาออกหรือสิ้นสุดสภาพการเป็นลูกจ้าง สามารถขอเป็นผู้ประกันตนต่อได้ตามเงื่อนไข' },
    ],
  },
  {
    id: 'administrative-court-act',
    title: 'พระราชบัญญัติจัดตั้งศาลปกครองและวิธีพิจารณาคดีปกครอง พ.ศ. 2542',
    shortTitle: 'พ.ร.บ.ศาลปกครอง',
    year: '2542',
    categories: ['administrative', 'procedure'],
    agencyId: 'admincourt',
    officialSources: [
      { label: 'สำนักงานศาลปกครอง', url: 'https://www.admincourt.go.th' },
      { label: 'ราชกิจจานุเบกษา', url: 'https://www.ratchakitcha.soc.go.th' },
    ],
    summary:
      'กำหนดเขตอำนาจของศาลปกครองในการพิจารณาคดีพิพาทระหว่างหน่วยงานรัฐกับเอกชน และกำหนดระยะเวลาการฟ้องคดีปกครอง',
    relatedServiceSlugs: ['administrative'],
    keySections: [
      { section: 'มาตรา 9', topic: 'เขตอำนาจศาลปกครอง', summary: 'คดีพิพาทเกี่ยวกับการที่หน่วยงานทางปกครองหรือเจ้าหน้าที่ของรัฐกระทำการหรือละเว้นการกระทำโดยไม่ชอบด้วยกฎหมาย' },
      { section: 'มาตรา 49', topic: 'ระยะเวลาฟ้องคดี', summary: 'โดยทั่วไปต้องยื่นฟ้องภายใน 90 วันนับแต่วันที่รู้หรือควรรู้ถึงเหตุแห่งการฟ้องคดี' },
    ],
  },
  {
    id: 'administrative-procedure-act',
    title: 'พระราชบัญญัติวิธีปฏิบัติราชการทางปกครอง พ.ศ. 2539',
    shortTitle: 'พ.ร.บ.วิธีปฏิบัติราชการทางปกครอง',
    year: '2539',
    categories: ['administrative'],
    agencyId: 'krisdika',
    officialSources: [
      { label: 'สำนักงานคณะกรรมการกฤษฎีกา', url: 'https://www.krisdika.go.th' },
      { label: 'ราชกิจจานุเบกษา', url: 'https://www.ratchakitcha.soc.go.th' },
    ],
    summary:
      'กำหนดขั้นตอนการทำคำสั่งทางปกครอง การให้เหตุผล การรับฟังคู่กรณี และการอุทธรณ์คำสั่งทางปกครองต่อหน่วยงานหรือคณะกรรมการที่กฎหมายกำหนด',
    relatedServiceSlugs: ['administrative'],
    keySections: [
      { section: 'มาตรา 30', topic: 'การอุทธรณ์คำสั่งทางปกครอง', summary: 'ผู้รับคำสั่งทางปกครองอาจยื่นอุทธรณ์ต่อผู้มีอำนาจพิจารณาอุทธรณ์ภายใน 15 วันนับแต่วันที่ได้รับแจ้งคำสั่ง' },
    ],
  },
  {
    id: 'anti-corruption-organic-act',
    title: 'พระราชบัญญัติประกอบรัฐธรรมนูญว่าด้วยการป้องกันและปราบปรามการทุจริต พ.ศ. 2561',
    shortTitle: 'พ.ร.ป.ป.ป.ช.',
    year: '2561',
    categories: ['criminal', 'administrative'],
    agencyId: 'nacc',
    officialSources: [
      { label: 'สำนักงาน ป.ป.ช.', url: 'https://www.nacc.go.th' },
      { label: 'ราชกิจจานุเบกษา', url: 'https://www.ratchakitcha.soc.go.th' },
    ],
    summary:
      'กฎหมายหลักด้านการป้องกันและปราบปรามการทุจริต กำหนดหน้าที่การยื่นบัญชีทรัพย์สินและหนี้สินของผู้ดำรงตำแหน่งทางการเมืองและเจ้าพนักงานของรัฐ ตลอดจนกระบวนการตรวจสอบและดำเนินคดีทุจริต',
    relatedServiceSlugs: ['anti-corruption', 'criminal'],
    keySections: [],
  },
  {
    id: 'revenue-code',
    title: 'ประมวลรัษฎากร',
    shortTitle: 'ประมวลรัษฎากร',
    categories: ['tax'],
    agencyId: 'rd',
    officialSources: [
      { label: 'กรมสรรพากร', url: 'https://www.rd.go.th' },
      { label: 'ราชกิจจานุเบกษา', url: 'https://www.ratchakitcha.soc.go.th' },
    ],
    summary:
      'ประมวลกฎหมายภาษีอากรหลักของประเทศไทย ครอบคลุมภาษีเงินได้บุคคลธรรมดา ภาษีเงินได้นิติบุคคล ภาษีมูลค่าเพิ่ม และขั้นตอนการยื่นแบบ การประเมิน และการอุทธรณ์',
    relatedServiceSlugs: ['tax', 'business'],
    keySections: [
      { section: 'มาตรา 19', topic: 'การยื่นรายการภาษี', summary: 'หน้าที่และกำหนดเวลาการยื่นรายการเกี่ยวกับภาษีเงินได้ตามแบบที่กฎหมายกำหนด' },
      { section: 'มาตรา 39', topic: 'การอุทธรณ์การประเมิน', summary: 'ผู้ถูกประเมินภาษีอาจยื่นอุทธรณ์การประเมินต่อคณะกรรมการพิจารณาอุทธรณ์ภายในกำหนดเวลาตามกฎหมาย' },
      { section: 'มาตรา 40', topic: 'เงินได้พึงประเมิน', summary: 'บัญญัติประเภทของเงินได้พึงประเมินที่ต้องนำไปคำนวณภาษีเงินได้' },
    ],
  },
  {
    id: 'land-code',
    title: 'ประมวลกฎหมายที่ดิน',
    shortTitle: 'ประมวลกฎหมายที่ดิน',
    categories: ['land', 'administrative'],
    agencyId: 'dol',
    officialSources: [
      { label: 'กรมที่ดิน', url: 'https://www.dol.go.th' },
      { label: 'ราชกิจจานุเบกษา', url: 'https://www.ratchakitcha.soc.go.th' },
    ],
    summary:
      'กฎหมายว่าด้วยสิทธิในที่ดิน หนังสือแสดงสิทธิในที่ดิน การรังวัดออกโฉนด การจดทะเบียนสิทธิและนิติกรรม และการครอบครองหรือใช้ประโยชน์ในที่ดินของรัฐ',
    relatedServiceSlugs: ['land', 'civil'],
    keySections: [],
  },
  {
    id: 'land-code-promulgation-act',
    title: 'พระราชบัญญัติให้ใช้ประมวลกฎหมายที่ดิน พ.ศ. 2497',
    shortTitle: 'พ.ร.บ.ให้ใช้ประมวลกฎหมายที่ดิน',
    year: '2497',
    categories: ['land'],
    agencyId: 'dol',
    officialSources: [
      { label: 'กรมที่ดิน', url: 'https://www.dol.go.th' },
      { label: 'ราชกิจจานุเบกษา', url: 'https://www.ratchakitcha.soc.go.th' },
    ],
    summary:
      'ประกาศใช้ประมวลกฎหมายที่ดินและกำหนดบทเฉพาะกาลเกี่ยวกับหนังสือแสดงสิทธิในที่ดินเดิมและการออกหนังสือแสดงสิทธิใหม่',
    relatedServiceSlugs: ['land'],
    keySections: [],
  },
  {
    id: 'immigration-act',
    title: 'พระราชบัญญัติคนเข้าเมือง พ.ศ. 2522',
    shortTitle: 'พ.ร.บ.คนเข้าเมือง',
    year: '2522',
    categories: ['business', 'administrative'],
    agencyId: 'immigration',
    officialSources: [
      { label: 'สำนักงานตรวจคนเข้าเมือง', url: 'https://www.immigration.go.th' },
      { label: 'ราชกิจจานุเบกษา', url: 'https://www.ratchakitcha.soc.go.th' },
    ],
    summary:
      'กฎหมายว่าด้วยการเข้าเมือง การตรวจลงตรา (วีซ่า) การอนุญาตให้พักอาศัยชั่วคราว และหน้าที่ของเจ้าบ้านในการแจ้งที่พักอาศัยของคนต่างด้าว',
    relatedServiceSlugs: ['visa-foreign-documents', 'business'],
    keySections: [
      { section: 'มาตรา 38', topic: 'การแจ้งที่พักอาศัยของคนต่างด้าว', summary: 'เจ้าบ้าน เจ้าของบ้าน หรือผู้ครอบครองเคหสถานต้องแจ้งต่อพนักงานเจ้าหน้าที่เมื่อคนต่างด้าวเข้าพักอาศัยภายในกำหนดเวลาตามกฎหมาย' },
    ],
  },
  {
    id: 'juvenile-family-court-act',
    title: 'พระราชบัญญัติศาลเยาวชนและครอบครัวและวิธีพิจารณาคดีเยาวชนและครอบครัว พ.ศ. 2553',
    shortTitle: 'พ.ร.บ.ศาลเยาวชนและครอบครัว',
    year: '2553',
    categories: ['family', 'procedure'],
    agencyId: 'coj',
    officialSources: [
      { label: 'ศาลยุติธรรม', url: 'https://www.coj.go.th' },
      { label: 'ราชกิจจานุเบกษา', url: 'https://www.ratchakitcha.soc.go.th' },
    ],
    summary:
      'กำหนดกระบวนพิจารณาคดีครอบครัวและคดีเยาวชนโดยเฉพาะ เช่น คดีหย่า อำนาจปกครองบุตร และการคุ้มครองสวัสดิภาพเด็ก',
    relatedServiceSlugs: ['family'],
    keySections: [],
  },
  {
    id: 'pdpa',
    title: 'พระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)',
    shortTitle: 'พ.ร.บ.คุ้มครองข้อมูลส่วนบุคคล',
    year: '2562',
    categories: ['business', 'civil'],
    agencyId: 'pdpc',
    officialSources: [
      { label: 'สำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคล', url: 'https://www.pdpc.or.th' },
      { label: 'ราชกิจจานุเบกษา', url: 'https://www.ratchakitcha.soc.go.th' },
    ],
    summary:
      'กำหนดหลักเกณฑ์การเก็บ รวบรวม ใช้ หรือเปิดเผยข้อมูลส่วนบุคคล การขอความยินยอม สิทธิของเจ้าของข้อมูล และหน้าที่ของผู้ควบคุมข้อมูลส่วนบุคคล',
    relatedServiceSlugs: ['business', 'contracts', 'labor'],
    keySections: [],
  },
  {
    id: 'consumer-protection-act',
    title: 'พระราชบัญญัติคุ้มครองผู้บริโภค พ.ศ. 2522',
    shortTitle: 'พ.ร.บ.คุ้มครองผู้บริโภค',
    year: '2522',
    categories: ['business', 'civil'],
    agencyId: 'ocpb',
    officialSources: [
      { label: 'สำนักงานคณะกรรมการคุ้มครองผู้บริโภค', url: 'https://www.ocpb.go.th' },
      { label: 'ราชกิจจานุเบกษา', url: 'https://www.ratchakitcha.soc.go.th' },
    ],
    summary:
      'คุ้มครองสิทธิผู้บริโภคด้านการโฆษณา การแสดงฉลาก สัญญา และความปลอดภัยของสินค้าและบริการ พร้อมช่องทางการร้องเรียนต่อ สคบ.',
    relatedServiceSlugs: ['business', 'contracts'],
    keySections: [],
  },
]

export function getAgencyById(id: string): GovernmentAgency | undefined {
  return governmentAgencies.find((agency) => agency.id === id)
}
