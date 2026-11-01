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
