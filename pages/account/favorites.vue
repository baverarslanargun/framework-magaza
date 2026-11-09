<script setup lang="ts">
import type { Product } from '~/types/catalog'
import { useAuthStore } from '~/stores/auth'
import { useFavoritesStore } from '~/stores/favorites'

definePageMeta({ middleware: 'auth', layout: 'account' })
usePageMeta('Favorites', 'Find the products saved to your Framework account.')
const auth = useAuthStore()
const favorites = useFavoritesStore()
const api = useCatalogApi()
const { data, status, error, refresh } = await useAsyncData('favorites:' + auth.user?.uid, async () => {
  const products: Product[] = []
  for (let i = 0; i < favorites.skus.length; i += 50) {
    const ids = favorites.skus.slice(i, i + 50)
    const group = await api<Product[]>('/selection', { query: { sku: ids.join(',') } })
    products.push(...group)
  }
  return products
}, { watch: [() => favorites.skus], server: false })
</script>

<template>
  <section class="stack">
    <h1>Favorites</h1>
    <DataStatus
      :pending="status === 'pending'" :error="!!error" :empty="!data?.length"
      empty-text="No favorites yet. Select the heart on a product to save it here." @retry="refresh()"
    >
      <template #empty><NuxtLink class="btn" to="/marketplace">Shop all products</NuxtLink></template>
      <ProductGrid v-if="data" :items="data" />
    </DataStatus>
  </section>
</template>
