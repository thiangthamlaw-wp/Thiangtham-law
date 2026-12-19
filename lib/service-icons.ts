import {
  Calculator,
  Globe,
  Scale,
  ShieldCheck,
  Users,
  Briefcase,
  HardHat,
  FileText,
  Landmark,
  Map,
  Receipt,
  type LucideIcon,
} from 'lucide-react'

export const serviceIcons = {
  scale: Scale,
  shield: ShieldCheck,
  users: Users,
  briefcase: Briefcase,
  'hard-hat': HardHat,
  'file-text': FileText,
  landmark: Landmark,
  map: Map,
  receipt: Receipt,
  calculator: Calculator,
  globe: Globe,
} as const satisfies Record<string, LucideIcon>

export type ServiceIconKey = keyof typeof serviceIcons

export const fallbackServiceIcon: LucideIcon = Scale

export function getServiceIcon(key: string): LucideIcon {
  return serviceIcons[key as ServiceIconKey] ?? fallbackServiceIcon
}
