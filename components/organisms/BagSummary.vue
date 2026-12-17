<script setup lang="ts">
import type { Version } from '~/types/configurator'
import { useCartStore } from '~/stores/cart'

const props = defineProps<{ versions: Version[]; pending: boolean; needsReview: boolean }>()
const cart = useCartStore()
const { region } = useRegion()
const showDates = ref(false)
const preorder = computed(() => cart.items.find(item => item.preorder && item.configuration?.batch))
const batch = computed(() => preorder.value?.configuration)
const calendar = computed(() => {
  const name = batch.value?.batch
  const version = props.versions.find(item => item.slug === preorder.value?.slug)
  if (!name) return []
  const dates = version ? batchHistory(version, name) : []
  return dates.length ? dates : [[name, batch.value?.ships ?? '']]
})
</script>

<template>
  <aside>
    <div class="summary">
      <dl>
        <div><dt>Subtotal</dt><dd><PriceText :amount="cart.subtotal" :region="region" cents /></dd></div>
        <div><dt>Shipping</dt><dd>{{ cart.freeShipping ? 'Free' : 'At checkout' }}</dd></div>
        <div><dt>Total</dt><dd><PriceText :amount="cart.subtotal" :region="region" cents /></dd></div>
      </dl>
      <DepositSummary v-if="cart.deposit" :deposit="cart.deposit" :total="cart.subtotal" :region="region" />
      <p v-if="needsReview" role="status">Review the marked configurations to confirm your total and delivery dates.</p>
      <NuxtLink v-if="!cart.limit && !needsReview && !pending" class="btn" to="/checkout/address">Continue to Checkout</NuxtLink>
      <AppButton v-else disabled>Continue to Checkout</AppButton>
    </div>
    <ul class="benefits">
      <li v-if="batch && !needsReview">
        <AppIcon name="local_shipping" />
        <button aria-haspopup="dialog" @click="showDates = true">{{ batch.batch }} - {{ batch.ships }}</button>
      </li>
      <li v-else-if="!needsReview && !pending"><AppIcon name="local_shipping" /> Ships within 5 business days</li>
      <li v-if="cart.deposit"><AppIcon name="monetization_on" /> Cancel your pre-order any time before shipment for a full refund</li>
      <li><AppIcon name="verified_user" /> <NuxtLink to="/warranty">Limited warranty</NuxtLink></li>
      <li v-if="region.currency === 'EUR'"><AppIcon name="privacy_tip" /> <NuxtLink to="/your-europe-guarantee-rights">Your EU guarantee rights</NuxtLink></li>
      <li v-if="cart.freeShipping"><AppIcon name="laptop_chromebook" /> Free shipping on laptop and desktop orders</li>
    </ul>
    <PanelShell v-if="showDates && batch" title="Batch timelines" class="calendar" shopping @close="showDates = false">
      <ul class="dates">
        <li v-for="[name, date] in calendar" :key="name" :class="{ current: name === batch.batch }">
          <b>{{ name }}</b> {{ date }}
        </li>
      </ul>
      <AppButton variant="outline" @click="showDates = false">Close</AppButton>
    </PanelShell>
  </aside>
</template>

<style scoped>
.summary { display: grid; gap: 24px; padding: 24px; background: var(--paper); border-radius: 8px; }
dl { display: grid; gap: 20px; }
dl div { display: flex; justify-content: space-between; gap: 12px; }
dl div:last-child { font-weight: 600; }
.summary .btn { justify-self: center; margin-top: 16px; }
.benefits { display: grid; gap: 14px; margin-top: 40px; padding: 28px 12px 0; border-top: 1px solid #ddd; }
.benefits li { display: flex; align-items: center; gap: 12px; font-size: .875rem; line-height: 20px; }
.benefits button { text-decoration: underline; text-underline-offset: 4px; }
.calendar.shopping.center :deep(.sheet) { padding: 32px; }
.calendar.shopping.center :deep(.panel-heading h2) { font-size: 1.25rem; line-height: 28px; }
.calendar .btn { display: flex; margin: 38px 0 0 auto; font-weight: 500; padding-inline: 24px; }
.dates { list-style: none; padding: 0; font-size: .875rem; line-height: 20px; margin-top: 11px; }
.dates li { position: relative; padding-left: 28px; color: #626262; }
.dates li + li { margin-top: 12px; }
.dates li::before { content: ''; position: absolute; left: 4px; top: 6px; width: 9px; height: 9px; background: #c1c1c1; border-radius: 50%; }
.dates li:not(:last-child)::after { content: ''; position: absolute; left: 8px; top: 15px; height: calc(100% + 4px); border-left: 1px dashed #bbb; }
.dates li.current { color: var(--ink); }
.dates li.current::before { background: var(--orange); }
.dates b { display: inline-block; margin-right: 8px; }
@media (min-width: 1024px) {
  .summary { padding: 40px 24px; }
  .calendar { max-width: 480px; }
  aside { position: sticky; top: calc(var(--nav-height) + 32px); align-self: start; }
}
@media (min-width: 640px) and (max-width: 1023px) {
  .benefits { max-width: 448px; margin-inline: auto; }
}
@media (max-width: 359px) { .summary { padding-inline: 12px; } }
</style>
