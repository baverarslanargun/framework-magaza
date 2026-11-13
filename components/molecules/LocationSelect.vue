<script setup lang="ts">
import type { LocationOption } from '~/types/region'

const props = defineProps<{ options: LocationOption[]; modelValue: LocationOption; label: string }>()
const emit = defineEmits<{ 'update:modelValue': [location: LocationOption] }>()
const id = useId()
const input = ref<HTMLInputElement>()
const trigger = ref<HTMLButtonElement>()
const list = ref<HTMLElement>()
const open = ref(false)
const query = ref('')
const index = ref(0)
const filtered = computed(() => {
  const term = query.value.toLocaleLowerCase().trim()
  return props.options.filter(item =>
    [item.code, item.country, item.currency].some(value => value.toLocaleLowerCase().includes(term)))
})

function reveal() {
  list.value?.children[index.value]?.scrollIntoView({ block: 'nearest' })
}

async function start() {
  query.value = ''
  index.value = -1
  open.value = true
  await nextTick()
  input.value?.focus({ preventScroll: true })
}

function resetSearch() {
  index.value = 0
  if (list.value) list.value.scrollTop = 0
}

function move(step: number) {
  if (!filtered.value.length) return
  index.value = Math.max(0, Math.min(filtered.value.length - 1, index.value + step))
  reveal()
}

async function finish(item?: LocationOption) {
  if (item) emit('update:modelValue', item)
  open.value = false
  await nextTick()
  trigger.value?.focus({ preventScroll: true })
}

function leave(event: FocusEvent) {
  const el = event.currentTarget as HTMLElement
  if (event.relatedTarget && !el.contains(event.relatedTarget as Node)) open.value = false
}
</script>

<template>
  <div class="picker" @focusout="leave" @keydown.esc.prevent.stop="finish()">
    <span :id="id + '-label'" class="label">{{ label }}</span>
    <button ref="trigger" class="selected" type="button" role="combobox"
      :aria-expanded="open" :aria-controls="id" :aria-label="label + ' ' + modelValue.country + ' ' + modelValue.currency"
      @click="open ? finish() : start()" @keydown.down.prevent="start">
      <img :src="modelValue.flag" alt="" width="24" height="17">
      <strong>{{ modelValue.country }}</strong> {{ modelValue.currency }} <AppIcon name="expand_more" :size="20" />
    </button>
    <template v-if="open">
      <button type="button" class="backdrop" tabindex="-1" aria-label="Close country list" @click="finish()" />
      <div class="dropdown">
        <input ref="input" v-model="query" type="search" role="combobox" autocomplete="off"
          aria-expanded="true" :aria-controls="id" :aria-labelledby="id + '-label'" aria-autocomplete="list"
          :aria-activedescendant="filtered[index] ? id + '-' + index : undefined"
          @input="resetSearch" @keydown.down.prevent="move(1)" @keydown.up.prevent="move(-1)"
          @keydown.enter.prevent="finish(filtered[index])" @keydown.tab="open = false">
        <div :id="id" ref="list" class="choices" role="listbox" :aria-label="label">
          <div v-for="(item, i) in filtered" :id="id + '-' + i" :key="item.code" role="option"
            :aria-selected="modelValue.code === item.code" :class="{ active: i === index }"
            @mousedown.prevent @click="finish(item)">
            <img :src="item.flag" alt="" width="24" height="17">
            <strong>{{ item.country }}</strong> {{ item.currency }}
          </div>
          <p v-if="!filtered.length" role="status">No matches. Try a country or currency code.</p>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.picker { position: relative; }
.label { display: block; font-size: .75rem; line-height: 16px; padding-left: 12px; margin-bottom: 4px; }
.selected, input { width: 100%; background: white; border: 1px solid #ccc; padding: 10px 12px; border-radius: 8px; min-height: 47px; font-size: .875rem; }
.selected, [role=option] { display: flex; gap: 5px; align-items: center; }
img { flex: none; width: 24px; height: 17px; object-fit: cover; margin-right: 3px; }
.selected span { margin-left: auto; }
.backdrop { position: fixed; inset: 0; z-index: 41; cursor: default; }
.selected[aria-expanded=true] { position: relative; z-index: 42; box-shadow: inset 0 0 0 2px var(--blue); }
.dropdown {
  position: absolute; top: calc(100% + 8px); z-index: 42; width: 100%;
  padding-bottom: 16px; background: white; border: 1px solid #bbb; border-radius: 8px;
  box-shadow: 0 4px 12px #0001;
}
input { border: none; border-bottom: 1px solid var(--blue); border-radius: 8px 8px 0 0; min-height: 45px; }
input:focus-visible { outline: none; box-shadow: none; border-color: var(--blue); }
.choices { margin-top: 12px; padding-inline: 8px; max-height: min(304px, 36dvh); overflow-y: auto; overscroll-behavior: contain; }
[role=option] { padding: 10px; min-height: 41px; font-size: .875rem; cursor: pointer; border-radius: 8px; }
.active, [role=option]:hover { background: #eaf4f5; }
[aria-selected=true] { background: #f2f2f2; }
</style>
