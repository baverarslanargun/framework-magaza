import type { ProductQuery, ProductList } from '../types/api.ts'
import type { Product } from '../types/catalog.ts'

export function parseQuery(values: Record<string, unknown>): ProductQuery | null {
  const page = Number(values.page ?? 1)
  const limit = Number(values.limit ?? 24)
  const min = Number(values.min ?? 0)
  const max = Number(values.max ?? 1000000)
  if (!Number.isSafeInteger(page) || page < 1 || !Number.isInteger(limit) || limit < 1 || limit > 60) return null
  if (!Number.isFinite(min) || !Number.isFinite(max) || min < 0 || min > max) return null

  const read = (key: string) => String(values[key] ?? '').trim()
  const sort = read('sort')
  if (!['', 'featured', 'price-asc', 'price-desc', 'title', 'newest'].includes(sort)) return null

  return {
    q: read('q'), brand: read('brand'), category: read('category'),
    compatibility: read('compatibility'), status: read('status'),
    tag: read('tag'), campaign: read('campaign'), sort, min, max, page, limit,
  }
}

function normalize(text: string) {
  return text.toLowerCase()
    .replace(/\busb[- ]?([ac])\b/g, 'usb$1')
    .replace(/[®™-]/g, ' ')
    .replace(/\s+/g, ' ').trim()
}

export function searchText(product: Product, query: string) {
  const words = normalize(query).split(' ')
  const source = normalize([product.title, product.sku, product.brand, ...product.categories].join(' '))
  return words.every(word => source.includes(word))
}

function hasTag(item: Product, tag: string) {
  switch (tag) {
    case 'best-sellers': return item.bestSeller
    case 'bundles': return item.bundle
    case 'new': return item.newProduct
    case 'preorder': return item.status === 'preorder'
    case 'amd':
    case 'intel': return searchText(item, tag)
    default: return true
  }
}

function matches(item: Product, filters: ProductQuery) {
  if (item.educationOnly && !filters.q) return false
  if (filters.q && !searchText(item, filters.q)) return false
  if (filters.brand && !filters.brand.split(',').includes(item.brand)) return false
  if (filters.status && !filters.status.split(',').includes(item.status)) return false
  if (filters.compatibility && !filters.compatibility.split(',').some(key => item.compatibility.includes(key))) return false
  if (filters.campaign === 'outlet' && !item.outlet) return false
  if (filters.campaign === 'bundles' && !item.bundle) return false
  if (filters.campaign === 'sale' && !item.previousPrice) return false
  if (filters.tag && !hasTag(item, filters.tag)) return false
  return item.price >= (filters.min ?? 0) && item.price <= (filters.max ?? Infinity)
}

export function getProductList(products: Product[], filters: ProductQuery): ProductList {
  const { page = 1, limit = 24, category, sort } = filters
  const matching = products.filter(item => matches(item, filters))
  // Bir ürün birden çok kategoride görünebilir. Genel toplamda bir kez sayılır.
  const counts: Record<string, number> = { all: matching.length }
  for (const product of matching) {
    for (const key of product.categories) counts[key] = (counts[key] ?? 0) + 1
  }
  const results = category ? matching.filter(item => item.categories.includes(category)) : matching
  if (sort === 'price-asc') results.sort((a, b) => (a.price || Infinity) - (b.price || Infinity))
  if (sort === 'price-desc') results.sort((a, b) => b.price - a.price)
  if (sort === 'title') results.sort((a, b) => a.title.localeCompare(b.title, 'en'))
  if (sort === 'newest') results.sort((a, b) => Number(!!b.newProduct) - Number(!!a.newProduct))

  const start = (page - 1) * limit
  return {
    items: results.slice(start, start + limit),
    total: results.length,
    counts,
    page,
    pages: Math.ceil(results.length / limit),
    limit,
  }
}
