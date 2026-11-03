<script setup lang="ts">
import type { Product } from '~/types/catalog'
import { useUiStore } from '~/stores/ui'

defineProps<{ items: Product[] }>()
const ui = useUiStore()
const { region } = useRegion()
</script>

<template>
  <div class="product-grid">
    <ProductCard
      v-for="product in items"
      :key="product.sku"
      :product="product"
      :region="region"
      @preview="ui.preview"
    />
  </div>
</template>

<style scoped>
.product-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
@media (min-width: 768px) { .product-grid { gap: 24px; } }
@media (min-width: 1024px) { .product-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
</style>
