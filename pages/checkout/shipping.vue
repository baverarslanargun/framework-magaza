<script setup lang="ts">
import { useCheckoutStore } from '~/stores/checkout'

definePageMeta({ middleware: ['auth', 'cart-not-empty', 'checkout-step'], layout: 'checkout' })
usePageMeta('Shipping', 'Choose a delivery method.')
const checkout = useCheckoutStore()
const { region } = useRegion()
const problem = ref('')

async function proceed() {
  if (!checkout.method) {
    problem.value = 'Choose a shipping method to continue.'
    return
  }
  await navigateTo('/checkout/payment')
}
</script>

<template>
  <form class="stack" @submit.prevent="proceed">
    <h1>Shipping method</h1>
    <p>{{ checkout.address?.detail }}, {{ checkout.address?.city }} <NuxtLink to="/checkout/address">Change</NuxtLink></p>
    <fieldset class="stack">
      <legend class="sr-only">Delivery options</legend>
      <div v-for="option in checkout.methods" :key="option.id" class="option" :class="{ active: option.id === checkout.shipping }">
        <div>
          <RadioChoice :model-value="checkout.shipping" name="shipping" :value="option.id" :label="option.name" @update:model-value="checkout.selectShipping($event); problem = ''" />
          <p class="small muted">{{ option.estimate }}</p>
        </div>
        <span v-if="option.price === 0">Free</span>
        <PriceText v-else :amount="option.price" :region="region" cents />
      </div>
      <FieldError :message="problem" />
    </fieldset>
    <AppButton type="submit">Continue to payment</AppButton>
  </form>
</template>

<style scoped>
.option { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 16px; border: 1px solid #aaa; border-radius: 12px; }
.option.active { border-color: var(--blue); box-shadow: inset 0 0 0 1px var(--blue); }
</style>
