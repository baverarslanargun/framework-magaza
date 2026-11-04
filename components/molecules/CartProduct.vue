<script setup lang="ts">
import type { CartItem } from '~/types/cart'
import type { Region } from '~/types/region'

defineProps<{ item: CartItem; region: Region }>()
</script>

<template>
  <div class="cart-product">
    <NuxtLink :to="'/products/' + item.slug" :aria-label="item.title">
      <img :src="item.image" alt="" width="96" height="116">
    </NuxtLink>
    <div>
      <NuxtLink :to="'/products/' + item.slug">{{ item.title }}</NuxtLink>
      <p v-if="item.preorder">Pre-order</p>
      <details v-if="item.configuration">
        <summary>Configuration</summary>
        <ul><li v-for="line in item.configuration.labels" :key="line">{{ line }}</li></ul>
        <NuxtLink :to="{ path: '/configure/' + item.configuration.model, query: { edit: item.id } }">
          Edit configuration
        </NuxtLink>
      </details>
      <strong><PriceText :amount="item.price * item.quantity" :region="region" cents /></strong>
    </div>
  </div>
</template>

<style scoped>
.cart-product { display: grid; grid-template-columns: min(28%, 120px) 1fr; gap: 20px; }
img { width: 100%; aspect-ratio: 1056 / 1290; object-fit: cover; border-radius: 8px; }
div > a { font-weight: 500; text-decoration: none; }
a:hover { text-decoration: underline; }
strong { display: block; margin-top: 12px; }
p, details { font-size: .875rem; margin-top: 6px; }
ul { padding-left: 18px; margin-block: 10px; }
</style>
