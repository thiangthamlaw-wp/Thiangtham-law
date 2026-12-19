import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ArticleCard } from '@/components/article-card'
import { Container } from '@/components/container'
import { CTASection } from '@/components/cta-section'
import { LegalGuidesDirectory } from '@/components/legal-guides-directory'
import { PageHero } from '@/components/page-hero'
import { englishLegalArticles } from '@/lib/data/articles-en'

export const metadata: Metadata = {
  title: 'Legal Knowledge',
  description: 'General legal information and practical guides for preparing documents and understanding legal procedures.',
  alternates: {
    canonical: 'https://www.thiangthamlaw.com/en/legal-knowledge',
    languages: {
      'th-TH': 'https://www.thiangthamlaw.com/th/legal-knowledge',
      'en-US': 'https://www.thiangthamlaw.com/en/legal-knowledge',
    },
  },
}

export default function EnglishLegalKnowledgePage() {
  return (
    <main>
      <PageHero
        title="Legal Knowledge"
        description="General legal articles and practical guides to help you prepare documents, understand procedures, and ask focused questions before obtaining advice."
        crumbs={[{ href: '/en', label: 'Home' }, { label: 'Legal Knowledge' }]}
      />
      <LegalGuidesDirectory locale="en" />

      <section className="border-t border-border py-14 md:py-20">
        <Container>
          <div className="mb-12 rounded-2xl border border-gold/30 bg-secondary/50 p-6 md:p-8">
            <h2 className="font-serif text-2xl font-bold text-primary">Thai Statutes Database & Official Government Sources</h2>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-muted-foreground">
              Looking for the text of Thai statutes, key sections, and links to the official websites of Thai government agencies?
              The statutory database is maintained in Thai on the Legal Knowledge page.
            </p>
            <Link
              href="/th/legal-knowledge#statutes"
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              Open the Statutes Database (Thai)
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {englishLegalArticles.slice(0, 6).map((article) => (
              <ArticleCard key={article.slug} article={article} locale="en" />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/en/articles"
              className="inline-flex items-center gap-2 rounded-lg border border-primary px-5 py-3 text-sm font-bold text-primary transition hover:bg-primary hover:text-white"
            >
              View All Articles
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>
      <CTASection title="Do You Have a Question About Your Actual Situation?" />
    </main>
  )
}
