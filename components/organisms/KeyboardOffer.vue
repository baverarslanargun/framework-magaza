<script setup lang="ts">
import questions from '~/data/preorder.json'
import type { Product } from '~/types/catalog'
import { useCartStore } from '~/stores/cart'
import { useUiStore } from '~/stores/ui'
import { useFavoritesStore } from '~/stores/favorites'

const props = defineProps<{ product: Product; compact?: boolean }>()
const { region } = useRegion()
const cart = useCartStore()
const ui = useUiStore()
const favorites = useFavoritesStore()
const quantity = defineModel<number>({ required: true })
const help = ref(false)
const timeline = ref(false)
const remaining = computed(() => cart.remaining(props.product.sku, props.product.stock))

function reserve() {
  if (cart.add(props.product, quantity.value)) {
    quantity.value = 1
    ui.open('cart')
  }
}
</script>

<template>
  <aside v-if="compact" class="compact" aria-label="Pre-order summary">
    <div><span>Est. total</span><strong><PriceText :amount="product.price * quantity" :region="region" cents /></strong></div>
    <button aria-label="Deposit details" @click="help = true">
      <span>Deposit</span>
      <strong><PriceText :amount="50 * quantity" :region="region" cents /> <AppIcon name="info_outline" :size="16" /></strong>
    </button>
    <button aria-haspopup="dialog" @click="timeline = true"><span>Batch 16</span><strong>Ships Q2</strong></button>
    <AppButton :disabled="remaining < quantity" @click="reserve">
      {{ remaining ? 'Add pre-order to bag' : 'All available units are in your bag' }}
    </AppButton>
  </aside>
  <div v-else id="keyboard-order" class="stack offer" tabindex="-1">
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
        <button class="link" aria-haspopup="dialog" @click="timeline = true">Batch 16 - Ships Q2</button>
      </div>
    </div>
    <p class="row small"><AppIcon name="info" :size="18" />Cancel your pre-order before shipment for a full refund.</p>
  </div>
  <PanelShell v-if="help" title="How do pre-orders work?" @close="help = false">
    <p>A pre-order reserves a spot in a production batch. The date shown is an estimate for the current batch.</p>
    <h3>How much is the deposit?</h3>
    <p>The estimate includes a deposit of <PriceText :amount="50" :region="region" cents /> per keyboard. The deposit counts toward the total.</p>
    <p class="small muted">This is a store demo. No payment is taken and nothing will be shipped.</p>
    <h3>FAQs</h3>
    <QuestionList @open="$router.push($event)" :items="questions" />
    <template #footer><AppButton @click="help = false">Close</AppButton></template>
  </PanelShell>
  <PanelShell v-if="timeline" title="Batch timelines" @close="timeline = false">
    <ol class="batches">
      <li v-for="n in 17" :key="n" :aria-current="n === 16 ? 'step' : undefined">
        <strong>Batch {{ n }}</strong>
        <span>Ships {{ n <= 10 ? 'Q1' : 'Q2' }}{{ n < 16 ? ' - Sold Out' : '' }}</span>
      </li>
    </ol>
    <template #footer><AppButton @click="timeline = false">Close</AppButton></template>
  </PanelShell>
</template>

<style scoped>
.batches { padding: 0; margin: 0; list-style: none; }
.batches li { display: flex; gap: 12px; justify-content: space-between; padding: 14px 8px; border-bottom: 1px solid var(--line); }
.batches li[aria-current] { background: #ffe7d9; color: #25140b; }
.offer { margin-top: 40px; }
.compact { display: flex; align-items: center; gap: 24px; padding-right: var(--gutter); flex-shrink: 0; }
.compact > :not(.btn) { font-size: .75rem; }
.compact strong { font-size: .875rem; display: flex; align-items: center; gap: 4px; }
.box { padding: 24px; border: 1px solid #e6e6e6; border-radius: 12px; background: var(--paper); }
.row { justify-content: space-between; }
p.row { justify-content: flex-start; flex-wrap: nowrap; margin-top: 20px; }
p :deep(span) { flex-shrink: 0; }
@media (max-width: 480px) { .box { padding: 16px; } }
@media (max-width: 1023px) {
  .compact {
    position: fixed; inset: auto 0 0; justify-content: space-between; gap: 6px; flex-wrap: wrap;
    background: var(--paper); border-top: 1px solid var(--line); padding: 8px var(--gutter) max(8px, env(safe-area-inset-bottom));
  }
  .compact .btn { flex: 1 0 100%; }
}
</style>
