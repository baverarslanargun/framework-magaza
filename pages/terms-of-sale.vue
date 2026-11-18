<script setup lang="ts">
import archive from '~/data/notices/sale.json'
usePageMeta('Framework Terms of Sale', 'See how order totals and simulated purchases work.')
const sections = [
  ['Orders', 'Placing a demo order saves a record in your account. No purchase agreement, payment or delivery is created.'],
  ['Pricing', 'Item prices include the selected options. The delivery fee appears after you choose a shipping method. Your region determines the display currency.'],
  ['Pre-orders', 'The deposit is shown as part of the estimate. The demo never collects a deposit or reserves stock in a real warehouse.'],
]
</script>

<template>
  <PolicyPage title="Framework Terms of Sale" :sections="sections" :archive="archive">
    <NuxtLink class="link" to="/returns">Returns and exchanges</NuxtLink>
  </PolicyPage>
</template>
