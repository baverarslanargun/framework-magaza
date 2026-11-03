<script setup lang="ts">
import type { StockStatus } from '~/types/catalog'

defineProps<{ status: StockStatus }>()
const labels: Record<StockStatus, string> = {
  available: 'In stock',
  preorder: 'Pre-order',
  'sold-out': 'Out of stock',
  'coming-soon': 'Coming soon',
}
</script>

<template>
  <span class="badge" :class="status">{{ labels[status] }}</span>
</template>

<style scoped>
.badge {
  display: inline-block; font-size: .75rem; line-height: 1.35;
  border-radius: 4px; background: #e8eeee; color: #355658;
  font-weight: 500; padding: 4px 8px;
}
.sold-out, .coming-soon { background: #f4f4f2; color: #454544; }
.available { color: #215939; background: #e6f4ea; }
</style>
