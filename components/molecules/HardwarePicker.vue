<script setup lang="ts">
import type { OptionGroup } from '~/types/configurator'
import type { Region } from '~/types/region'

defineProps<{ group: OptionGroup; modelValue: string; region: Region }>()
defineEmits<{ 'update:modelValue': [option: string] }>()
</script>

<template>
  <details>
    <summary>
      <div><h3>{{ group.name }}</h3><span class="small">{{ modelValue }}</span></div>
      <AppIcon name="expand_more" />
    </summary>
    <fieldset class="stack">
      <legend class="sr-only">{{ group.name }}</legend>
      <label v-for="item in group.options" :key="item.label">
        <input
          type="radio" :name="group.name" :checked="item.label === modelValue"
          @change="$emit('update:modelValue', item.label)"
        >
        <ColorSwatch :name="item.label" />
        <span>{{ item.label }}</span>
        <strong v-if="item.price">+<PriceText :amount="item.price" :region="region" /></strong>
        <span v-else class="small muted">Included</span>
      </label>
    </fieldset>
  </details>
</template>

<style scoped>
details { border-top: 1px solid #bbb; }
summary { display: flex; justify-content: space-between; align-items: center; padding: 24px 0; gap: 16px; }
summary::-webkit-details-marker { display: none; }
details[open] summary > span { transform: rotate(180deg); }
fieldset { padding: 4px 4px 24px; }
label { display: flex; align-items: center; gap: 10px; cursor: pointer; border: 1px solid #bdbdbd; border-radius: 8px; padding: 14px; font-size: .875rem; }
label:has(:checked) { border-color: var(--blue); box-shadow: inset 0 0 0 1px var(--blue); }
label > :last-child { margin-left: auto; flex-shrink: 0; }
input { accent-color: var(--blue); min-width: 18px; height: 18px; margin: 0; }
</style>
