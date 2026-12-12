<script setup lang="ts">
definePageMeta({ middleware: 'auth', layout: 'account' })
usePageMeta('Order details', 'See the products, shipping and total for your order.')
const id = String(useRoute().params.id)
const { data, error, status, refresh } = await useOrders()
const order = computed(() => data.value.find(item => item.id === id))
const { orderRegion } = useRegion()
const region = computed(() => orderRegion(order.value?.currency))
</script>

<template>
  <section class="stack">
    <NuxtLink class="link small" to="/account/orders">All orders</NuxtLink>
    <DataStatus :pending="status === 'pending'" :error="!!error" :empty="!order" empty-text="No order found for this account." @retry="refresh()">
      <template v-if="order">
        <h1>Order <span>{{ order.id }}</span></h1>
        <p>{{ orderDate(order.created) }} <span class="muted">(demo)</span></p>
        <div class="delivery">
          <div>
            <h2>Delivery address</h2>
            <p>{{ order.address.name }}<br>{{ order.address.detail }}<br>{{ order.address.postalCode }} {{ order.address.city }} {{ order.address.country }}</p>
          </div>
          <div>
            <h2>Shipping</h2>
            <p>{{ order.method }}</p>
          </div>
        </div>
        <article v-for="line in order.lines" :key="line.key">
          <img v-if="typeof line.image === 'string'" :src="line.image" alt="" width="84" height="104">
          <AppIcon v-else name="inventory_2" :size="48" />
          <div>
            <NuxtLink v-if="order.currency" :to="'/products/' + line.slug">{{ line.name }}</NuxtLink>
            <strong v-else>{{ line.name }}</strong>
            <p class="small">Qty {{ line.quantity }}</p>
            <p v-if="line.batch" class="small">{{ line.batch }} - {{ line.ships }}</p>
            <p v-if="line.options" class="small options">{{ line.options }}</p>
          </div>
          <PriceText :amount="line.quantity * line.unit" :region="region" cents />
        </article>
        <div class="row">Shipping <PriceText :amount="order.shipping" :region="region" cents /></div>
        <strong class="row total">Total <PriceText :amount="order.total" :region="region" cents /></strong>
        <template v-if="order.deposit">
          <div class="row">Deposit <PriceText :amount="order.deposit" :region="region" cents /></div>
          <div class="row">Balance before shipment <PriceText :amount="order.total - order.deposit" :region="region" cents /></div>
        </template>
        <p class="small muted">This is a demo order. No payment or shipment was made.</p>
      </template>
    </DataStatus>
  </section>
</template>

<style scoped>
h2 { font-size: 1.125rem; margin-bottom: 8px; }
h1 span { display: inline-block; max-width: 100%; }
.delivery { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 20px; padding: 24px; background: var(--wash); border-radius: 12px; }
article { display: grid; grid-template-columns: 84px minmax(0, 1fr) auto; gap: 20px; padding-block: 16px; border-bottom: 1px solid #ddd; }
img { border-radius: 8px; object-fit: cover; }
.options { white-space: pre-line; margin-top: 12px; }
.row { justify-content: space-between; }
.total { font-size: 1.25rem; }
@media (max-width: 600px) {
  h1 { font-size: clamp(1.375rem, 6.7vw, 1.875rem); }
  article { grid-template-columns: 64px minmax(0, 1fr); gap: 12px; }
  article > span:last-child { grid-column: 2; }
}
</style>
