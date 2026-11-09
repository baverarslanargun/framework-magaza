<script setup lang="ts">
import { useCheckoutStore } from '~/stores/checkout'

definePageMeta({ middleware: ['auth', 'cart-not-empty', 'checkout-step'], layout: 'checkout' })
usePageMeta('Payment', 'Review your address and place a demo order.')
const checkout = useCheckoutStore()
</script>

<template>
  <section class="stack">
    <h1>Review and pay</h1>
    <div v-if="checkout.address" class="delivery">
      <strong>Deliver to {{ checkout.address.name }}</strong>
      <p>{{ checkout.address.detail }}, {{ checkout.address.postalCode }} {{ checkout.address.city }}</p>
      <p>{{ checkout.method?.name }} shipping</p>
    </div>
    <PaymentForm />
  </section>
</template>

<style scoped>
.delivery { padding-block: 12px; border-bottom: 1px solid #ddd; }
</style>
