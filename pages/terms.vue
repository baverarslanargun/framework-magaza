<script setup lang="ts">
usePageMeta('Terms of Service', 'Read the conditions of this educational storefront.')
const sections = [
  ['Purpose', 'This local project demonstrates a repairable computer store for a web programming course. Framework names, logos and images belong to their respective owners.'],
  ['Using the demo', 'Use a test account. The catalog is a snapshot. Stocks, prices and shipping dates are examples and may differ from the live store.'],
  ['Linked services', 'Official guides, community discussions and full blog articles open on external sites. Those sites have their own terms.'],
]
</script>

<template>
  <PolicyPage title="Terms of Service" :sections="sections">
    <NuxtLink id="sales" class="link" to="/terms-of-sale">Terms of Sale</NuxtLink>
  </PolicyPage>
</template>
