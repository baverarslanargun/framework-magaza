import type { Product } from './catalog'
import type { ComputerModel } from './model'

export interface OptionGroup {
  name: string
  options: { label: string, price: number }[]
}

export interface HardwareOptions {
  slug: string
  groups: OptionGroup[]
}

export interface SystemComparison {
  title: string
  options: string[]
  rows: { label: string; values: string[] }[]
}

export interface Version extends HardwareOptions {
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
