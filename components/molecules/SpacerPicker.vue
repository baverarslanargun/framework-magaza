<script setup lang="ts">
import type { HardwareOption } from '~/types/configurator'
import type { Region } from '~/types/region'

defineProps<{
  name: string
  options: (HardwareOption & { icon?: string })[]
  value?: string
  region: Region
}>()
defineEmits<{ choose: [item: HardwareOption] }>()
</script>

<template>
  <fieldset>
    <legend>Choose {{ name.toLowerCase() }}</legend>
    <div>
      <label v-for="item in options" :key="item.label">
        <input type="radio" :name="name" :checked="item.label === value" :value="item.label" @change="$emit('choose', item)">
        <img v-if="item.icon" width="32" height="32" :src="item.icon" alt="">
        <b>{{ item.label }}</b>
        <span>+<PriceText :amount="item.price" :region="region" /></span>
      </label>
    </div>
  </fieldset>
</template>

<style scoped>
fieldset { position: relative; margin-top: 20px; min-width: 0; }
legend { font-weight: 600; margin-bottom: 8px; }
div { display: flex; flex-wrap: wrap; gap: 10px; }
label {
  position: relative; width: 92px; cursor: pointer; display: flex; flex-direction: column;
  align-items: center; padding: 8px 2px; border: 1px solid #c2bebc; border-radius: 8px; text-align: center;
}
label:has(:checked) { border-color: #e76235; box-shadow: 0 0 0 2px #e76235; background: var(--paper); }
label:has(:focus-visible) { outline: 2px solid #1169e6; outline-offset: 4px; }
input { position: absolute; width: 100%; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
img { margin-bottom: 8px; border-radius: 50%; }
b { overflow-wrap: anywhere; max-width: 100%; margin-bottom: 2px; }
span { margin-top: auto; }
@media (max-width: 767px) {
  label { width: min(45%, 92px); font-size: .875rem; line-height: 20px; }
}
@media (forced-colors: active) {
  input { position: static; opacity: 1; width: auto; }
}
</style>
