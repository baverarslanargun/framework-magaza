<script setup lang="ts">
import { useCartStore } from '~/stores/cart'

const cart = useCartStore()
const { region } = useRegion()
useSeoMeta({ title: 'Shopping bag', robots: 'noindex' })
</script>

<template>
  <main class="wrap section">
    <h1>Shopping bag</h1>
    <div :class="{ bag: cart.count }">
      <BagItems />
      <aside v-if="cart.count" class="stack">
        <h2>Order summary</h2>
        <div class="price">Subtotal <strong><PriceText :region="region" :amount="cart.subtotal" cents /></strong></div>
        <p class="small">Shipping is calculated at checkout.</p>
        <NuxtLink class="btn" to="/checkout/address">Checkout</NuxtLink>
        <NuxtLink class="btn outline" to="/marketplace">Continue shopping</NuxtLink>
      </aside>
    </div>
  </main>
</template>

<style scoped>
main { max-width: 1100px; min-height: 65vh; }
.bag { display: grid; gap: 48px; margin-top: 32px; }
aside { padding: 24px; background: var(--wash); border-radius: 12px; align-self: start; }
h2 { font-size: 1.5rem; }
.price { display: flex; justify-content: space-between; }
@media (min-width: 900px) { .bag { grid-template-columns: 1.6fr 1fr; } }
</style>
