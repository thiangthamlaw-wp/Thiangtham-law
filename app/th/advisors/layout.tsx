import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'ที่ปรึกษากฎหมาย',
  description:
    'ที่ปรึกษาของสำนักกฎหมายเที่ยงธรรมทนายความ ผู้สนับสนุนการวิเคราะห์ประเด็นและการวางแนวทางในเรื่องที่ต้องใช้ความรู้เฉพาะด้าน',
  alternates: {
    canonical: 'https://www.thiangthamlaw.com/th/advisors',
    languages: {
      'th-TH': 'https://www.thiangthamlaw.com/th/advisors',
      'en-US': 'https://www.thiangthamlaw.com/en/team',
    },
  },
}

export default function AdvisorsLayout({ children }: { children: ReactNode }) {
  return children
}
