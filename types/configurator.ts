import type { Product } from './catalog'
import type { ComputerModel } from './model'

export interface Dispatch {
  batch: string
  ships: string
}

export interface HardwareOption {
  label: string
  price: number
  listed?: number
  details?: string[]
  spaceAfterDetails?: boolean
  preview?: string
  image?: string
  colors?: string[]
  selected?: boolean
  soldOut?: boolean
  preorder?: boolean
  calendar?: string
}

export interface LaptopVariant {
  choices: Record<string, string>
  amount: number
  soldOut?: boolean
  discount?: string
  dispatch?: Dispatch
  hapticDispatch?: Dispatch
  threePieceCalendar?: string
}

export interface PricedOption extends HardwareOption {
  difference: number
  fullPrice?: number
  discount?: string
  dispatch?: Dispatch
  unavailable?: string
  canNotify?: boolean
}

export interface OptionGroup {
  name: string
  options: HardwareOption[]
}

export interface HardwareOptions {
  slug: string
  groups: OptionGroup[]
  variants?: LaptopVariant[]
  calendars?: Record<string, [string, string][]>
}

export interface SystemComparison {
  title: string
  image?: string
  models?: { title: string; price: number; preorder: boolean; ships: string }[]
  options: string[]
  rows: { label: string; values: string[] }[]
}

export interface ConfigurationSlide {
  src: string
  poster?: string
  loop?: boolean
  section?: string
  color?: string
}

export interface ConfigurationMedia {
  name: string
  initialColor?: string
  title?: string
  thumbnail: string
  badge?: string
  locked?: boolean
  previous?: number
  switchTo?: string
  slides: ConfigurationSlide[]
}

export interface BundlePart {
  name: string
  kind: 'port' | 'module' | 'medium' | 'shell' | 'sleeve' | 'stylus' | 'spacer' | 'keypad'
  price: number
  max: number
  icon?: string
  preview?: string
  items: { slug: string, label?: string, icon?: string, preview?: string }[]
}

export interface LaptopKit {
  rows: BundlePart[]
  minCards: number
  included: string[]
  popular?: string[]
  description?: string
}

export interface Version extends HardwareOptions {
  kit?: LaptopKit
  media?: ConfigurationMedia
  comparison?: SystemComparison
  questions: Record<string, HelpItem[]>
  product: Product
  gallery: string[]
}

export interface HelpItem {
  question: string
  answer: string
  to?: string
  link?: string
}

export interface HelpTopic {
  groups: string[]
  items: HelpItem[]
}

export interface Configurator {
  model: ComputerModel
  versions: Version[]
  help: Record<string, HelpItem[]>
  slots: number
  cards: Product[]
  accessories: Product[]
}

export interface SavedBuild {
  slug: string
  choices: Record<string, string>
  extras: string[]
}
