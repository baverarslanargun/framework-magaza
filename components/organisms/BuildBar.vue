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
  return preorder.value ? 'Add pre-order to Bag' : 'Add to Bag'
})
</script>

<template>
  <header>
    <NuxtLink to="/"><BrandLogo /></NuxtLink>
    <div class="summary">
      <button aria-label="Estimated price details" @click="$emit('showInfo')">
        <span>Est. Price</span>
        <strong aria-live="polite"><PriceText :amount="total" :region="region" cents /><AppIcon name="info" :size="18" /></strong>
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
header, .summary { display: flex; align-items: center; gap: 12px; }
header { height: var(--bar); position: sticky; top: 0; z-index: 20; padding-inline: 40px; background: var(--paper); border-bottom: 1px solid #ddd; }
header > a:first-child { margin-right: auto; }
.close { display: grid; width: 40px; height: 40px; place-items: center; }
.summary { gap: 40px; }
.short { display: none; }
.summary > :not(.btn) > span { display: block; font-size: .75rem; }
strong { display: flex; align-items: center; gap: 6px; font-size: 1.5rem; line-height: 1.35; }
.batch strong { font-size: 1.125rem; }
@media (min-width: 1024px) {
  .summary { display: contents; }
  .summary > button:not(.btn), .batch { margin-right: 32px; }
  .summary > .btn { order: 2; }
  .batch { margin-right: clamp(40px, 5.5vw, 100px); }
  .close { order: 3; }
}
@media (max-width: 1200px) { strong { font-size: 1.125rem; } .batch { display: none; } }
@media (max-width: 1023px) {
  header { padding-inline: 24px 16px; }
  .summary { position: fixed; inset: auto 0 0; background: var(--paper); border-top: 1px solid #ddd; padding: 8px 24px max(8px, env(safe-area-inset-bottom)); gap: 16px; }
  .summary > .btn { margin-left: auto; flex: 1; max-width: 230px; }
  .summary > :not(.btn) > span { font-size: .6875rem; }
  strong { font-size: 1rem; gap: 4px; }
}
@media (max-width: 520px) {
  .summary { gap: 12px; padding-inline: var(--gutter); justify-content: space-between; }
  .summary > .btn { padding: 8px; font-size: 1rem; line-height: 1.2; max-width: 46%; }
  .summary .long { display: none; }
  .summary .short { display: inline; }
  strong { font-size: .875rem; }
  strong :deep(.icon) { font-size: 14px !important; }
}
@media (max-width: 380px) {
  strong :deep(.icon) { display: none; }
  .summary { flex-wrap: wrap; }
  .summary > .btn { flex-basis: 100%; max-width: none; }
  header > a:first-child { width: 120px; }
}
</style>
