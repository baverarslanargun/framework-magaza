<script setup lang="ts">
import { useCartStore } from '~/stores/cart'

const cart = useCartStore()
const { region } = useRegion()
</script>

<template>
  <div>
    <article v-for="item in cart.items" :key="item.id">
      <CartProduct :item="item" :region="region" />
      <div class="actions">
        <QuantitySelector
          :label="'Quantity of ' + item.title"
          :model-value="item.quantity"
          :max="cart.remaining(item.sku, item.stock, item.id)"
          @update:model-value="cart.update(item.id, $event)"
        />
        <button class="link small" :aria-label="'Remove ' + item.title" @click="cart.remove(item.id)">Remove</button>
      </div>
    </article>
    <div v-if="!cart.count" class="empty">
      <AppIcon name="shopping_bag" :size="52" />
      <h2>Your bag is empty</h2>
      <NuxtLink class="btn" to="/marketplace">Shop all products</NuxtLink>
    </div>
  </div>
</template>

<style scoped>
article { padding-block: 24px; border-bottom: 1px solid #ddd; }
.actions { display: flex; align-items: center; gap: 20px; margin-top: 16px; }
.empty { display: grid; padding: 48px 0; place-items: center; gap: 20px; text-align: center; }
.empty h2 { font-size: 1.5rem; }
</style>
