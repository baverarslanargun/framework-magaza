<script setup lang="ts">
import type { BundlePart } from '~/types/configurator'
import type { Region } from '~/types/region'

const props = defineProps<{ part: BundlePart; extras: string[]; region: Region; locked?: boolean; invalid?: boolean; nativeColors?: boolean }>()
const emit = defineEmits<{ update: [extras: string[], preview?: string]; details: [] }>()
const selected = computed(() => selectedParts(props.extras, props.part))
const single = computed(() => props.part.max === 1)
const title = computed(() => props.part.name)
const checkId = useId()

function quantity(value: number) {
  emit('update', changeCount(props.extras, props.part, value), value ? props.part.preview : '')
}

function setColor(index: number, slug: string) {
  const values = [...selected.value]
  values[index] = slug || pendingColor(props.part)
  const preview = props.part.items.find(item => item.slug === slug)?.preview
  emit('update', replaceParts(props.extras, props.part, values), preview)
}
</script>

<template>
  <div class="part" :class="{ picked: selected.length, pending: selected.includes(pendingColor(part)), locked, single }">
    <div class="row-main">
      <input v-if="single" :id="checkId" type="checkbox" :checked="!!selected.length" :disabled="locked"
        @change="quantity(($event.target as HTMLInputElement).checked ? 1 : 0)">
      <img v-if="part.icon" :src="part.icon" alt="" width="20" height="20">
      <div class="title">
        <label :for="checkId">
          {{ title }}
          <span v-if="title.startsWith('USB-')" class="tag">New colors available</span>
        </label>
        <button v-if="title !== 'USB-C' && !['sleeve', 'stylus'].includes(part.kind)"
          class="details" :aria-label="title + ' details'" aria-haspopup="dialog" @click="$emit('details')">
          <AppIcon name="info" :size="14" /> Details
        </button>
      </div>
      <div v-if="!single" class="quantity">
        <select :id="checkId" :value="selected.length" :aria-label="title + ' quantity'" :disabled="locked"
          @change="quantity(Number(($event.target as HTMLSelectElement).value))">
          <option v-for="number in part.max + 1" :key="number" :value="number - 1">{{ number - 1 }}</option>
        </select>
        <AppIcon name="expand_more" :size="18" />
      </div>
      <span class="price">+<PriceText :amount="part.price" :region="region" /></span>
    </div>
    <template v-if="part.items.length > 1">
      <FinishMenu v-for="(value, index) in selected" :key="index" :value="value"
        :label="title + ' ' + (index + 1)" :options="part.items" :disabled="locked" :native="nativeColors"
        :invalid="invalid && value === pendingColor(part)" @select="setColor(index, $event)"
      />
    </template>
  </div>
</template>

<style scoped>
.part { border: 1px solid #c2bebc; border-radius: 8px; overflow: hidden; background: white; }
.part.picked { border-color: var(--choice-color, #e56a3e); box-shadow: 0 0 0 2px var(--choice-color, #e56a3e); }
.part.pending, .part:has([aria-expanded=true]) { border-color: #1f1f1f; box-shadow: 0 0 0 2px #1f1f1f; }
.row-main { display: flex; align-items: center; padding: 12px 10px 12px 16px; gap: 8px; min-height: 80px; }
input { flex: 0 0 20px; height: 20px; margin: 0; accent-color: var(--choice-color, #e56a3e); }
.title { flex: 1; font-weight: 600; }
label { cursor: pointer; }
.locked { background: #f4f4f4; color: #686666; }
.single { position: relative; }
.single label::before { content: ''; position: absolute; inset: 0; }
.tag {
  display: inline-block; font-size: .75rem; line-height: 16px; background: #eaf5f5;
  color: #426464; padding: 4px 8px; border-radius: 4px; font-weight: 500;
}
.details { position: relative; display: flex; gap: 3px; align-items: center; font-size: .875rem; font-weight: 600; line-height: 24px; color: #476766; text-decoration: underline; text-underline-offset: 4px; }
.quantity { position: relative; flex: none; }
.quantity .icon { position: absolute; top: 10px; right: 10px; pointer-events: none; }
select { appearance: none; width: 64px; height: 38px; padding: 0 12px; border-radius: 8px; background: #f3f2f2; border: 1px solid #e6e5e4; font-size: .875rem; }
.price { min-width: 80px; text-align: right; white-space: nowrap; }
@media (min-width: 768px) {
  img { margin-right: 12px; }
  .row-main { padding-inline: 16px; }
}
@media (max-width: 520px) {
  .row-main { font-size: .875rem; line-height: 20px; padding-inline: 10px; }
  .price { min-width: 42px; }
  select { width: 48px; padding: 0 8px; }
  .quantity .icon { right: 5px; }
  .tag { margin: 4px 0; font-size: .625rem; padding: 2px 6px; }
}
</style>
