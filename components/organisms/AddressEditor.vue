<script setup lang="ts">
import type { Address } from '~/types/account'

const props = defineProps<{ initial?: Address; busy: boolean; message: string }>()
const emit = defineEmits<{ close: []; save: [address: Address] }>()
const { validate, errors } = useFormValidation<Address>()
const { regions, region } = useRegion()
const countries = regions.map(item => ({ value: item.country, label: item.country }))
const form = ref({
  title: '', name: '', detail: '', city: '', phone: '', id: '',
  ...props.initial,
  postalCode: props.initial?.postalCode ?? '',
  country: props.initial?.country ?? region.value.country,
})

function submit() {
  if (props.busy || !validate(addressErrors(form.value))) return
  const { id, title, name, detail, city, phone, postalCode, country } = form.value
  emit('save', {
    id: id || crypto.randomUUID(), title: title.trim(), name: name.trim(), detail: detail.trim(),
    city: city.trim(), phone: phone.trim(), postalCode: postalCode.trim(), country,
  })
}
</script>

<template>
  <PanelShell :title="initial ? 'Edit address' : 'Add address'" @close="$emit('close')">
    <form class="stack" novalidate @submit.prevent="submit">
      <FormField v-model="form.title" label="Address name" placeholder="Home" maxlength="40" :error="errors.title" />
      <FormField v-model="form.name" label="Full name" autocomplete="name" maxlength="100" :error="errors.name" />
      <FormField v-model="form.detail" label="Street address" autocomplete="street-address" maxlength="180" :error="errors.detail" />
      <div class="city">
        <FormField v-model="form.city" label="City" autocomplete="address-level2" maxlength="80" :error="errors.city" />
        <FormField v-model="form.postalCode" label="Postal code" autocomplete="postal-code" maxlength="12" :error="errors.postalCode" />
      </div>
      <ChoiceSelect v-model="form.country" label="Country" :options="countries" />
      <FormField v-model="form.phone" type="tel" autocomplete="tel" label="Phone number" maxlength="28" :error="errors.phone" />
      <FieldError :message="message" />
      <AppButton type="submit" :busy="busy">Save address</AppButton>
    </form>
  </PanelShell>
</template>

<style scoped>
.city { display: grid; gap: 12px; }
@media (min-width: 480px) { .city { grid-template-columns: 1.2fr 1fr; } }
</style>
