import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Service Process',
  description:
    'How Thiangtham Law Office works with clients: initial contact, fact review, document assessment, legal strategy, and action under the agreed scope.',
  alternates: {
    canonical: 'https://www.thiangthamlaw.com/en/process',
    languages: {
      'th-TH': 'https://www.thiangthamlaw.com/th/process',
      'en-US': 'https://www.thiangthamlaw.com/en/process',
    },
  },
}

export default function EnglishProcessLayout({ children }: { children: ReactNode }) {
  return children
}
