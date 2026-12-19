import {
  CircleHelp,
  ClipboardCheck,
  FileText,
  Landmark,
  MapPin,
  Scale,
  ShieldCheck,
  UsersRound,
  type LucideIcon,
} from 'lucide-react'

export type CaseCategoryValue =
  | 'civil'
  | 'criminal'
  | 'family'
  | 'inheritance'
  | 'contract'
  | 'land'
  | 'other'

export type CaseCategoryOption = {
  value: CaseCategoryValue
  th: string
  en: string
  icon: LucideIcon
  color: string
  bg: string
}

/** Single source of truth for case-type icons, tints, and labels across forms and FAQs. */
export const caseCategories: readonly CaseCategoryOption[] = [
  { value: 'civil', th: 'คดีแพ่งและพาณิชย์', en: 'Civil & Commercial', icon: Scale, color: 'text-blue', bg: 'bg-blue/10' },
  { value: 'criminal', th: 'คดีอาญา', en: 'Criminal Defense', icon: ShieldCheck, color: 'text-navy', bg: 'bg-navy/10' },
  { value: 'family', th: 'คดีครอบครัว', en: 'Family Law', icon: UsersRound, color: 'text-jade', bg: 'bg-jade/10' },
  { value: 'inheritance', th: 'คดีมรดก', en: 'Inheritance Law', icon: Landmark, color: 'text-gold-ink', bg: 'bg-gold/10' },
  { value: 'contract', th: 'สัญญาและธุรกิจ', en: 'Contracts & Business', icon: FileText, color: 'text-gold-ink', bg: 'bg-gold/10' },
  { value: 'land', th: 'คดีที่ดิน', en: 'Land Disputes', icon: MapPin, color: 'text-gold-ink', bg: 'bg-gold/10' },
  { value: 'other', th: 'เรื่องอื่น ๆ', en: 'Other Matters', icon: CircleHelp, color: 'text-primary', bg: 'bg-secondary' },
] as const

export type FaqCategory =
  | 'civil'
  | 'criminal'
  | 'family'
  | 'inheritance'
  | 'contract'
  | 'cheque'
  | 'land'
  | 'general'
  | 'process'

export const faqCategoryIcons: Record<
  FaqCategory,
  { icon: LucideIcon; color: string; bg: string }
> = {
  civil: { icon: Scale, color: 'text-blue', bg: 'bg-blue/10' },
  criminal: { icon: ShieldCheck, color: 'text-navy', bg: 'bg-navy/10' },
  family: { icon: UsersRound, color: 'text-jade', bg: 'bg-jade/10' },
  inheritance: { icon: Landmark, color: 'text-gold-ink', bg: 'bg-gold/10' },
  contract: { icon: FileText, color: 'text-gold-ink', bg: 'bg-gold/10' },
  cheque: { icon: FileText, color: 'text-blue', bg: 'bg-blue/10' },
  land: { icon: MapPin, color: 'text-jade', bg: 'bg-jade/10' },
  general: { icon: CircleHelp, color: 'text-primary', bg: 'bg-secondary' },
  process: { icon: ClipboardCheck, color: 'text-jade', bg: 'bg-jade/10' },
}
