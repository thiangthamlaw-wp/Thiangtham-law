import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'ทนายความและทีมกฎหมาย',
  description:
    'ทำความรู้จักทีมทนายความของสำนักกฎหมายเที่ยงธรรมทนายความ นำโดยนายเกษม ฉิมพลี ประสบการณ์กว่า 19 ปี ดูแลคดีแพ่ง อาญา ครอบครัว มรดก และที่ดินทั่วราชอาณาจักร',
  alternates: {
    canonical: 'https://www.thiangthamlaw.com/th/lawyers',
    languages: {
      'th-TH': 'https://www.thiangthamlaw.com/th/lawyers',
      'en-US': 'https://www.thiangthamlaw.com/en/team',
    },
  },
}

export default function LawyersLayout({ children }: { children: ReactNode }) {
  return children
}
