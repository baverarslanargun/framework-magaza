<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
usePageMeta('Order confirmation', 'Check the details of your demo order.')
const route = useRoute()
const { orderRegion } = useRegion()
const { data, status, error, refresh } = await useOrders()
const order = computed(() => data.value.find(item => item.id === route.params.id))
const region = computed(() => orderRegion(order.value?.currency))
</script>

<template>
  <main class="wrap section">
    <DataStatus :pending="status === 'pending'" :error="!!error" :empty="!order" empty-text="No order found for this account." @retry="refresh()">
      <template #empty><NuxtLink to="/account/orders">See your orders</NuxtLink></template>
      <div v-if="order" class="stack confirmation">
        <AppIcon name="check_circle" :size="56" />
        <h1>Order confirmed</h1>
        <strong>{{ order.id }}</strong>
        <p>Thank you, {{ order.address.name }}. Your demo order is saved in your account.</p>
        <p>{{ order.method }} shipping to {{ order.address.city }}</p>
        <p>Total <PriceText :amount="order.total" :region="region" cents /></p>
        <p v-if="order.deposit">
          Deposit <PriceText :amount="order.deposit" :region="region" cents />.
          Balance before shipment <PriceText :amount="order.total - order.deposit" :region="region" cents />.
        </p>
        <p class="muted small">No money was charged. Nothing will be shipped.</p>
        <NuxtLink :to="'/account/orders/' + order.id" class="btn">View order</NuxtLink>
        <NuxtLink to="/marketplace" class="link">Continue shopping</NuxtLink>
      </div>
    </DataStatus>
  </main>
</template>

<style scoped>
main { max-width: 760px; min-height: 65vh; }
.confirmation { align-items: center; text-align: center; }
.confirmation > :deep(.icon) { color: #295e39; }
.btn { margin-top: 20px; }
</style>
