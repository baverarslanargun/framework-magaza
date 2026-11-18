<script setup lang="ts">
import archive from '~/data/notices/warranty.json'
usePageMeta('Framework Computer B.V. Limited Warranty', 'Find support resources for a computer or a replacement part.')
const sections = [
  ['Identify the product', 'Start with the model, processor generation and order details. Your account shows the configuration recorded when you placed the demo order.'],
  ['Get support', 'Look up your model in the setup and repair guides. The contact form demonstrates how to describe an issue without submitting a warranty claim.'],
  ['Demo coverage', 'This classroom project issues no warranty. Check the original seller’s documents for the terms of a real purchase.'],
]
</script>

<template>
  <PolicyPage title="Framework Computer B.V. Limited Warranty" :sections="sections" :archive="archive">
    <NuxtLink class="link" to="/your-europe-guarantee-rights">Your Europe Guarantee Rights</NuxtLink>
  </PolicyPage>
</template>
