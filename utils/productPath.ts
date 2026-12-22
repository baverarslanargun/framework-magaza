import type { ProductAddress } from '../types/catalog.ts'

export function productPath({ slug, sku }: ProductAddress) {
  // Grup adı bir rengin adresiyle aynı olabilir. Seçimi stok kodu belirler.
  const variant = sku ? '?v=' + encodeURIComponent(sku) : ''
  return '/products/' + slug + variant
}
