<script setup lang="ts">
import type { Product } from '~/types/catalog'
import { useUiStore } from '~/stores/ui'
import { useFavoritesStore } from '~/stores/favorites'

defineProps<{ items: Product[] }>()
const ui = useUiStore()
const favorites = useFavoritesStore()
const { region } = useRegion()
const router = useRouter()
const grid = ref<HTMLElement>()

function open(href: string) {
  const { history } = window
  history.replaceState({ ...history.state, productFocus: href }, '')
  router.push(href)
}

onMounted(() => {
  const { productFocus, scroll } = router.options.history.state
  if (typeof productFocus !== 'string' || !grid.value) return
  const link = Array.from(grid.value.querySelectorAll('a')).find(a => a.getAttribute('href') === productFocus)
  if (!link) return

  if (scroll && typeof scroll === 'object' && 'top' in scroll && typeof scroll.top === 'number') {
    window.scrollTo({ top: scroll.top, behavior: 'instant' })
  }
  link.focus({ preventScroll: true })
  window.history.replaceState({ ...window.history.state, productFocus: null }, '')
})
</script>

<template>
  <div ref="grid" class="product-grid">
    <ProductCard
      v-for="(product, index) in items"
      :key="product.sku"
      :product="product"
      :href="productPath(product)"
      :eager="index < 3"
      :region="region"
      :saved="favorites.skus.includes(product.sku)"
      @open="open"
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
