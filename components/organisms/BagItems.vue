<script setup lang="ts">
import { useCartStore } from '~/stores/cart'
import type { Version } from '~/types/configurator'

defineProps<{ versions?: Version[]; reviews?: Map<string, string> }>()
const cart = useCartStore()
const { region } = useRegion()
</script>

<template>
  <div>
    <LoadingBlock v-if="!cart.ready" label="Loading your bag" />
    <p v-if="cart.failed" role="alert">
      Your bag couldn’t be saved. Check your connection.
      <button class="link" @click="cart.persist">Try again</button>
    </p>
    <p v-if="cart.limit" role="alert">{{ cart.limit }}</p>
    <article v-for="item in cart.items" :key="item.id">
      <ComputerInBag v-if="item.configuration && versions" :item="item" :config="item.configuration"
        :region="region" :review="reviews?.get(item.id)" :version="versions.find(version => version.slug === item.slug)" @remove="cart.remove(item.id)"
      >
        <template #photo>
          <NuxtLink :to="'/products/' + item.slug">
            <img class="computer-photo" :src="item.image" :alt="item.title" width="96" height="116">
          </NuxtLink>
        </template>
        <template #quantity>
          <QuantitySelector
            v-if="item.quantity > 1"
            :label="'Quantity of ' + item.title" :model-value="item.quantity"
            :max="cart.remaining(item.sku, item.stock, item.id, item.preorder)"
            @update:model-value="cart.update(item.id, $event)"
          />
        </template>
        <template #edit>
          <NuxtLink class="edit" :to="{ path: '/configure/' + item.configuration.model, query: { product: item.slug, edit: item.id } }">
            Edit configuration
          </NuxtLink>
        </template>
      </ComputerInBag>
      <template v-else>
        <CartProduct :item="item" :region="region" :href="'/products/' + item.slug" @open="$router.push($event)">
          <template v-if="item.configuration" #edit>
            <NuxtLink :to="{ path: '/configure/' + item.configuration.model, query: { product: item.slug, edit: item.id } }">
              Edit configuration
            </NuxtLink>
          </template>
        </CartProduct>
        <div class="actions">
          <QuantitySelector
            :label="'Quantity of ' + item.title"
            :model-value="item.quantity"
            :max="cart.remaining(item.sku, item.stock, item.id, item.configuration ? item.preorder : undefined)"
            @update:model-value="cart.update(item.id, $event)"
          />
          <button class="link small" :aria-label="'Remove ' + item.title" @click="cart.remove(item.id)">Remove</button>
        </div>
      </template>
    </article>
    <div v-if="cart.ready && !cart.count" class="empty">
      <AppIcon name="shopping_bag" :size="52" />
      <h2>Your bag is empty</h2>
      <NuxtLink class="btn" to="/marketplace">Shop all products</NuxtLink>
    </div>
  </div>
</template>

<style scoped>
article { padding-block: 24px; border-bottom: 1px solid #ccc; }
article:first-of-type { border-top: 1px solid #282524; }
article:last-of-type { border-bottom-color: #282524; }
.computer-photo { border: 1px solid var(--paper); border-radius: 8px; width: 100%; aspect-ratio: 1056 / 1290; object-fit: cover; }
.edit { justify-self: start; color: #476766; font-weight: 500; scroll-margin-block: 80px; }
@media (width < 1024px) {
  .edit { display: flex; align-items: center; min-height: 44px; margin-block: -10px; }
}
[role=alert] { padding-block: 16px; color: var(--error); }
.actions { display: flex; align-items: center; gap: 20px; margin-top: 16px; }
.empty { display: grid; padding: 48px 0; place-items: center; gap: 20px; text-align: center; }
.empty h2 { font-size: 1.5rem; }
</style>
