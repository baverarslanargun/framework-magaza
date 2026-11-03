import { useCatalogStore } from '~/stores/catalog'
import type { ListingKind, ListingView, ProductList, ProductQuery } from '~/types/api'

export async function useProducts(kind: ListingKind) {
  const route = useRoute()
  const catalog = useCatalogStore()
  const api = useCatalogApi()
  const slug = String(route.params.slug || '')

  const filters = computed<ProductQuery>(() => {
    const read = (key: string) => String(route.query[key] || '')
    return {
      q: read('q'),
      category: kind === 'category' ? slug : read('category'),
      brand: kind === 'brand' ? slug : read('brand'),
      campaign: kind === 'campaign' ? slug : read('campaign'),
      status: read('status'),
      compatibility: read('compatibility'),
      tag: read('tag'),
      sort: read('sort'),
      page: Number(read('page') || 1),
    }
  })

  const category = computed(() => catalog.categories.find(item => item.slug === slug))
  const brand = computed(() => catalog.brands.find(item => item.slug === slug))
  const campaign = computed(() => catalog.campaigns.find(item => item.slug === slug))
  const title = computed(() => {
    if (kind === 'search') return filters.value.q ? 'Results for “' + filters.value.q + '”' : 'Search'
    return category.value?.name || brand.value?.name || campaign.value?.name || 'Marketplace'
  })
  const description = computed(() => campaign.value?.description || category.value?.description ||
    'Explore ' + title.value + ' products, replacement parts and upgrades for Framework computers.')
  usePageMeta(title, description, '/home/parts.jpg')

  const endpoint = kind === 'search' ? '/search' : '/products'
  const { data, status, error, refresh } = await useAsyncData(
    'list:' + route.path,
    async () => {
      await catalog.load()
      return api<ProductList>(endpoint, { query: filters.value })
    },
    { watch: [filters] },
  )
  if (!error.value && (
    (kind === 'category' && !category.value) ||
    (kind === 'brand' && !brand.value) ||
    (kind === 'campaign' && !campaign.value)
  )) throw createError({ statusCode: 404, statusMessage: 'Collection not found', fatal: true })

  const view = computed<ListingView>(() => ({
    kind, title: title.value, description: description.value, filters: filters.value,
    result: data.value, pending: status.value === 'pending', failed: !!error.value,
  }))
  return { view, refresh }
}
