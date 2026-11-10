<script setup lang="ts">
import type { Product } from '~/types/catalog'
import { useCartStore } from '~/stores/cart'
import { useUiStore } from '~/stores/ui'
import { useFavoritesStore } from '~/stores/favorites'

const props = defineProps<{ product: Product }>()
const { region } = useRegion()
const cart = useCartStore()
const ui = useUiStore()
const favorites = useFavoritesStore()
const quantity = ref(1)
const help = ref(false)
const remaining = computed(() => cart.remaining(props.product.sku, props.product.stock))

function reserve() {
  if (cart.add(props.product, quantity.value)) {
    quantity.value = 1
    ui.open('cart')
  }
}
</script>

<template>
  <div class="stack offer">
    <div><strong>{{ product.title }}</strong><br>US English ANSI</div>
    <div class="stack box">
      <div class="row">
        <QuantitySelector v-model="quantity" :max="remaining" label="Quantity" />
        <div>
          <span class="muted small">Est. total</span><br>
          <strong><PriceText :amount="product.price * quantity" :region="region" cents /></strong>
        </div>
      </div>
      <AppButton :disabled="remaining < quantity" @click="reserve">
        {{ remaining ? 'Add pre-order to Bag' : 'All available units are in your bag' }}
      </AppButton>
      <FavoriteButton :title="product.title" :saved="favorites.skus.includes(product.sku)" @toggle="favorites.toggle(product.sku)" />
      <div class="row small">
        <button class="link" @click="help = true">How do pre-orders work?</button>
        <span>Batch 16 • Ships Q2</span>
      </div>
    </div>
    <p class="row small"><AppIcon name="info" :size="18" />Cancel your pre-order before shipment for a full refund.</p>
    <PanelShell v-if="help" title="How do pre-orders work?" @close="help = false">
      <p>Orders ship in batches. The date shown is an estimate for the current batch. You can review your selection before placing the order.</p>
      <p class="small muted">This is a store demo. No payment is taken and nothing will be shipped.</p>
    </PanelShell>
  </div>
</template>

<style scoped>
.offer { margin-top: 40px; }
.box { padding: 24px; border: 1px solid #e6e6e6; border-radius: 12px; background: var(--paper); }
.row { justify-content: space-between; }
p.row { justify-content: flex-start; flex-wrap: nowrap; margin-top: 20px; }
p :deep(span) { flex-shrink: 0; }
@media (max-width: 480px) { .box { padding: 16px; } }
</style>
