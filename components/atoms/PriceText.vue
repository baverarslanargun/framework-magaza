<script setup lang="ts">
import type { Region } from '~/types/region'

defineProps<{ amount: number; region: Region; cents?: boolean }>()
</script>

<template>
  <span class="amount">{{ formatPrice(amount, region, cents) }}</span>
</template>

<style scoped>
.amount { white-space: nowrap; font-variant-numeric: tabular-nums; }
</style>
