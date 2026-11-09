<script setup lang="ts">
import { useCheckoutStore } from '~/stores/checkout'

definePageMeta({ middleware: ['auth', 'cart-not-empty'], layout: 'checkout' })
usePageMeta('Delivery address', 'Choose where your order should go.')
const checkout = useCheckoutStore()
const { data, status, error, refresh } = await useAddresses()
const selected = ref(checkout.address?.id || '')
const problem = ref('')

watch(data, (items) => {
  if (!items.some(item => item.id === selected.value)) selected.value = items[0]?.id || ''
}, { immediate: true })

async function proceed() {
  const address = data.value.find(item => item.id === selected.value)
  if (!address) {
    problem.value = 'Add or select a delivery address to continue.'
    return
  }
  checkout.selectAddress(address)
  await navigateTo('/checkout/shipping')
}
</script>

<template>
  <section class="stack">
    <h1>Delivery address</h1>
    <DataStatus :pending="status === 'pending'" :error="!!error" @retry="refresh()">
      <AddressBook :items="data" :selected="selected" @change="data = $event" @select="selected = $event; problem = ''" />
      <FieldError :message="problem" />
      <AppButton @click="proceed">Continue to shipping</AppButton>
    </DataStatus>
  </section>
</template>
