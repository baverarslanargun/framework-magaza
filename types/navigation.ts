export interface NavLink {
  title: string
  to: string
  image?: string
}

export interface ModelLink {
  name: string
  slug: string
}

export interface MenuGroup {
  title: string
  models?: ModelLink[]
  links?: NavLink[]
}
