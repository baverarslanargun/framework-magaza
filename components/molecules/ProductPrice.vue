<script setup lang="ts">
import type { Region } from '~/types/region'

defineProps<{ price: number; original?: number; region: Region }>()
</script>

<template>
  <div class="row">
    <s v-if="original"><PriceText :amount="original" :region="region" /></s>
    <strong v-if="price"><PriceText :amount="price" :region="region" cents /></strong>
    <span v-else>Price to be announced</span>
  </div>
</template>

<style scoped>
s { color: var(--error); }
strong { font-size: 1.5rem; }
</style>
