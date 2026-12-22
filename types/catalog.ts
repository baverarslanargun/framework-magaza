export type StockStatus = 'available' | 'preorder' | 'sold-out' | 'coming-soon'

export interface Brand {
  slug: string
  name: string
}

export interface Category {
  slug: string
  name: string
  description: string
}

export interface ProductAddress {
  slug: string
  sku?: string
}

export interface Product {
  slug: string
  sku: string
  group: string
  title: string
  brand: string
  categories: string[]
  price: number
  previousPrice?: number
  status: StockStatus
  stock: number
  images: string[]
  thumbnail?: string
  compatibility: string[]
  model?: string
  educationOnly?: boolean
  bestSeller?: boolean
  newProduct?: boolean
  bundle?: boolean
  outlet?: boolean
}

export interface Campaign {
  slug: string
  name: string
  description: string
}

export interface Banner {
  model: string
  title: string
  description: string
  image: string
  mobile: string
  video?: string
  mobileVideo?: string
  right?: boolean
  light?: boolean
}
