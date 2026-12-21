<script setup lang="ts">
import type { Product } from '~/types/catalog'
import { useUiStore } from '~/stores/ui'
import { useFavoritesStore } from '~/stores/favorites'

defineProps<{ items: Product[] }>()
const ui = useUiStore()
const favorites = useFavoritesStore()
const { region } = useRegion()
</script>

<template>
  <div class="product-grid">
    <ProductCard
      v-for="(product, index) in items"
      :key="product.sku"
      :product="product"
      :href="'/products/' + product.slug + '?v=' + encodeURIComponent(product.sku)"
      :eager="index < 3"
      :region="region"
      :saved="favorites.skus.includes(product.sku)"
      @open="$router.push($event)"
      @favorite="favorites.toggle"
      @preview="ui.preview"
    />
  </div>
</template>

<style scoped>
.product-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
@media (min-width: 768px) { .product-grid { gap: 24px; } }
@media (min-width: 1024px) { .product-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
</style>
