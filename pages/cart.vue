<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'
import { useCartStore } from '~/stores/cart'

const cart = useCartStore()
const auth = useAuthStore()
const { region } = useRegion()
useSeoMeta({ title: 'Shopping bag', robots: 'noindex' })
</script>

<template>
  <main v-if="!cart.count" class="store-form empty">
    <div>
      <h1>Your Bag</h1>
      <p v-if="!auth.signedIn"><NuxtLink to="/login?next=/cart">Sign in</NuxtLink> to restore any saved items, otherwise continue shopping.</p>
      <p v-else>Your bag is empty.</p>
      <NuxtLink class="btn outline" to="/marketplace">Continue Shopping</NuxtLink>
    </div>
  </main>
  <main v-else class="wrap section">
    <h1>Shopping bag</h1>
    <div class="bag">
      <BagItems />
      <aside class="stack">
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
.empty h1 { font-size: 1.25rem; line-height: 28px; padding-bottom: 16px; border-bottom: 1px solid; }
.empty p { margin-block: 24px; }
@media (min-width: 768px) { .empty h1 { font-size: 1.5rem; line-height: 32px; } }
.wrap { max-width: 1100px; min-height: 65vh; }
.bag { display: grid; gap: 48px; margin-top: 32px; }
aside { padding: 24px; background: var(--wash); border-radius: 12px; align-self: start; }
h2 { font-size: 1.5rem; }
.price { display: flex; justify-content: space-between; }
@media (min-width: 900px) { .bag { grid-template-columns: 1.6fr 1fr; } }
</style>
