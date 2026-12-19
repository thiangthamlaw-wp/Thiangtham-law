import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Legal Knowledge & Articles',
  description:
    'Practical guides and articles on Thai law: divorce, civil litigation, criminal bail, inheritance, land, cheques, contracts, and employment, with statutory references.',
  alternates: {
    canonical: 'https://www.thiangthamlaw.com/en/articles',
    languages: {
      'th-TH': 'https://www.thiangthamlaw.com/th/articles',
      'en-US': 'https://www.thiangthamlaw.com/en/articles',
    },
  },
}

export default function EnglishArticlesLayout({ children }: { children: ReactNode }) {
  return children
}
