<script setup lang="ts">
import { useCatalogStore } from '~/stores/catalog'
import type { ProductDetail } from '~/types/api'

const catalog = useCatalogStore()
const route = useRoute()
const slug = String(route.params.slug)
const api = useCatalogApi()
const { data, status, error, refresh } = await useAsyncData(
  'product:' + slug, () => api<ProductDetail>('/products/' + encodeURIComponent(slug)),
)
if (error.value?.statusCode === 404) {
  throw createError({ statusCode: 404, statusMessage: 'Product not found', fatal: true })
}
function openVariant() {
  if (!route.query.v || !data.value) return
  const variant = data.value.variants.find(item => item.sku === route.query.v)
  return navigateTo('/products/' + (variant?.slug ?? slug), { replace: true })
}
if (route.query.v) await openVariant()
watch(() => route.query.v, openVariant)
usePageMeta(
  () => data.value?.product.title || 'Product details',
  () => data.value?.description || 'Explore Framework products and spare parts.',
  () => data.value?.product.images[0] || '/favicon.png',
)
const recent = computed(() => catalog.recent.filter(item => item.slug !== slug).slice(0, 3))
onMounted(() => {
  if (data.value) catalog.remember(data.value.product)
})
</script>

<template>
  <main>
    <div class="wrap">
      <DataStatus :pending="status === 'pending'" :error="!!error" :empty="!data" @retry="refresh()">
        <template v-if="data">
          <BreadcrumbTrail
            :parents="[{ to: '/marketplace/' + data.category.slug, title: data.category.name }]"
            :current="data.product.title"
          />
          <ProductDetails :detail="data" />
          <ProductReviews id="reviews" :product="data.product" />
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
main { padding: 36px 0 80px; background: var(--wash); min-height: 70vh; }
.wrap { max-width: 1128px; }
nav { margin-bottom: 38px; }
section { margin-top: 72px; }
h2 { margin-bottom: 20px; }
@media (max-width: 767px) { main { padding-top: 20px; } nav { margin-bottom: 20px; } }
</style>
