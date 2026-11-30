<script setup lang="ts">
import { useCartStore } from '~/stores/cart'
import { useCheckoutStore } from '~/stores/checkout'

const cart = useCartStore()
const checkout = useCheckoutStore()
const { region } = useRegion()
</script>

<template>
  <aside class="stack">
    <h2>Order summary</h2>
    <div v-for="item in cart.items" :key="item.id" class="item">
      <img :src="item.image" alt="" width="68" height="82">
      <div>
        <strong>{{ item.title }}</strong>
        <p>Qty {{ item.quantity }}</p>
        <p v-if="item.configuration?.batch">{{ item.configuration.batch }} - {{ item.configuration.ships }}</p>
        <details v-if="item.configuration">
          <summary>Configuration</summary>
          <ul><li v-for="line in item.configuration.labels" :key="line">{{ line }}</li></ul>
        </details>
      </div>
      <PriceText :amount="item.price * item.quantity" :region="region" cents />
    </div>
    <div class="line">Subtotal <PriceText :amount="cart.subtotal" :region="region" cents /></div>
    <div class="line">
      Shipping
      <span v-if="checkout.method?.price === 0">Free</span>
      <PriceText v-else-if="checkout.method" :amount="checkout.method.price" :region="region" cents />
      <span v-else>Not selected</span>
    </div>
    <div class="line total">Total <PriceText :amount="checkout.total" :region="region" cents /></div>
    <template v-if="cart.deposit">
      <div class="line">Deposit due today <PriceText :amount="cart.deposit" :region="region" cents /></div>
      <div class="line">Due before shipment <PriceText :amount="checkout.total - cart.deposit" :region="region" cents /></div>
    </template>
    <p v-if="cart.items.some(i => i.preorder)" class="small">Your bag includes a pre-order. Shipping time starts when the batch is ready.</p>
    <p class="muted small">Store demo. No payment or shipment will be made.</p>
  </aside>
</template>

<style scoped>
aside { padding: clamp(16px, 2vw, 32px); background: var(--paper); border-radius: 12px; min-width: 0; }
h2 { font-size: 1.5rem; }
.item { display: grid; grid-template-columns: 64px minmax(0, 1fr) auto; align-items: start; gap: 12px; font-size: .875rem; padding: 16px 0; border-bottom: 1px solid #ddd; overflow-wrap: anywhere; }
img { object-fit: cover; border-radius: 6px; }
.line { display: flex; justify-content: space-between; gap: 12px; }
ul { padding-left: 16px; }
.total { font-size: 1.25rem; font-weight: 600; padding-top: 16px; border-top: 1px solid #ddd; }
@media (max-width: 480px) { .item { grid-template-columns: 44px 1fr; } .item > span { grid-column: 2; } }
</style>
