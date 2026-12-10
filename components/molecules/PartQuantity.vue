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
  <div class="part" :class="{ port: part.kind === 'port', colored: part.items.length > 1, picked: selected.length, pending: selected.includes(pendingColor(part)), locked, single }">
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
        <AppIcon name="expand_more" :size="20" />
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
.part {
  --outline: #c2bebc;
  box-shadow: inset 0 0 0 1px var(--outline); border-radius: 8px; overflow: hidden; background: white;
}
.picked { --outline: var(--choice-color, #e56a3e); }
.pending, .part:has([aria-expanded=true]) { --outline: #1f1f1f; }
.picked { box-shadow: 0 0 0 2px var(--outline), inset 0 0 0 1px var(--outline); }
.row-main { display: flex; align-items: center; padding: 0 16px; gap: 12px; min-height: 80px; }
.row-main > img { flex: 0 0 20px; margin-right: 8px; }
.single .row-main > img { margin-right: 0; }
input {
  flex: 0 0 16px; height: 16px; margin: 0; appearance: none; cursor: pointer;
  border: 2px solid currentColor; border-radius: 2px;
}
input:checked { background: var(--outline); border-color: var(--outline); }
input:checked::after {
  content: ''; display: block; width: 10px; height: 5px; margin: 2px 1px;
  transform: rotate(-45deg); border: solid var(--check-color, white); border-width: 0 0 2px 2px;
}
@media (forced-colors: active) {
  input { appearance: auto; }
  input::after { display: none; }
}
.title { flex: 1; min-width: 0; font-weight: 600; }
label { cursor: pointer; overflow-wrap: anywhere; }
.locked { background: #f4f4f4; color: #686666; }
.single { position: relative; }
.single:has(input:focus-visible) { outline: 2px solid #1169e6; outline-offset: 4px; }
.single input:focus-visible { outline: none; }
.single label::before { content: ''; position: absolute; inset: 0; }
.tag {
  display: inline-block; font-size: .75rem; line-height: 16px; background: #eaf5f5;
  color: #426464; padding: 4px 8px; border-radius: 4px; font-weight: 500;
}
.details {
  position: relative; display: flex; gap: 4px; align-items: center; font-size: .875rem;
  font-weight: 600; line-height: 20px; color: #476766; text-decoration: underline; text-underline-offset: 4px;
}
.colored .details { margin-top: 8px; }
.quantity { position: relative; flex: none; }
.quantity .icon { position: absolute; top: calc(50% - 10px); right: 10px; color: #646464; pointer-events: none; }
select {
  display: block; appearance: none; width: 64px; height: 48px; padding: 8px 24px 8px 12px;
  border-radius: 8px; background: #f3f2f2; border: 1px solid #e6e5e4;
  font-weight: 400; font-size: .875rem; line-height: 20px;
}
.colored select { height: auto; }
.price { min-width: 66px; text-align: right; white-space: nowrap; }
.port .price { min-width: 76px; }
@media (min-width: 768px) {
  .port .tag { margin-left: 4px; }
}
@media (max-width: 1023px) {
  .single .row-main { font-size: .875rem; line-height: 24px; }
}
@media (max-width: 767px) {
  .row-main { font-size: .875rem; line-height: 24px; }
  .price { min-width: 58px; }
  .port .price { min-width: 67px; }
}
@media (380px <= width < 440px) {
  .colored .row-main { gap: 0; }
  .colored .row-main > img { margin-right: 20px; }
  .colored .price { margin-left: 12px; }
  .colored .tag { display: block; width: fit-content; margin-top: 4px; padding-inline: 7px; }
  .colored .details { margin-top: 10px; }
}
@media (max-width: 379px) {
  .row-main { padding: 8px 10px; gap: 8px; line-height: 20px; }
  .row-main > img, .colored .row-main > img { margin-right: 0; }
  .port .price, .price { min-width: 40px; }
  select { width: 52px; padding-inline: 8px 18px; }
  .quantity .icon { right: 4px; }
  .tag { font-size: .6875rem; }
}
</style>
