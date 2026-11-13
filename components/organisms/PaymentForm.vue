<script setup lang="ts">
import type { PaymentForm } from '~/types/checkout'

const { busy, problem, submit } = usePlaceOrder()
const form = ref<PaymentForm>({ method: '', confirmed: false })
const attempted = ref(false)
const errors = computed(() => paymentErrors(form.value))

async function pay() {
  if (busy.value) return
  attempted.value = true
  problem.value = ''
  if (errors.value.method || errors.value.confirmed) return
  if (form.value.method === 'decline') {
    problem.value = 'The demo payment was declined. Choose the approved demo card and try again.'
    return
  }
  const id = await submit()
  if (id) await navigateTo('/orders/' + id, { replace: true })
}
</script>

<template>
  <form class="stack" novalidate @submit.prevent="pay">
    <fieldset class="stack" :disabled="busy">
      <legend>Payment method</legend>
      <p class="muted small">Choose a simulated result. No card details are required.</p>
      <div @change="problem = ''">
        <RadioChoice v-model="form.method" name="payment" label="Demo card (approved)" value="approve" />
        <RadioChoice v-model="form.method" name="payment" label="Demo card (declined)" value="decline" />
        <FieldError v-if="attempted" :message="errors.method" />
      </div>
      <CheckBox v-model="form.confirmed" label="I’ve checked the delivery address and total." />
      <FieldError v-if="attempted" :message="errors.confirmed" />
    </fieldset>
    <FieldError :message="problem" />
    <AppButton type="submit" :busy="busy">Place demo order</AppButton>
    <NuxtLink v-if="problem" to="/cart" class="link">Review your bag</NuxtLink>
  </form>
</template>

<style scoped>
fieldset { padding: 16px 20px; border: 1px solid #ccc; border-radius: 12px; }
legend { font-size: 1.125rem; font-weight: 600; padding-inline: 8px; }
</style>
