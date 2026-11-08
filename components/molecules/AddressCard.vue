<script setup lang="ts">
import type { Address } from '~/types/account'

defineProps<{ address: Address; selected?: string }>()
defineEmits<{ select: [id: string]; edit: []; remove: [] }>()
</script>

<template>
  <article :class="{ active: selected === address.id }">
    <RadioChoice
      v-if="selected !== undefined" name="address" :model-value="selected" :value="address.id"
      :label="address.title" @update:model-value="$emit('select', $event)"
    />
    <h3 v-else>{{ address.title }}</h3>
    <p>
      {{ address.name }}<br>
      {{ address.detail }}<br>
      {{ address.postalCode }} {{ address.city }}<br>
      <template v-if="address.country">{{ address.country }}<br></template>
      {{ address.phone }}
    </p>
    <div class="row">
      <button class="link" :aria-label="'Edit ' + address.title" @click="$emit('edit')">Edit</button>
      <button v-if="selected === undefined" class="link" :aria-label="'Remove ' + address.title" @click="$emit('remove')">Remove</button>
    </div>
  </article>
</template>

<style scoped>
article { padding: 20px; border: 1px solid #bbb; border-radius: 12px; background: white; }
.active { border-color: var(--blue); box-shadow: inset 0 0 0 1px var(--blue); }
p { margin-block: 12px; }
.row { gap: 20px; font-size: .875rem; }
button { min-height: 36px; }
</style>
