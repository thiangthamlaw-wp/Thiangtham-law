import type { ArticleCategoryKey } from '@/lib/data/articles'

export type LegalBasisEntry = {
  /** Statute name and section number, e.g. ประมวลกฎหมายแพ่งและพาณิชย์ มาตรา 420 */
  ref: string
  /** Short plain-language note of what the provision covers. */
  note: string
}

export type LocalizedLegalBasis = {
  th: LegalBasisEntry[]
  en: LegalBasisEntry[]
}

/**
 * Statutory anchors for each service page.
 * These are general references for orientation only and are not legal advice;
 * always verify the current text of an Act before relying on a section.
 */
export const serviceLegalBasis: Record<string, LocalizedLegalBasis> = {
  civil: {
    th: [
      { ref: 'ประมวลกฎหมายแพ่งและพาณิชย์ มาตรา 420', note: 'ความรับผิดเพื่อการกระทำละเมิดต่อบุคคลอื่น' },
      { ref: 'ประมวลกฎหมายแพ่งและพาณิชย์ มาตรา 438', note: 'การกำหนดค่าสินไหมทดแทนเพื่อละเมิด' },
      { ref: 'ประมวลกฎหมายแพ่งและพาณิชย์ มาตรา 193/9 และ 193/33', note: 'อายุความทั่วไป 10 ปี และอายุความหนี้บางประเภท 5 ปี' },
      { ref: 'ประมวลกฎหมายวิธีพิจารณาความแพ่ง มาตรา 172, 177 และ 274', note: 'การยื่นฟ้อง การยื่นคำให้การภายในกำหนด และการบังคับคดีตามคำพิพากษา' },
    ],
    en: [
      { ref: 'Civil and Commercial Code, Sections 420 and 438', note: 'Liability for wrongful acts (tort) and assessment of damages' },
      { ref: 'Civil and Commercial Code, Sections 193/9 and 193/33', note: 'General 10-year limitation period and 5-year periods for certain claims' },
      { ref: 'Civil Procedure Code, Sections 172, 177 and 274', note: 'Filing a claim, filing an answer within the statutory period, and enforcement of judgments' },
    ],
  },
  criminal: {
    th: [
      { ref: 'ประมวลกฎหมายอาญา มาตรา 59, 68, 83 และ 86', note: 'เจตนา การพยายามกระทำความผิด ตัวการร่วม และผู้สนับสนุน' },
      { ref: 'ประมวลกฎหมายอาญา มาตรา 95 และ 96', note: 'อายุความในการดำเนินคดีอาญาและการเริ่มนับอายุความ' },
      { ref: 'ประมวลกฎหมายวิธีพิจารณาความอาญา มาตรา 78 และ 106', note: 'การจับกุมตามกฎหมายและการปล่อยชั่วคราว' },
    ],
    en: [
      { ref: 'Criminal Code, Sections 59, 68, 83 and 86', note: 'Intent, attempt, co-principals and accessories' },
      { ref: 'Criminal Code, Sections 95 and 96', note: 'Limitation periods for criminal prosecution' },
      { ref: 'Criminal Procedure Code, Sections 78 and 106', note: 'Lawful arrest and provisional release (bail)' },
    ],
  },
  family: {
    th: [
      { ref: 'ประมวลกฎหมายแพ่งและพาณิชย์ มาตรา 1516', note: 'เหตุที่ทำให้ฟ้องหย่าได้' },
      { ref: 'ประมวลกฎหมายแพ่งและพาณิชย์ มาตรา 1522 และ 1523', note: 'การแบ่งสินสมรสและสิทธิเรียกร้องค่าทดแทน' },
      { ref: 'ประมวลกฎหมายแพ่งและพาณิชย์ มาตรา 1564', note: 'หน้าที่และสิทธิในการอุปการะเลี้ยงดูบุตร' },
      { ref: 'พระราชบัญญัติศาลเยาวชนและครอบครัวและวิธีพิจารณาคดีเยาวชนและครอบครัว พ.ศ. 2553', note: 'กระบวนการพิจารณาคดีครอบครัวในศาลเยาวชนและครอบครัว' },
    ],
    en: [
      { ref: 'Civil and Commercial Code, Section 1516', note: 'Grounds for divorce' },
      { ref: 'Civil and Commercial Code, Sections 1522 and 1523', note: 'Division of marital property and compensation claims' },
      { ref: 'Civil and Commercial Code, Section 1564', note: 'Duty to maintain and support children' },
      { ref: 'Juvenile and Family Court and Juvenile and Family Case Procedure Act B.E. 2553 (2010)', note: 'Family case procedure in the Juvenile and Family Court' },
    ],
  },
  inheritance: {
    th: [
      { ref: 'ประมวลกฎหมายแพ่งและพาณิชย์ มาตรา 1629–1631', note: 'ลำดับของผู้มีสิทธิรับมรดกตามกฎหมาย' },
      { ref: 'ประมวลกฎหมายแพ่งและพาณิชย์ มาตรา 1656', note: 'แบบและผลของพินัยกรรม' },
      { ref: 'ประมวลกฎหมายแพ่งและพาณิชย์ มาตรา 1711', note: 'การร้องขอให้ศาลแต่งตั้งผู้จัดการมรดก' },
      { ref: 'ประมวลกฎหมายวิธีพิจารณาความแพ่ง มาตรา 188', note: 'การยื่นคำร้องในคดีที่ไม่มีข้อพิพาท เช่น ขอตั้งผู้จัดการมรดก' },
    ],
    en: [
      { ref: 'Civil and Commercial Code, Sections 1629–1631', note: 'Statutory order of heirs' },
      { ref: 'Civil and Commercial Code, Section 1656', note: 'Form and effect of a will' },
      { ref: 'Civil and Commercial Code, Section 1711', note: 'Petition to the court for appointment of an estate administrator' },
      { ref: 'Civil Procedure Code, Section 188', note: 'Filing a petition in a non-contentious matter such as estate administration' },
    ],
  },
  land: {
    th: [
      { ref: 'ประมวลกฎหมายแพ่งและพาณิชย์ มาตรา 1336', note: 'ขอบเขตสิทธิของเจ้าของทรัพย์สิน' },
      { ref: 'ประมวลกฎหมายแพ่งและพาณิชย์ มาตรา 1350', note: 'ทางจำเป็นผ่านที่ดินผู้อื่น' },
      { ref: 'ประมวลกฎหมายแพ่งและพาณิชย์ มาตรา 1382', note: 'การได้กรรมสิทธิ์โดยการครอบครองปรปักษ์ (โดยสงบ เปิดเผย ติดต่อกัน 10 ปี)' },
      { ref: 'ประมวลกฎหมายอาญา มาตรา 362–365', note: 'ความผิดฐานบุกรุกเคหสถาน สถานที่ หรือที่ดิน' },
      { ref: 'ประมวลกฎหมายที่ดิน และพระราชบัญญัติให้ใช้ประมวลกฎหมายที่ดิน พ.ศ. 2497', note: 'หลักเกณฑ์เกี่ยวกับสิทธิในที่ดินและหนังสือแสดงสิทธิ' },
    ],
    en: [
      { ref: 'Civil and Commercial Code, Section 1336', note: 'Scope of ownership rights' },
      { ref: 'Civil and Commercial Code, Section 1350', note: 'Right of way of necessity over neighbouring land' },
      { ref: 'Civil and Commercial Code, Section 1382', note: 'Acquisition of ownership by adverse possession (peaceful, open and continuous for 10 years)' },
      { ref: 'Criminal Code, Sections 362–365', note: 'Offences of trespass onto premises or land' },
      { ref: 'Land Code and Land Code Promulgation Act B.E. 2497 (1954)', note: 'Rules on land rights and title documents' },
    ],
  },
  administrative: {
    th: [
      { ref: 'พระราชบัญญัติจัดตั้งศาลปกครองและวิธีพิจารณาคดีปกครอง พ.ศ. 2542 มาตรา 9', note: 'เขตอำนาจของศาลปกครอง' },
      { ref: 'พระราชบัญญัติจัดตั้งศาลปกครองและวิธีพิจารณาคดีปกครอง พ.ศ. 2542 มาตรา 49', note: 'ระยะเวลาการฟ้องคดีปกครองโดยทั่วไป (90 วันนับแต่รู้หรือควรรู้เหตุ)' },
      { ref: 'พระราชบัญญัติวิธีปฏิบัติราชการทางปกครอง พ.ศ. 2539 มาตรา 30', note: 'ระยะเวลาอุทธรณ์คำสั่งทางปกครองต่อผู้มีอำนาจ (15 วัน)' },
    ],
    en: [
      { ref: 'Act on Establishment of Administrative Courts and Administrative Court Procedure B.E. 2542 (1999), Section 9', note: 'Jurisdiction of the Administrative Court' },
      { ref: 'Act on Establishment of Administrative Courts and Administrative Court Procedure B.E. 2542 (1999), Section 49', note: 'General 90-day time limit to file an administrative case' },
      { ref: 'Administrative Procedure Act B.E. 2539 (1996), Section 30', note: '15-day period to appeal an administrative order' },
    ],
  },
  cheque: {
    th: [
      { ref: 'พระราชบัญญัติว่าด้วยความผิดอันเกิดจากการใช้เช็ค พ.ศ. 2534 มาตรา 4', note: 'ความผิดเมื่อผู้ออกเช็คออกเช็คโดยเจตนาไม่ให้มีการใช้เงินตามเช็ค' },
      { ref: 'ประมวลกฎหมายอาญา มาตรา 341', note: 'ความผิดฐานฉ้อโกง ในกรณีที่มีเจตนาทุจริตตั้งแต่ต้น' },
      { ref: 'ประมวลกฎหมายวิธีพิจารณาความแพ่ง มาตรา 172', note: 'การฟ้องเรียกเงินตามเช็คทางแพ่ง' },
    ],
    en: [
      { ref: 'Cheque Offences Act B.E. 2534 (1991), Section 4', note: 'Offence of issuing a cheque without intending that it be paid' },
      { ref: 'Criminal Code, Section 341', note: 'Fraud, where dishonest intent existed from the outset' },
      { ref: 'Civil Procedure Code, Section 172', note: 'Civil claim for payment of the cheque amount' },
    ],
  },
  'anti-corruption': {
    th: [
      { ref: 'ประมวลกฎหมายอาญา มาตรา 147, 148 และ 157', note: 'ความผิดของเจ้าพนักงานเกี่ยวกับการทุจริต การรับทรัพย์ และการปฏิบัติหน้าที่มิชอบ' },
      { ref: 'พระราชบัญญัติประกอบรัฐธรรมนูญว่าด้วยการป้องกันและปราบปรามการทุจริต พ.ศ. 2561', note: 'กลไกการตรวจสอบทรัพย์สินและจริยธรรมของผู้ดำรงตำแหน่งทางการเมืองและเจ้าพนักงานของรัฐ' },
      { ref: 'พระราชบัญญัติประกอบรัฐธรรมนูญว่าด้วยวิธีพิจารณาคดีอาญาของผู้ดำรงตำแหน่งทางการเมือง พ.ศ. 2560', note: 'กระบวนการพิจารณาคดีอาญาของผู้ดำรงตำแหน่งทางการเมือง' },
    ],
    en: [
      { ref: 'Criminal Code, Sections 147, 148 and 157', note: 'Offences by public officials involving corruption, receiving property and misconduct in office' },
      { ref: 'Organic Act on Anti-Corruption B.E. 2561 (2018)', note: 'Asset declaration and integrity framework for public officials' },
      { ref: 'Organic Act on Criminal Procedure for Holders of Political Positions B.E. 2560 (2017)', note: 'Procedure for criminal cases against political office-holders' },
    ],
  },
  business: {
    th: [
      { ref: 'ประมวลกฎหมายแพ่งและพาณิชย์ มาตรา 194', note: 'มูลเหตุแห่งหนี้ตามประมวลกฎหมายแพ่งและพาณิชย์' },
      { ref: 'ประมวลกฎหมายแพ่งและพาณิชย์ มาตรา 420', note: 'ความรับผิดฐานละเมิดสำหรับความเสียหายที่เกิดจากการดำเนินธุรกิจ' },
      { ref: 'ประมวลกฎหมายแพ่งและพาณิชย์ มาตรา 453 และ 587', note: 'สัญญาซื้อขายและสัญญาจ้างทำของ' },
    ],
    en: [
      { ref: 'Civil and Commercial Code, Section 194', note: 'Sources of obligations under Thai civil law' },
      { ref: 'Civil and Commercial Code, Section 420', note: 'Tort liability for business-related damage' },
      { ref: 'Civil and Commercial Code, Sections 453 and 587', note: 'Sale and hire-of-work contracts' },
    ],
  },
  labor: {
    th: [
      { ref: 'พระราชบัญญัติคุ้มครองแรงงาน พ.ศ. 2541 มาตรา 118', note: 'สิทธิได้รับค่าชดเชยเมื่อนายจ้างเลิกจ้างลูกจ้าง' },
      { ref: 'พระราชบัญญัติแรงงานสัมพันธ์ พ.ศ. 2518', note: 'ข้อเรียกร้อง ข้อพิพาทแรงงาน และการเจรจาระหว่างนายจ้างกับลูกจ้าง' },
      { ref: 'พระราชบัญญัติจัดตั้งศาลแรงงานและวิธีพิจารณาคดีแรงงาน พ.ศ. 2522', note: 'เขตอำนาจและกระบวนการพิจารณาคดีแรงงาน' },
    ],
    en: [
      { ref: 'Labour Protection Act B.E. 2541 (1998), Section 118', note: 'Right to severance pay on termination of employment' },
      { ref: 'Labour Relations Act B.E. 2518 (1975)', note: 'Demands, labour disputes and employer-employee negotiation' },
      { ref: 'Act on Establishment of Labour Courts and Labour Court Procedure B.E. 2522 (1979)', note: 'Jurisdiction and procedure of the Labour Court' },
    ],
  },
  tax: {
    th: [
      { ref: 'ประมวลรัษฎากร มาตรา 40', note: 'ประเภทของเงินได้พึงประเมินที่ต้องเสียภาษีเงินได้' },
      { ref: 'ประมวลรัษฎากร มาตรา 19', note: 'หน้าที่และกำหนดเวลาการยื่นรายการภาษีเงินได้' },
      { ref: 'ประมวลรัษฎากร มาตรา 39', note: 'การอุทธรณ์การประเมินภาษีต่อคณะกรรมการพิจารณาอุทธรณ์' },
    ],
    en: [
      { ref: 'Revenue Code, Section 40', note: 'Classes of assessable income for personal income tax' },
      { ref: 'Revenue Code, Section 19', note: 'Duty and deadline for filing income tax returns' },
      { ref: 'Revenue Code, Section 39', note: 'Appeal against a tax assessment to the Tax Appeal Committee' },
    ],
  },
  'visa-foreign-documents': {
    th: [
      { ref: 'พระราชบัญญัติคนเข้าเมือง พ.ศ. 2522 มาตรา 38', note: 'หน้าที่ของเจ้าบ้านในการแจ้งที่พักอาศัยของคนต่างด้าวต่อพนักงานเจ้าหน้าที่' },
      { ref: 'ประมวลกฎหมายแพ่งและพาณิชย์ มาตรา 797–806', note: 'สัญญาตัวแทนและขอบเขตอำนาจของหนังสือมอบอำนาจ' },
      { ref: 'อนุสัญญากรุงเฮกว่าด้วยการรับรองเอกสารสาธารณะต่างประเทศ (Apostille Convention)', note: 'การรับรองเอกสารสาธารณะข้ามประเทศสำหรับรัฐภาคี สำหรับรัฐที่ไม่ใช่ภาคีให้ใช้การรับรองโดยสถานกงสุล' },
    ],
    en: [
      { ref: 'Immigration Act B.E. 2522 (1979), Section 38', note: 'Householder duty to report a foreign national’s residence to immigration officers' },
      { ref: 'Civil and Commercial Code, Sections 797–806', note: 'Agency and the scope of authority under a power of attorney' },
      { ref: 'Hague Apostille Convention', note: 'Authentication of public documents between member states (otherwise consular legalisation applies)' },
    ],
  },
  contracts: {
    th: [
      { ref: 'ประมวลกฎหมายแพ่งและพาณิชย์ มาตรา 453', note: 'สัญญาซื้อขายและหน้าที่ของคู่สัญญา' },
      { ref: 'ประมวลกฎหมายแพ่งและพาณิชย์ มาตรา 537 และ 587', note: 'สัญญาเช่าทรัพย์และสัญญาจ้างทำของ' },
      { ref: 'ประมวลกฎหมายแพ่งและพาณิชย์ มาตรา 680', note: 'สัญญาค้ำประกัน' },
      { ref: 'ประมวลกฎหมายแพ่งและพาณิชย์ มาตรา 1656', note: 'แบบของพินัยกรรม' },
    ],
    en: [
      { ref: 'Civil and Commercial Code, Section 453', note: 'Sale contracts and the duties of the parties' },
      { ref: 'Civil and Commercial Code, Sections 537 and 587', note: 'Hire of property and hire of work' },
      { ref: 'Civil and Commercial Code, Section 680', note: 'Suretyship (guarantee) contracts' },
      { ref: 'Civil and Commercial Code, Section 1656', note: 'Form requirements for wills' },
    ],
  },
  appeal: {
    th: [
      { ref: 'ประมวลกฎหมายวิธีพิจารณาความแพ่ง มาตรา 223 และ 247', note: 'การอุทธรณ์และฎีกาคำพิพากษาหรือคำสั่งในคดีแพ่ง' },
      { ref: 'ประมวลกฎหมายวิธีพิจารณาความอาญา มาตรา 193 และ 216', note: 'การอุทธรณ์และฎีกาในคดีอาญา' },
    ],
    en: [
      { ref: 'Civil Procedure Code, Sections 223 and 247', note: 'Appeals and further appeals (dika) in civil cases' },
      { ref: 'Criminal Procedure Code, Sections 193 and 216', note: 'Appeals and further appeals in criminal cases' },
    ],
  },
}

/** Category-level references shown on article pages. */
export const articleCategoryLegalBasis: Partial<Record<ArticleCategoryKey, LocalizedLegalBasis>> = {
  civil: serviceLegalBasis.civil,
  criminal: serviceLegalBasis.criminal,
  family: serviceLegalBasis.family,
  inheritance: serviceLegalBasis.inheritance,
  land: serviceLegalBasis.land,
  cheque: serviceLegalBasis.cheque,
  contracts: serviceLegalBasis.contracts,
  labor: serviceLegalBasis.labor,
  'lawyer-guide': {
    th: [
      { ref: 'พ.ร.บ.ทนายความ พ.ศ. 2528 มาตรา 27 และ 51', note: 'อำนาจหน้าที่ของคณะกรรมการสภาทนายความในการออกข้อบังคับมรรยาท และหน้าที่ของทนายความในการปฏิบัติตามข้อบังคับมรรยาททนายความ' },
      { ref: 'ประมวลกฎหมายแพ่งและพาณิชย์ มาตรา 150', note: 'นิติกรรมที่มีวัตถุประสงค์ขัดต่อความสงบเรียบร้อยหรือศีลธรรมอันดีของประชาชนเป็นโมฆะ' },
      { ref: 'ประมวลกฎหมายแพ่งและพาณิชย์ มาตรา 587 และ 797', note: 'สัญญาจ้างทำของและสัญญาตัวแทนซึ่งเกี่ยวกับขอบเขตการทำงานของทนายความ' },
      { ref: 'ประมวลกฎหมายวิธีพิจารณาความแพ่ง มาตรา 60', note: 'การตั้งแต่งทนายความให้ว่าความและดำเนินกระบวนพิจารณาแทนคู่ความ' },
    ],
    en: [
      { ref: 'Lawyers Act B.E. 2528 (1985), Sections 27 and 51', note: 'Powers of the Lawyers Council board to issue ethics regulations and a lawyer’s duty to comply with them' },
      { ref: 'Civil and Commercial Code, Section 150', note: 'A juristic act contrary to public order or good morals is void' },
      { ref: 'Civil and Commercial Code, Sections 587 and 797', note: 'Hire-of-work and agency contracts, relevant to the scope of a lawyer’s engagement' },
      { ref: 'Civil Procedure Code, Section 60', note: 'Appointment of a lawyer to conduct proceedings on behalf of a party' },
    ],
  },
}
