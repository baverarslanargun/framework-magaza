import { readFileSync } from 'node:fs'
import type { Banner, Brand, Campaign, Category, Product } from '../types/catalog.ts'

export function readData<T>(name: string): T[] {
  const file = new URL('./data/' + name + '.json', import.meta.url)
  return JSON.parse(readFileSync(file, 'utf8')) as T[]
}

export const products = [
  ...readData<Product>('systems'),
  ...readData<Product>('keyboards'),
  ...readData<Product>('parts'),
]
export const categories = readData<Category>('categories')
export const brands = readData<Brand>('brands')
export const banners = readData<Banner>('banners')
export const campaigns = readData<Campaign>('campaigns')

export function productDetail(product: Product) {
  const variants = products.filter(item => item.group === product.group)
  const related = products.filter(item =>
    item.group !== product.group && item.stock > 0 &&
    item.categories.some(category => product.categories.includes(category)),
  )
  return { product, variants, related: related.slice(0, 4) }
}
