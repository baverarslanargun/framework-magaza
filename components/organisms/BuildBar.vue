<script setup lang="ts">
import type { Product } from '~/types/catalog'

const props = defineProps<{ product: Product; model: string; total: number; disabled: boolean; editing?: boolean }>()
defineEmits<{ add: []; showInfo: [] }>()
const { region } = useRegion()
const preorder = computed(() => props.product.status === 'preorder')
const batch = computed(() => {
  if (props.model === 'laptop12') return { number: 7, month: 'Jan' }
  if (props.model === 'laptop16') return { number: 10, month: 'Jan' }
  if (props.product.slug.includes('amd')) return { number: 14, month: 'Jan' }
  return { number: 26, month: 'Feb' }
})
const button = computed(() => {
  if (props.editing) return 'Update Bag'
  if (props.product.status === 'coming-soon') return 'Coming soon'
  if (props.disabled) return 'Out of stock'
  return preorder.value ? 'Add pre-order to Bag' : 'Add To Bag'
})
</script>

<template>
  <header>
    <NuxtLink to="/"><BrandLogo /></NuxtLink>
    <div class="summary" :class="{ unavailable: disabled && !editing }">
      <button aria-label="Estimated price details" @click="$emit('showInfo')">
        <span>Est. Price</span>
        <strong aria-live="polite"><PriceText class="full-price" :amount="total" :region="region" cents /><PriceText class="short" :amount="total" :region="region" /><AppIcon name="info" :size="18" /></strong>
      </button>
      <button v-if="preorder" aria-label="Deposit details" @click="$emit('showInfo')">
        <span>Deposit</span>
        <strong><PriceText :amount="100" :region="region" cents /><AppIcon name="info" :size="18" /></strong>
      </button>
      <div v-if="preorder" class="batch"><span>Batch {{ batch.number }}</span><strong>Ships {{ batch.month }}</strong></div>
      <AppButton :disabled="disabled" @click="$emit('add')">
        <span class="long">{{ button }}</span>
        <span class="short">{{ preorder && !editing && !disabled ? 'Add to Bag' : button }}</span>
      </AppButton>
    </div>
    <slot />
    <NuxtLink :to="'/' + model" aria-label="Close configuration" class="close"><AppIcon name="close" /></NuxtLink>
  </header>
</template>

<style scoped>
header, .summary { display: flex; align-items: center; }
header {
  height: var(--bar); position: fixed; inset: 0 0 auto; z-index: 20; padding-inline: 24px;
  background: rgb(250 250 249 / 97%); border-bottom: 1px solid #e6e5e4;
}
header > a:first-child { margin-right: auto; }
.close { display: grid; width: 24px; height: 40px; place-items: center; margin-left: 16px; }
.summary {
  position: fixed; inset: auto 0 0; gap: 16px; min-height: 57px;
  padding: 8px 24px max(8px, env(safe-area-inset-bottom)); background: var(--paper); border-top: 1px solid #ddd;
}
.summary > .btn { flex: 1; padding-inline: 8px; }
.summary > :not(.btn) > span { display: block; font-size: .625rem; line-height: 14px; }
strong { display: flex; align-items: center; gap: 4px; font-size: .875rem; line-height: 24px; }
strong :deep(.icon) { font-size: 16px !important; }
.batch, .long, .full-price { display: none; }
@media (max-width: 1279px) {
  .summary.unavailable > :not(.btn) { display: none; }
}
@media (max-width: 374px) {
  header, .summary { padding-inline: 12px; }
  header > a:first-child { max-width: 42%; }
  .summary { gap: 8px; }
  .summary .btn { font-size: .875rem; }
}
@media (min-width: 768px) {
  .summary { gap: 40px; padding-inline: max(24px, (100% - 720px) / 2); }
  .summary > :not(.btn) > span { font-size: .75rem; line-height: 16px; }
  strong { font-size: 1rem; }
  .summary .btn { font-size: .875rem; }
}
@media (min-width: 1024px) {
  header { padding-inline: 40px; }
  .summary { padding-inline: max(24px, (100% - 976px) / 2); }
  strong { font-size: 1.25rem; line-height: 28px; gap: 10px; }
}
@media (min-width: 1280px) {
  header { padding-inline: max(40px, (100% - 1800px) / 2); }
  .summary { display: contents; }
  .summary > button:not(.btn) { margin-right: 48px; }
  .summary > button:first-child:nth-last-child(2) { margin-right: 136px; }
  .summary > .btn { flex: none; order: 2; margin-left: 8px; font-size: 1rem; padding-inline: 16px; color: black; }
  .summary .long, .full-price, .batch { display: block; }
  .summary .short { display: none; }
  strong { font-size: 1.5rem; line-height: 32px; }
  strong :deep(.icon) { font-size: 20px !important; }
  .batch { margin-right: 88px; }
  .batch strong { font-size: 1.25rem; }
  .close { order: 3; }
}
</style>
