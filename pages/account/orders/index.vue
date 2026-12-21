<script setup lang="ts">
definePageMeta({ middleware: 'auth', layout: 'account' })
usePageMeta('Orders', 'Find your previous orders and delivery details.')
const { data, error, status, refresh } = await useOrders()
const { orderRegion } = useRegion()
</script>

<template>
  <section class="stack">
    <h1>Orders</h1>
    <DataStatus :pending="status === 'pending'" :error="!!error" :empty="!data.length" empty-text="You haven’t placed an order yet." @retry="refresh()">
      <template #empty><NuxtLink to="/marketplace" class="btn">Shop all products</NuxtLink></template>
      <OrderCard v-for="order in data" :key="order.id" :order="order" :region="orderRegion(order.currency)">
        <NuxtLink :to="'/account/orders/' + order.id" class="btn outline" :aria-label="'View order ' + order.id">View order</NuxtLink>
      </OrderCard>
    </DataStatus>
  </section>
</template>
