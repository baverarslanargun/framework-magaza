import type { Product } from './catalog'

export interface ApiError {
  code: string
  message: string
}

export interface ProductDetail {
  product: Product
  variants: Product[]
  related: Product[]
}

export interface Suggestion {
  slug: string
  title: string
  image: string
}

export interface ProductQuery {
  q?: string
  category?: string
  brand?: string
  campaign?: string
  compatibility?: string
  status?: string
  tag?: string
  sort?: string
  min?: number
  max?: number
  page?: number
  limit?: number
}

export interface ProductList {
  items: Product[]
  total: number
  counts: Record<string, number>
  page: number
  pages: number
  limit: number
}
