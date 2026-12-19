import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ArticleCard } from '@/components/article-card'
import { CTASection } from '@/components/cta-section'
import { Container } from '@/components/container'
import { FAQAccordion } from '@/components/faq-accordion'
import { HeroSection } from '@/components/hero-section'
import { SectionHeading } from '@/components/section-heading'
import { ServiceCard } from '@/components/service-card'
import { englishLegalArticles } from '@/lib/data/articles-en'
import { englishHomeFaqs } from '@/lib/data/faqs-en'
import { englishLegalServices } from '@/lib/data/services-en'

export const metadata: Metadata = {
  title: 'English Speaking Lawyer in Thailand | Tiangtham Law Office (19+ Years)',
  description:
    'Licensed Thai attorneys providing English-language legal services nationwide. Specialized in civil litigation, criminal defense, foreign property, inheritance & probate, and divorce in Thailand.',
  alternates: {
    canonical: 'https://www.thiangthamlaw.com/en',
  },
}

const servicePreviewSlugs = ['contracts', 'business', 'tax', 'visa-foreign-documents', 'labor'] as const

const casePreviewItems = [
  {
    title: 'Civil Cases',
    description: 'Contract disputes, debt recovery, damages, and other civil claims',
  },
  {
    title: 'Criminal Cases',
    description: 'Investigation, complaints, defenses, and criminal procedure',
  },
  {
    title: 'Family Cases',
    description: 'Divorce, child custody, maintenance, and family property matters',
  },
  {
    title: 'Inheritance Cases',
    description: 'Estate administration, wills, heir rights, and estate division',
  },
  {
    title: 'Land Cases',
    description: 'Boundaries, possession, trespass, and ownership disputes',
  },
  {
    title: 'Cheque Cases',
    description: 'Dishonored cheques, debt recovery, and supporting documents',
  },
] as const

const trustIndicators = [
  {
    title: 'Established in 2007',
    description: 'An office with a steady practice and a clear way of working',
  },
  {
    title: 'More than 19 years of experience',
    description: 'Longstanding legal practice used to assess each matter carefully',
  },
  {
    title: 'Lawyers and consultants working as a team',
    description: 'Different roles working together to manage facts and documents',
  },
  {
    title: 'Nationwide representation',
    description: 'Consultation and case support depending on the matter and location',
  },
  {
    title: 'Client confidentiality',
    description: 'Information and documents are handled with professional care',
  },
] as const

const processSteps = [
  {
    title: 'Contact the office',
    description: 'Reach us by phone, Line, or email',
  },
  {
    title: 'Share the basic facts',
    description: 'Summarize the events, parties, and documents you already have',
  },
  {
    title: 'Review documents and evaluate the issue',
    description: 'We assess the facts, records, and relevant legal questions',
  },
  {
    title: 'Plan the work',
    description: 'We define the scope, next steps, and documents still needed',
  },
  {
    title: 'Proceed under the legal process',
    description: 'Work moves forward according to the agreed legal pathway',
  },
] as const

const whyPoints = [
  'Fact and evidence analysis',
  'Careful document review',
  'Clear communication of each step',
  'Strict client confidentiality',
  'No exaggerated outcome promises',
] as const

const servicePreviewItems = englishLegalServices.filter((service) =>
  servicePreviewSlugs.includes(service.slug as (typeof servicePreviewSlugs)[number]),
)

export default function EnglishHomePage() {
  return (
    <main className="overflow-x-hidden">
      <HeroSection />

      <section className="py-16 md:py-20">
        <Container>
          <SectionHeading
            title="What visitors can understand right away"
            description="The key facts that help people recognize the office and how it works before they make contact."
          />
          <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
            {trustIndicators.map((item) => (
              <article key={item.title} className="border-t border-gold/50 pt-4">
                <h2 className="font-serif text-lg font-bold leading-snug text-primary">{item.title}</h2>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-secondary/25 py-16 md:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
            <div>
              <SectionHeading
                title="Core legal services"
                description="Non-litigation work that helps prepare agreements, records, and legal documents before a dispute begins."
              />
              <div className="mt-8 border-t border-border pt-6">
                <p className="text-sm font-semibold text-primary">
                  Common reasons people contact the office:
                </p>
                <ul className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
                  {[
                    'Review drafts before signing',
                    'Prepare business, tax, and foreign document work',
                    'Get an initial legal pathway before taking action',
                  ].map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-[0.65rem] size-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="pt-6">
                  <Link
                    href="/en/services"
                    className="inline-flex items-center gap-2 rounded-sm text-sm font-bold text-primary transition-colors hover:text-gold-ink"
                  >
                    View all services
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {servicePreviewItems.map((service) => (
                <ServiceCard key={service.slug} service={service} locale="en" />
              ))}
              <Link
                href="/en/services"
                className="group flex h-full min-h-[210px] flex-col justify-between rounded-xl border border-dashed border-gold/50 bg-secondary/25 p-6 transition-colors hover:border-gold hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:p-7"
              >
                <span className="font-serif text-2xl font-bold leading-snug text-primary transition-colors group-hover:text-gold-ink">
                  View all services
                </span>
                <span className="mt-6 inline-flex items-center gap-2 border-t border-border pt-4 text-xs font-bold uppercase tracking-wider text-primary">
                  Open services page
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
            <div>
              <SectionHeading
                title="Case categories handled by the office"
                description="A quick overview of the dispute and court-case categories that clients often ask about."
              />
              <div className="mt-8 border-t border-border pt-6">
                <p className="max-w-md text-sm leading-7 text-muted-foreground">
                  If your matter is already in dispute, prepare the facts, documents, and timeline first.
                  That makes the initial assessment more accurate.
                </p>
                <Link
                  href="/en/case-studies"
                  className="mt-6 inline-flex items-center gap-2 rounded-sm text-sm font-bold text-primary transition-colors hover:text-gold-ink"
                >
                  View case approach
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="grid gap-x-8 sm:grid-cols-2">
              {casePreviewItems.map((item) => (
                <article key={item.title} className="border-t border-border py-5">
                  <h2 className="font-serif text-xl font-bold text-primary">{item.title}</h2>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-primary py-16 text-primary-foreground md:py-20">
        <Container>
          <SectionHeading
            light
            title="Why clients choose this office"
            description="The tone is measured and practical, with emphasis on facts, documents, and process rather than promotion."
          />
          <div className="mt-10 grid gap-x-8 gap-y-4 border-t border-white/15 pt-6 md:grid-cols-2 lg:grid-cols-5">
            {whyPoints.map((point) => (
              <div key={point} className="flex gap-3">
                <span className="mt-[0.65rem] size-1.5 shrink-0 rounded-full bg-gold-on-dark" aria-hidden="true" />
                <p className="text-sm font-medium leading-7 text-primary-foreground/90">{point}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-secondary/25 py-16 md:py-20">
        <Container>
          <SectionHeading
            title="Work process"
            description="A clear sequence that helps clients understand how the office works from first contact onward."
          />
          <ol className="mt-10 grid gap-x-8 gap-y-8 border-t border-border pt-8 md:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step, index) => (
              <li key={step.title}>
                <span className="font-serif text-2xl font-bold text-gold-ink" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h2 className="mt-2 font-serif text-xl font-bold leading-snug text-primary">{step.title}</h2>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{step.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              title="Latest articles"
              description="Short reads that help visitors prepare before they contact the office."
            />
            <Link
              href="/en/articles"
              className="inline-flex items-center gap-2 rounded-sm text-sm font-bold text-primary transition-colors hover:text-gold-ink"
            >
              View all articles
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {englishLegalArticles.slice(0, 3).map((article) => (
              <ArticleCard key={article.slug} article={article} locale="en" />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-primary py-16 text-primary-foreground md:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <SectionHeading
                light
                title="Frequently asked questions"
                description="Basic questions that help clients prepare the right information before their first discussion."
              />
              <div className="mt-8 max-w-md border-t border-white/15 pt-6">
                <p className="text-sm leading-7 text-primary-foreground/85">
                  If you are unsure where to start, call or send a Line message first.
                </p>
                <Link
                  href="/en/contact"
                  className="mt-6 inline-flex items-center gap-2 rounded-sm text-sm font-bold text-gold-on-dark transition-colors hover:text-white"
                >
                  Contact the office
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div>
              <FAQAccordion items={englishHomeFaqs} />
            </div>
          </div>
        </Container>
      </section>

      <CTASection
        title="Need the office to review your matter?"
        description="Call, Line, or send the initial details and the team will review the information first."
      />
    </main>
  )
}
