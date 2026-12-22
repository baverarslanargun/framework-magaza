import type { Brand, Category, Product } from './catalog'

export interface ApiError {
  code: string
  message: string
}

export interface ProductDetail {
  title: string
  options: Record<string, string>
  product: Product
  category: Category
  brand: Brand
  description: string
  variants: Product[]
  related: Product[]
}

export interface Suggestion {
  sku: string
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

export type ListingKind = 'marketplace' | 'category' | 'brand' | 'campaign' | 'search'

export interface ListingView {
  kind: ListingKind
  filters: ProductQuery
  title: string
  description: string
  result?: ProductList | null
  pending: boolean
  failed: boolean
}
