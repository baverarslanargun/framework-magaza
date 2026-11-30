<script setup lang="ts">
import type { Region } from '~/types/region'

defineProps<{ deposit: number; total: number; region: Region }>()
</script>

<template>
  <div class="deposit">
    <div>
      <span>Deposit Due Today <b>100% Refundable</b></span>
      <strong><PriceText :amount="deposit" :region="region" cents /></strong>
    </div>
    <div>
      <span>Remaining amount due<br>before shipment</span>
      <PriceText :amount="total - deposit" :region="region" cents />
    </div>
  </div>
</template>

<style scoped>
.deposit { background: white; padding-inline: 16px; border-radius: 8px; }
.deposit div { display: flex; justify-content: space-between; gap: 8px; padding-block: 16px; }
.deposit div + div { border-top: 1px solid #e6e5e4; }
b { display: block; font-size: .75rem; line-height: 20px; color: #476766; }
@media (max-width: 359px) { .deposit div { flex-wrap: wrap; } }
</style>
