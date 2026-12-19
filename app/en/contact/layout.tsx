import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact Thiangtham Law Office by phone, LINE, email, or appointment. Located in Det Udom, Ubon Ratchathani, serving clients nationwide.',
  alternates: {
    canonical: 'https://www.thiangthamlaw.com/en/contact',
    languages: {
      'th-TH': 'https://www.thiangthamlaw.com/th/contact',
      'en-US': 'https://www.thiangthamlaw.com/en/contact',
    },
  },
}

export default function EnglishContactLayout({ children }: { children: ReactNode }) {
  return children
}
