<script setup lang="ts">
import type { Dispatch } from '~/types/configurator'

const props = defineProps<{ dispatch?: Dispatch; history?: [string, string][] }>()
const expanded = ref(false)
const id = useId()
const rows = computed<[string, string][]>(() => {
  if (!props.dispatch || expanded.value) return props.history ?? []
  return [[props.dispatch.batch, props.dispatch.ships]]
})
</script>

<template>
  <div class="batches" :class="{ full: !dispatch || expanded, closed: !dispatch }">
    <ul :id="id">
      <li v-for="[batch, ships] in rows" :key="batch" :class="{ current: batch === dispatch?.batch }">
        <b>{{ batch }}</b>
        <span>{{ ships.endsWith(' - Shipped') ? 'Shipped' : ships }}</span>
      </li>
    </ul>
    <button v-if="dispatch && history?.length" :aria-controls="id" :aria-expanded="expanded" @click="expanded = !expanded">
      {{ expanded ? 'Hide' : 'All Batches' }}
    </button>
  </div>
</template>

<style scoped>
.batches { display: flex; align-items: flex-start; gap: 12px; padding-top: 16px; font-size: .75rem; line-height: 16px; }
ul { padding: 0; flex: 1; }
li { display: flex; flex-wrap: wrap; column-gap: 10px; align-items: center; padding-left: 25px; position: relative; }
li::before { content: ''; position: absolute; left: 0; top: 4px; width: 9px; height: 9px; border-radius: 50%; background: #c2bebc; }
li.current::before { background: var(--choice-color, #eb6b3e); }
li:not(:last-child), .closed li { padding-bottom: 12px; }
li:not(:last-child)::after, .closed li::after {
  content: ''; position: absolute; left: 4px; top: 13px; bottom: -4px; border-left: 1px dashed #c2bebc;
}
.full li:not(.current) { color: #65605e; }
@media (width < 1024px) {
  .batches { gap: 18px; }
}
button { position: relative; z-index: 1; flex: none; font-size: 0; font-weight: 600; color: #476766; }
button::after {
  content: ''; display: inline-block; width: 8px; height: 8px;
  transform: translateY(-2px) rotate(45deg); border: solid; border-width: 0 2px 2px 0; margin: 0 10px 0 8px;
}
button::before { position: absolute; content: ''; inset: -10px -8px; }
button[aria-expanded=true]::after { transform: translateY(3px) rotate(225deg); }
@media (min-width: 1024px) {
  .batches { font-size: 1rem; line-height: 24px; }
  li::before { top: 8px; }
  li:not(:last-child)::after, .closed li::after { top: 17px; bottom: -8px; }
  button { font-size: 1rem; line-height: 28px; text-decoration: underline; text-underline-offset: 4px; }
}
</style>
