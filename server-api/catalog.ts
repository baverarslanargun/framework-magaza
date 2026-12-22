import { readFileSync } from 'node:fs'
import type { Banner, Brand, Campaign, Category, Product } from '../types/catalog.ts'
import type { ProductDetail } from '../types/api.ts'

export function readRecord<T>(name: string): Record<string, T> {
  const file = new URL('./data/' + name + '.json', import.meta.url)
  return JSON.parse(readFileSync(file, 'utf8')) as Record<string, T>
}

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

const information = readRecord<Pick<ProductDetail, 'title' | 'description' | 'options' | 'factoryKit'>>('productInfo')

export function productDetail(product: Product): ProductDetail {
  const category = categories.find(item => item.slug === product.categories[0])
  const brand = brands.find(item => item.slug === product.brand)
  if (!category || !brand) throw new Error('Eksik katalog bilgisi')
  const variants = products.filter(item => item.group === product.group)
  const related = products.filter(item =>
    !item.educationOnly && item.group !== product.group && item.stock > 0 &&
    item.categories.some(category => product.categories.includes(category)),
  )
  const info = information[product.group]
  const description = info?.description || category.description
  const title = info?.title || product.title
  const options = info?.options || {}
  const order = Object.keys(options)
  if (order.length) {
    const rank = (sku: string) => order.includes(sku) ? order.indexOf(sku) : order.length
    variants.sort((a, b) => rank(a.sku) - rank(b.sku))
  }
  return {
    product, brand, category, title, description, options, variants,
    related: related.slice(0, 4), factoryKit: info?.factoryKit,
  }
}
