import type { Product } from './catalog'

export interface ComputerModel {
  slug: string
  name: string
  title: string
  accent: string
  description: string
  tabs: string[]
  headline: string
  intro: string
  upgradeTitle: string
  upgradeText: string
  image: string
  mobile: string
  feature: string
  upgrade: string
  specImage: string
  guideImage: string
  video?: string
  mobileVideo?: string
  badge?: string
  film?: string
  gamingImage?: string
  modulesImage?: string
  editions: string[]
}

export interface Edition {
  slug: string
  fields: { label: string, lines: string[] }[]
  gallery: string[]
}

export interface ModelDetail {
  model: ComputerModel
  versions: (Edition & { product: Product })[]
}
