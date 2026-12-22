<script setup lang="ts">
import { useCatalogStore } from '~/stores/catalog'
import type { ProductDetail } from '~/types/api'

const catalog = useCatalogStore()
const route = useRoute()
const slug = String(route.params.slug)
const retired = slug === useAppConfig().retiredLaptop
const api = useCatalogApi()
const { data, status, error, refresh } = await useAsyncData(
  'product:' + slug, () => api<ProductDetail>('/products/' + encodeURIComponent(slug)),
  { immediate: !retired },
)
const missing = retired || error.value?.statusCode === 404
if (import.meta.server && missing) setResponseStatus(404)
const selected = computed(() => {
  const detail = data.value
  if (!detail) return
  const variant = detail.variants.find(item => item.sku === route.query.v)
  const isGroup = slug === detail.product.group && Object.keys(detail.options ?? {}).length > 0
  const product = variant ?? (isGroup ? detail.variants[0] : detail.product)
  return { ...detail, product }
})
if (!missing) usePageMeta(
  () => selected.value?.product.title || 'Product details',
  () => data.value?.description || 'Explore Framework products and spare parts.',
  () => selected.value?.product.images[0] || '/favicon.png',
)
const recent = computed(() => catalog.recent.filter(item => item.slug !== slug).slice(0, 3))
onMounted(() => {
  if (selected.value) catalog.remember(selected.value.product)
})
</script>

<template>
  <MissingPage v-if="missing" />
  <main v-else-if="selected?.factoryKit" class="kit-page">
    <FactoryKit :product="selected.product" :description="selected.description" :kit="selected.factoryKit" />
  </main>
  <main v-else class="product-page">
    <div class="wrap">
      <DataStatus :pending="status === 'pending'" :error="!!error" :empty="!data" @retry="refresh()">
        <template v-if="data && selected">
          <BreadcrumbTrail
            :parents="[{ to: '/marketplace/' + data.category.slug, title: data.category.name }]"
            :current="data.title || data.product.title"
            @open="$router.push($event)"
          />
          <ProductDetails :key="selected.product.sku" :detail="selected" />
          <ProductReviews id="reviews" :key="selected.product.slug" :product="selected.product" />
          <section v-if="data.related.length">
            <h2>Similar products</h2>
            <ProductGrid :items="data.related.slice(0, 3)" />
          </section>
          <section v-if="recent.length">
            <h2>Recently viewed</h2>
            <ProductGrid :items="recent" />
          </section>
        </template>
      </DataStatus>
    </div>
  </main>
</template>

<style scoped>
.kit-page { background: #f2f2f2; }
.product-page { padding: 36px 0 80px; background: var(--wash); min-height: 70vh; }
.wrap { max-width: 1112px; }
nav { margin-bottom: 40px; line-height: 16px; padding-inline: 8px; }
section { margin-top: 72px; }
h2 { margin-bottom: 20px; }
@media (max-width: 767px) { .product-page { padding-top: 24px; } nav { margin-bottom: 28px; } }
</style>
