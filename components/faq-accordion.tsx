'use client'

import { useId, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import type { FaqCategory } from '@/lib/data/case-categories'
import { cn } from '@/lib/utils'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

interface FAQItemProps {
  q: string
  a: string
  category?: FaqCategory
  isOpen: boolean
  onClick: () => void
}

function FAQItem({ q, a, isOpen, onClick }: FAQItemProps) {
  const contentRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const uid = useId().replace(/:/g, '')
  const buttonId = `faq-button-${uid}`
  const panelId = `faq-panel-${uid}`

  useGSAP(() => {
    const content = contentRef.current
    const inner = innerRef.current
    if (!content || !inner) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      gsap.set(content, { height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 })
      gsap.set(inner, { y: 0, opacity: 1 })
      return
    }

    if (isOpen) {
      gsap.to(content, {
        height: 'auto',
        duration: 0.4,
        ease: 'power3.out',
        opacity: 1,
      })
      gsap.fromTo(
        inner,
        { y: -8, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.35, delay: 0.08, ease: 'power2.out' },
      )
    } else {
      gsap.to(content, {
        height: 0,
        duration: 0.32,
        ease: 'power3.inOut',
        opacity: 0,
      })
    }
  }, [isOpen])

  return (
    <div className={cn('border-b border-border last:border-0')}>
      <button
        type="button"
        id={buttonId}
        onClick={onClick}
        className="flex w-full items-center gap-4 rounded-md px-5 py-5 text-left transition-colors hover:bg-secondary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:px-6"
        aria-expanded={isOpen}
        aria-controls={panelId}
      >
        <span
          className={cn(
            'flex-1 font-serif text-lg font-bold leading-snug transition-colors',
            isOpen ? 'text-primary' : 'text-primary/85',
          )}
        >
          {q}
        </span>

        <span
          className={cn(
            'flex size-8 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,border-color,color] duration-200',
            isOpen
              ? 'rotate-180 border-primary bg-primary text-white'
              : 'border-border bg-card text-muted-foreground',
          )}
          aria-hidden="true"
        >
          <ChevronDown className="size-4" aria-hidden="true" />
        </span>
      </button>

      <div
        ref={contentRef}
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className="h-0 overflow-hidden opacity-0"
      >
        <div ref={innerRef} className="px-5 pb-6 text-base leading-relaxed text-muted-foreground sm:px-6 sm:pl-6">
          <div className="max-w-[68ch]">{a}</div>
        </div>
      </div>
    </div>
  )
}

export function FAQAccordion({
  items,
}: {
  items: { q: string; a: string; category?: FaqCategory }[]
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-card">
      {items.map((item, i) => (
        <FAQItem
          key={item.q}
          q={item.q}
          a={item.a}
          category={item.category}
          isOpen={openIndex === i}
          onClick={() => setOpenIndex(openIndex === i ? null : i)}
        />
      ))}
    </div>
  )
}
