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

export interface FeatureMedia {
  image: string
  alt: string
  width: number
  height: number
  mobile?: string
  video?: string
  mobileVideo?: string
}

export interface FeatureCard {
  title: string
  body: string
  media?: FeatureMedia
  action?: string
  href?: string
}

export interface ModelFeature extends FeatureCard {
  format?: 'split' | 'reverse' | 'ports' | 'editions' | 'gallery' | 'uses' | 'numbers' | 'icons'
  accent?: string
  dark?: boolean
  cards?: FeatureCard[]
}

export interface PortOption {
  label: string
  product: Product
}

export interface ModelDetail {
  model: ComputerModel
  versions: (Edition & { product: Product })[]
  features: ModelFeature[]
  ports: PortOption[]
}
