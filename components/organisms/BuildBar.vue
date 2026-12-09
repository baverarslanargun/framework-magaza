<script setup lang="ts">
import type { Dispatch } from '~/types/configurator'
import type { Product } from '~/types/catalog'

const props = defineProps<{ product: Product; model: string; total: number; disabled: boolean; editing?: boolean; dispatch?: Dispatch }>()
defineEmits<{ add: [] }>()
const tooltip = ref<'price' | 'deposit'>()
const infoId = useId()
function toggle(name: 'price' | 'deposit') {
  tooltip.value = tooltip.value === name ? undefined : name
}
const { region } = useRegion()
const preorder = computed(() => !!props.dispatch || (props.model === 'desktop' && props.product.status === 'preorder'))
const button = computed(() => {
  if (props.editing) return 'Update Bag'
  if (props.product.status === 'coming-soon') return 'Coming soon'
  if (props.disabled) return 'Out of stock'
  return preorder.value ? 'Add pre-order to Bag' : 'Add To Bag'
})
</script>

<template>
  <header @keydown.esc="tooltip = undefined">
    <NuxtLink to="/"><BrandLogo /></NuxtLink>
    <div class="summary" :class="{ unavailable: disabled && !editing }">
      <button aria-label="Estimated price information" :aria-describedby="tooltip === 'price' ? infoId : undefined"
        @click="toggle('price')" @blur="tooltip = undefined">
        <span>Est. Price</span>
        <strong aria-live="polite"><PriceText class="full-price" :amount="total" :region="region" cents /><PriceText class="short" :amount="total" :region="region" /><AppIcon name="info" :size="18" /></strong>
        <span v-if="tooltip === 'price'" :id="infoId" role="tooltip">VAT Included</span>
      </button>
      <button v-if="preorder" aria-label="Deposit information" :aria-describedby="tooltip === 'deposit' ? infoId : undefined"
        @click="toggle('deposit')" @blur="tooltip = undefined">
        <span>Deposit</span>
        <strong><PriceText class="deposit" :amount="computerDeposit" :region="region" cents /><AppIcon name="info" :size="18" /></strong>
        <span v-if="tooltip === 'deposit'" :id="infoId" role="tooltip">Secure your pre-order with a deposit. Cancel any time before shipment for a full refund.</span>
      </button>
      <div v-if="dispatch" class="batch"><span>{{ dispatch.batch }}</span><strong>{{ dispatch.ships }}</strong></div>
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
  background: #fafaf9; border-bottom: 1px solid #e6e5e4;
}
header > a:first-child { margin-right: auto; }
.close { display: grid; width: 24px; height: 40px; place-items: center; margin-left: 16px; }
.summary {
  position: fixed; inset: auto 0 0; gap: 16px; min-height: 57px;
  padding: 8px 24px max(8px, env(safe-area-inset-bottom)); background: var(--paper); border-top: 1px solid #ddd;
}
.summary > .btn { flex: 1; padding-inline: 8px; color: black; }
.summary.unavailable > .btn, .summary.unavailable .batch strong {
  color: rgb(42 36 34 / 72%); opacity: 1;
}
.summary.unavailable > .btn { background: rgb(42 36 34 / 12%); }
.summary > :not(.btn) > span { display: block; font-size: .625rem; line-height: 14px; }
strong { display: flex; align-items: center; gap: 4px; font-size: .875rem; line-height: 24px; }
strong :deep(.icon) { font-size: 16px !important; }
.batch, .long, .full-price { display: none; }
.summary .deposit { font-variant-numeric: normal; }
@media (375px <= width < 768px) {
  .summary:not(.unavailable) > .btn:nth-child(4) { margin-left: 8px; }
}
.summary > button:not(.btn) { position: relative; }
.summary > button > span[role=tooltip] {
  width: 144px; padding: 12px 16px; background: #f2f2f2; font-weight: 600; border-radius: 6px;
  position: absolute; bottom: calc(100% + 12px); left: calc(100% - 24px);
  font-size: .875rem; line-height: 20px; box-shadow: 0 2px 6px #0001; z-index: 1;
}
@media (max-width: 459px) {
  .summary > button:nth-child(2) > span[role=tooltip] { left: auto; right: -40px; }
}
@media (min-width: 1280px) {
  .summary > button > span[role=tooltip] { bottom: auto; top: calc(100% + 16px); left: 0; }
}
@media (width < 1280px) {
  .summary.unavailable > :not(.btn) { display: none; }
}
@media (max-width: 374px) {
  header, .summary { padding-inline: 12px; }
  header > a:first-child { max-width: 42%; }
  .summary { gap: 8px; }
}
@media (min-width: 768px) {
  .summary { gap: 40px; padding-inline: max(24px, (100% - 720px) / 2); }
  .summary > :not(.btn) > span { font-size: .75rem; line-height: 16px; }
  .summary .long, .batch { display: block; }
  .summary .btn .short { display: none; }
  .batch > strong { margin-top: 2px; }
  strong { font-size: 1rem; }
}
@media (768px <= width < 1024px) {
  .summary > button:first-child { padding-right: 4px; }
  .summary > button:nth-child(2) strong { font-size: .875rem; line-height: 20px; }
}
@media (min-width: 1024px) {
  header { padding-inline: 40px; }
  .summary { padding-inline: max(24px, (100% - 976px) / 2); }
  strong { font-size: 1.25rem; line-height: 28px; gap: 10px; }
}
@media (1024px <= width < 1280px) {
  .summary > button:first-child { padding-right: 10px; }
  .summary > button:nth-child(2) strong { font-size: 1.25rem; line-height: 28px; gap: 4px; }
}
@media (min-width: 1280px) {
  header { padding-inline: max(40px, (100% - 1800px) / 2); }
  .summary { display: contents; }
  .summary > button:not(.btn) { margin-right: 48px; }
  .summary > button:first-child:nth-last-child(2) { margin-right: 136px; }
  .summary > .btn { flex: none; order: 2; margin-left: 8px; font-size: 1rem; padding-inline: 16px; color: black; }
  .full-price { display: block; }
  .summary .short { display: none; }
  strong { font-size: 1.5rem; line-height: 32px; }
  strong :deep(.icon) { font-size: 20px !important; }
  .summary > button:nth-child(2) strong { line-height: 29px; }
  .batch { margin-right: 88px; }
  .batch strong { margin: 0; font-size: 1.25rem; }
  .close { order: 3; }
}
</style>
