<script setup lang="ts">
import type { Dispatch } from '~/types/configurator'

defineProps<{ dispatch: Dispatch; history?: [string, string][] }>()
const expanded = ref(false)
const id = useId()
</script>

<template>
  <div class="batches">
    <div class="current">
      <b>{{ dispatch.batch }}</b>
      <span>{{ dispatch.ships }}</span>
      <button v-if="history?.length" :aria-controls="id" :aria-expanded="expanded" @click="expanded = !expanded">
        All Batches
      </button>
    </div>
    <ul v-if="history?.length" v-show="expanded" :id="id">
      <li v-for="line in history" :key="line[0]">
        <b>{{ line[0] }}</b><span>{{ line[1] }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.batches { margin: 16px 0 0 6px; font-size: .75rem; line-height: 16px; }
.current, li { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 10px; }
.current::before { content: ''; width: 9px; height: 9px; border-radius: 50%; background: var(--choice-color, #eb6b3e); margin-right: 6px; }
button { position: relative; z-index: 1; margin-left: auto; font-size: 0; font-weight: 600; color: #476766; }
button::after {
  content: ''; display: inline-block; width: 8px; height: 8px;
  transform: translateY(-2px) rotate(45deg); border: solid; border-width: 0 2px 2px 0; margin: 0 5px 0 8px;
}
button::before { position: absolute; content: ''; inset: -10px -8px; }
button[aria-expanded=true]::after { transform: translateY(3px) rotate(225deg); }
ul { padding: 10px 0 0; }
li { padding: 5px 0 5px 24px; }
@media (min-width: 1024px) {
  .batches { font-size: 1rem; line-height: 24px; }
  button { font-size: 1rem; line-height: 28px; text-decoration: underline; text-underline-offset: 4px; }
}
</style>
