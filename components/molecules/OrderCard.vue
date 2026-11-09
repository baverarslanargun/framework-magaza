<script setup lang="ts">
import type { Order } from '~/types/account'
import type { Region } from '~/types/region'

defineProps<{ order: Order; region: Region }>()
</script>

<template>
  <article class="stack">
    <div class="row heading">
      <h2>Order {{ order.id }}</h2>
      <time :datetime="order.created">{{ orderDate(order.created) }}</time>
    </div>
    <div v-for="line in order.lines" :key="line.key" class="row line">
      <img v-if="typeof line.image === 'string'" :src="line.image" alt="" width="50" height="60">
      <AppIcon v-else name="inventory_2" :size="40" />
      <p>{{ line.quantity }} × {{ line.name }}</p>
    </div>
    <div class="row heading">
      <strong>Total <PriceText :amount="order.total" :region="region" cents /></strong>
      <NuxtLink :to="'/account/orders/' + order.id" class="btn outline" :aria-label="'View order ' + order.id">View order</NuxtLink>
    </div>
  </article>
</template>

<style scoped>
article { padding: 20px; border-radius: 12px; border: 1px solid #ccc; }
.heading { justify-content: space-between; }
h2 { font-size: 1.25rem; }
time { font-size: .875rem; color: var(--quiet); }
.line { flex-wrap: nowrap; }
img { object-fit: cover; border-radius: 6px; flex: none; }
</style>
