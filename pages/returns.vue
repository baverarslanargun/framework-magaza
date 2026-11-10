<script setup lang="ts">
usePageMeta('Returns and exchanges', 'Explore the example return and exchange process.')
const sections = [
  ['30-day return guarantee', 'The storefront illustrates a 30-day return period. Demo orders have no physical shipment and cannot generate return labels or refunds.'],
  ['Find your order', 'Open Orders in your account. Check the product, configuration and delivery address. Keep the order number handy.'],
  ['Request help', 'For a practice request, select Orders and shipping in the contact form and describe the problem with sample information.'],
]
</script>

<template>
  <PolicyPage title="Returns and exchanges" :sections="sections">
    <NuxtLink class="link" to="/account/orders">Find an order</NuxtLink>
  </PolicyPage>
</template>
