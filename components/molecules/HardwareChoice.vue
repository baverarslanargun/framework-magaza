<script setup lang="ts">
import type { PricedOption } from '~/types/configurator'
import type { Region } from '~/types/region'

const props = defineProps<{
  option: PricedOption
  name: string
  checked: boolean
  region: Region
  history?: [string, string][]
  locked?: boolean
  plain?: boolean
  includedPad?: boolean
}>()
defineEmits<{ choose: []; notify: [] }>()
const id = useId()
const swatch = computed(() => {
  const colors = props.option.colors
  if (!colors?.length) return ''
  return colors.length === 1 ? colors[0] : 'linear-gradient(45deg, ' + colors[0] + ' 50%, ' + colors[1] + ' 50%)'
})
const detailed = computed(() => props.option.details || props.option.calendar || props.includedPad)
const showBatch = computed(() => !props.option.soldOut && !props.option.unavailable && props.option.dispatch)
</script>

<template>
  <div class="choice" :class="{ checked, soldOut: option.soldOut, palette: name === 'Color', conflict: (name === 'System' || option.image) && option.unavailable, blocked: locked || option.soldOut || option.unavailable }">
    <label :for="id" class="line" :class="{ detailed, addon: !detailed, own: option.label === 'None (bring your own)' }">
      <input :id="id" :name="name" type="radio" :value="option.label" :checked="checked"
        :disabled="locked || option.soldOut || !!option.unavailable" @change="$emit('choose')">
      <span class="sr-only">{{ name }}, </span>
      <span class="description">
        <span class="heading">
          <span class="name">
            <i v-if="swatch" :style="{ background: swatch }" />
            <b>{{ option.label }}</b>
            <span v-if="option.preorder || showBatch" class="tag">Pre-order</span>
          </span>
          <span v-if="option.discount" class="tag discount">{{ option.discount }}</span>
          <PriceText v-if="option.fullPrice" :amount="option.fullPrice" :region="region" />
          <span v-else-if="option.difference && !option.soldOut && !option.unavailable" class="charge">
            {{ option.difference > 0 ? '+' : '-' }}<wbr><PriceText :amount="Math.abs(option.difference)" :region="region" />
          </span>
        </span>
        <span v-if="option.unavailable" class="reason">{{ option.unavailable }}</span>
      </span>
    </label>
    <div v-if="option.details?.length || option.image || showBatch || option.soldOut || $slots.default" class="info" :class="{ extended: option.spaceAfterDetails }">
      <p v-if="plain && option.details?.length">{{ option.details.join(' ') }}</p>
      <ul v-else-if="option.details?.length">
        <li v-for="line in option.details" :key="line">{{ line }}</li>
      </ul>
      <BatchHistory v-if="showBatch || (option.soldOut && history?.length)" :dispatch="showBatch || undefined" :history="history" />
      <img v-if="option.image" :src="option.image" :alt="option.label"
        width="420" :height="option.label === 'Expansion Bay Shell' ? 98 : 131" loading="lazy">
      <slot />
      <div v-if="option.soldOut" class="reason sold">
        (Out of stock)
        <button v-if="option.canNotify !== false && (!option.details?.length || option.preorder)" @click="$emit('notify')">Notify me</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.choice {
  position: relative; border: 1px solid #c2bebc; border-radius: 8px; background: white;
  padding: 20px; font-size: .875rem; line-height: 20px;
}
.choice:not(.blocked):not(.checked):hover { background: #f2f1f0; }
.choice.checked { background: var(--paper); border-color: var(--choice-color, #e76235); box-shadow: 0 0 0 2px var(--choice-color, #e76235); }
.choice:has(input:focus-visible) { outline: 2px solid #1f1f1f; outline-offset: 4px; }
.line, .heading, .name { display: flex; align-items: center; gap: 8px; }
.line { cursor: pointer; }
.line::after { content: ''; position: absolute; inset: 0; border-radius: inherit; }
.heading { justify-content: space-between; }
.name { gap: 6px; min-width: 0; font-weight: 600; }
.detailed b { padding-top: 2px; }
.name b { font-weight: 600; overflow-wrap: anywhere; }
.name i { flex: 0 0 24px; height: 24px; border-radius: 50%; border: 1px solid #0001; margin-right: 4px; }
.tag { flex: none; padding: 4px 8px; border-radius: 4px; font-size: .75rem; line-height: 16px; font-weight: 500; background: #eaf5f5; color: #426464; }
.discount { margin-left: auto; margin-block: 2px 0; }
.discount:last-child { margin-right: 6px; }
.conflict:has(.tag) .info { padding-bottom: 16px; }
@media (min-width: 768px) {
  .conflict:not(:has(.tag)) .name { max-width: calc(100% - 53px); }
}
.palette { padding-inline: 0; }
.palette input { position: absolute; opacity: 0; }
.palette .name { flex-direction: column; flex: 1; text-align: center; gap: 8px; font-size: .875rem; line-height: 20px; }
.palette .name i { flex-basis: 48px; width: 48px; margin: 0; }
.palette .name b { overflow-wrap: normal; }
input {
  flex: 0 0 20px; height: 20px; margin: 0; appearance: none; border: 2px solid #706e6b;
  border-radius: 50%; padding: 3px; cursor: pointer; outline: none;
}
input:checked { border-color: var(--choice-color, #e76235); background: var(--choice-color, #e76235) content-box; }
.description { flex: 1; min-width: 0; }
.charge { white-space: nowrap; }
.addon .heading { flex-wrap: nowrap; gap: 0; }
.addon .name { gap: 8px; }
.addon .charge { white-space: normal; font-size: 1rem; line-height: 24px; }
.own .name { margin-right: 8px; font-size: 1rem; line-height: 24px; }
.addon:has(.tag) + .info { margin-inline: 0; }
.addon:has(.tag) + .info::before { margin-inline: -20px; }
.addon + .info > .batches { padding-top: 0; }
.info { font-size: .75rem; line-height: 16px; margin: 16px 4px 0 8px; }
.info::before { content: ''; display: block; margin: 0 -24px 16px -28px; border-top: 1px solid #e8e7e6; }
ul { padding-left: 10px; }
.extended ul { padding-bottom: 1lh; }
img { display: block; width: 100%; height: auto; margin-top: 24px; }
.blocked { background: #f2f1f0; color: #686564; }
.blocked .line { cursor: not-allowed; }
.reason { display: block; font-size: .75rem; line-height: 16px; margin-top: 4px; }
.description .reason { color: #685e59; font-size: inherit; line-height: inherit; }
@media (max-width: 480px) {
  .detailed .heading { flex-wrap: wrap; }
  .heading > .charge, .heading > .amount { margin-left: auto; }
}
.sold { display: flex; justify-content: space-between; align-items: center; margin-top: 12px; }
.info:has(ul, p) .sold { padding-top: 24px; margin: 0 -4px 0 -8px; font-weight: 500; font-size: 1rem; line-height: 24px; }
.choice.soldOut { background: rgb(42 36 34 / 12%); color: rgb(42 36 34 / 72%); }
.sold:has(button) {
  margin-right: -4px; justify-content: flex-end; gap: 16px; flex-wrap: wrap;
  color: #2a2422; font-size: 1rem; line-height: 24px;
}
.sold button {
  position: relative; border-radius: 24px; padding: 8px 16px; background: #527171; color: white; font-weight: 600;
}
.sold button:hover { background: #375555; }
@media (max-width: 767px) {
  .detailed .name { max-width: 60%; }
  .detailed .name:has(.tag) { min-width: min-content; }
  .detailed .name b { overflow-wrap: normal; }
}
@media (max-width: 365px) {
  .name { flex-wrap: wrap; }
  .choice:not(.palette) { padding-inline: 14px; }
  .info::before { margin-inline: -22px -18px; }
  .addon:has(.tag) + .info::before { margin-inline: -14px; }
}
@media (min-width: 1024px) {
  .choice, .info { font-size: 1rem; line-height: 24px; }
  .reason { font-size: 1rem; line-height: 24px; }
}
</style>
