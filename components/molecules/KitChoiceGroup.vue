<script setup lang="ts">
import type { KitGroup } from '~/types/api'
import type { Region } from '~/types/region'

defineProps<{ group: KitGroup; modelValue: number; region: Region }>()
defineEmits<{ 'update:modelValue': [index: number] }>()
const id = useId()
</script>

<template>
  <div role="radiogroup" :aria-labelledby="id" :aria-describedby="id + '-help'">
    <h2 :id="id">{{ group.title }}</h2>
    <p :id="id + '-help'">{{ group.help }}</p>
    <label v-for="(option, index) in group.options" :key="index">
      <input
        type="radio"
        :name="id"
        :disabled="group.disabled"
        :checked="index === modelValue"
        @change="$emit('update:modelValue', index)"
      >
      <strong>{{ option.label }}<template v-if="option.cpu"><br>{{ option.cpu }}</template></strong>
      <span v-if="option.price" class="price">
        <s v-if="option.previousPrice">
          <span class="sr-only">Original price</span>
          <PriceText :amount="option.previousPrice" :region="region" cents />
        </s>
        <span v-if="option.previousPrice" class="sr-only">Sale price</span>
        <PriceText :amount="option.price" :region="region" cents />
      </span>
    </label>
  </div>
</template>

<style scoped>
h2 { font-size: 1rem; line-height: 24px; }
p { color: #656565; margin-bottom: 8px; }
label {
  display: flex; align-items: center; gap: 8px; padding: 20px;
  border-radius: 8px; border: 1px solid #c2bebc; cursor: pointer;
}
label + label { margin-top: 16px; }
input {
  appearance: none; flex: none; margin: 0; width: 20px; height: 20px;
  border-radius: 50%; border: 2px solid #6d6d6d;
}
input:enabled:checked {
  border-color: #e76235;
  background: radial-gradient(circle, #e76235 0 5px, transparent 5.5px);
}
label:has(:enabled:checked) { border-color: #e76235; box-shadow: 0 0 0 1.5px #e76235; background: var(--paper); }
label:has(:enabled):hover { border-color: #e76235; }
label:has(:disabled) { background: rgb(42 36 34 / 12%); color: rgb(42 36 34 / 72%); cursor: not-allowed; }
.price { margin-left: auto; display: flex; flex-wrap: wrap; column-gap: 5px; }
.price :deep(.amount) { font-variant-numeric: normal; }
s { color: #961915; }
@media (width < 365px) {
  label { padding: 16px 12px; }
}
</style>
