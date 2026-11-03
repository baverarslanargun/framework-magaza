import { defineStore } from 'pinia'
import type { Category, Brand, Campaign, Product } from '~/types/catalog'

export const useCatalogStore = defineStore('catalog', () => {
  const categories = ref<Category[]>([])
  const brands = ref<Brand[]>([])
  const campaigns = ref<Campaign[]>([])
  const recent = ref<Product[]>([])

  async function load() {
    if (categories.value.length) return true
    const api = useCatalogApi()
    const [groups, makers, offers] = await Promise.all([
      api<Category[]>('/categories'),
      api<Brand[]>('/brands'),
      api<Campaign[]>('/campaigns'),
    ])
    categories.value = groups
    brands.value = makers
    campaigns.value = offers
    return true
  }

  function remember(product: Product) {
    recent.value = [product, ...recent.value.filter(p => p.sku !== product.sku)].slice(0, 5)
  }

  return { categories, brands, campaigns, recent, load, remember }
})
