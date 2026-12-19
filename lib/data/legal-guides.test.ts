import { describe, expect, it } from 'vitest'
import { legalArticles } from '@/lib/data/articles'
import { englishLegalArticles } from '@/lib/data/articles-en'
import {
  legalGuideSlugs,
  legalGuides,
  legalKnowledgeRouteSlugs,
} from '@/lib/data/legal-guides'
import { articleMenuGroups } from '@/lib/data/navigation'

describe('legal guides', () => {
  it('has complete bilingual content for every guide', () => {
    for (const guide of legalGuides) {
      for (const locale of ['th', 'en'] as const) {
        const content = guide.content[locale]
        expect(content.title.length).toBeGreaterThan(3)
        expect(content.metaTitle.length).toBeGreaterThan(10)
        expect(content.metaDescription.length).toBeGreaterThan(40)
        expect(content.quickAnswer.length).toBeGreaterThan(80)
        expect(content.steps.length).toBeGreaterThanOrEqual(4)
        expect(content.documentGroups.length).toBeGreaterThanOrEqual(3)
        expect(content.sections.length).toBeGreaterThanOrEqual(3)
        expect(content.faqs.length).toBeGreaterThanOrEqual(4)
      }
      expect(guide.statutes.length).toBeGreaterThanOrEqual(4)
      expect(guide.relatedServices.length).toBeGreaterThanOrEqual(2)
      for (const statute of guide.statutes) {
        expect(statute.url.startsWith('https://deka.in.th/laws/')).toBe(true)
        expect(statute.section).toMatch(/^มาตรา/)
        expect(statute.summary.length).toBeGreaterThan(30)
        expect(statute.summaryEn.length).toBeGreaterThan(30)
        for (const item of statute.coCited ?? []) {
          expect(item.url.startsWith('https://deka.in.th/laws/')).toBe(true)
          expect(item.count).toBeGreaterThan(0)
        }
        for (const caseRef of statute.cases ?? []) {
          expect(caseRef.url.startsWith('https://deka.in.th/deka/')).toBe(true)
        }
      }
    }
  })

  it('covers the four public-guide topics with dedicated routes', () => {
    for (const slug of ['hiring-lawyer', 'contracts', 'cheque', 'labor']) {
      expect(legalGuideSlugs).toContain(slug)
      expect(legalKnowledgeRouteSlugs).toContain(slug)
    }
  })

  it('includes the Lawyers Act section 27 with its co-cited provisions', () => {
    const guide = legalGuides.find((item) => item.slug === 'hiring-lawyer')
    const section27 = guide?.statutes.find(
      (statute) => statute.section === 'มาตรา 27' && statute.lawShort.includes('ทนายความ'),
    )
    const refs = section27?.coCited?.map((item) => `${item.ref} ${item.lawShort}`) ?? []
    expect(refs.some((ref) => ref.startsWith('มาตรา 150'))).toBe(true)
    expect(refs.some((ref) => ref.startsWith('มาตรา 51'))).toBe(true)
    expect(refs.some((ref) => ref.startsWith('มาตรา 52'))).toBe(true)
  })

  it('includes the Labour Protection Act section 27 (rest breaks)', () => {
    const guide = legalGuides.find((item) => item.slug === 'labor')
    const section27 = guide?.statutes.find(
      (statute) =>
        statute.section === 'มาตรา 27' && statute.lawShort.includes('คุ้มครองแรงงาน'),
    )
    expect(section27).toBeDefined()
    expect(section27?.summary).toContain('หนึ่งชั่วโมง')
  })

  it('has at least one Thai and one English article for every guide category', () => {
    for (const guide of legalGuides) {
      expect(legalArticles.some((article) => article.categoryKey === guide.articleCategoryKey)).toBe(true)
      expect(
        englishLegalArticles.some((article) => article.categoryKey === guide.articleCategoryKey),
      ).toBe(true)
    }
  })

  it('links every header menu item to a dedicated knowledge page, not the article listing', () => {
    const links = articleMenuGroups.flatMap((group) => group.links)
    for (const href of [
      '/legal-knowledge/hiring-lawyer',
      '/legal-knowledge/contracts',
      '/legal-knowledge/cheque',
      '/legal-knowledge/labor',
    ]) {
      expect(links.some((link) => link.href === href)).toBe(true)
    }
    for (const link of links) {
      expect(link.href.startsWith('/articles?category=')).toBe(false)
      if (link.href.startsWith('/legal-knowledge/')) {
        const slug = link.href.replace('/legal-knowledge/', '')
        expect(legalKnowledgeRouteSlugs).toContain(slug)
      }
    }
  })
})
