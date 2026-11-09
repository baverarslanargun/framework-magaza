<script setup lang="ts">
import type { PaymentForm } from '~/types/checkout'

const { validate, errors } = useFormValidation<PaymentForm>()
const { busy, problem, submit } = usePlaceOrder()
const form = ref<PaymentForm>({ method: '', confirmed: false })

async function pay() {
  problem.value = ''
  if (!validate({
    method: form.value.method ? '' : 'Select a demo card.',
    confirmed: form.value.confirmed ? '' : 'Confirm the delivery address and total to continue.',
  })) return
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
      <div>
        <RadioChoice v-model="form.method" name="payment" label="Demo card (approved)" value="approve" />
        <RadioChoice v-model="form.method" name="payment" label="Demo card (declined)" value="decline" />
        <FieldError :message="errors.method" />
      </div>
      <CheckBox v-model="form.confirmed" label="I’ve checked the delivery address and total." />
      <FieldError :message="errors.confirmed" />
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
