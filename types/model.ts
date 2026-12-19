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

export interface SpecificationLine {
  text: string
  bold?: boolean
  paragraph?: boolean
  inline?: boolean
  spaces?: number
  image?: string
  width?: number
  height?: number
  href?: string
  action?: boolean
}

export interface Edition {
  slug: string
  listPrice?: number
  fields: { label: string; lines: SpecificationLine[] }[]
  gallery: string[]
}

export interface FeatureMedia {
  image: string
  alt: string
  width: number
  height: number
  mobile?: string
  mobileWidth?: number
  mobileHeight?: number
  video?: string
  mobileVideo?: string
}

export interface FeatureCard {
  title: string
  body: string
  badge?: string
  media?: FeatureMedia
  action?: string
  href?: string
}

export interface ModelFeature extends FeatureCard {
  format?: 'split' | 'reverse' | 'ports' | 'editions' | 'gallery' | 'uses' | 'numbers' | 'icons'
    | 'highlights' | 'press' | 'business' | 'repair' | 'hardware' | 'linux' | 'repair-guide'
    | 'durability' | 'hinge' | 'dimensions' | 'details'
    | 'columns' | 'layout' | 'graphics' | 'compatibility' | 'upgrade' | 'sizes'
    | 'showcase' | 'ecosystem' | 'community' | 'newsletter'
    | 'runtime' | 'processor' | 'memory' | 'maintenance' | 'distribution'
    | 'screen' | 'keys' | 'speakers' | 'touchpad' | 'profile' | 'source' | 'privacy'
  extra?: FeatureMedia
  note?: string
  accent?: string
  dark?: boolean
  wide?: boolean
  cards?: FeatureCard[]
}

export interface PortOption {
  label: string
  product: Product
}

export interface ResourceLink {
  label: string
  href: string
}

export interface GuideGroup {
  title: string
  cards: { title: string; body: string; image?: string; links: ResourceLink[] }[]
}

export interface Distribution {
  name: string
  image?: string
  ratings: string[]
  links: ResourceLink[]
}

export interface LinuxSystem {
  title: string
  support: string
  groups: { title: string; distros: Distribution[] }[]
}

export interface ExploreCard {
  title: string
  body: string
  image?: string
  links?: ResourceLink[]
  cards?: { title: string; body: string }[]
}

export interface ExploreSection extends ExploreCard {
  video?: string
  mobileVideo?: string
  chart?: string
  format?: 'slides' | 'year' | 'grid' | 'table' | 'benchmark'
  cards?: ExploreCard[]
}

export interface ExploreTab {
  slug: string
  tab: string
  sections: ExploreSection[]
}

export interface ModelResources {
  slug: string
  guides: GuideGroup[]
  linux: LinuxSystem[]
}

export interface ModelDetail {
  model: ComputerModel
  versions: (Edition & { product: Product })[]
  features: ModelFeature[]
  ports: PortOption[]
  resources: ModelResources
  explore: ExploreTab[]
}
