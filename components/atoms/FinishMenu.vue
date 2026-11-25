<script setup lang="ts">
import type { BundlePart } from '~/types/configurator'

const props = defineProps<{ label: string; options: BundlePart['items']; value: string; disabled?: boolean; invalid?: boolean }>()
const emit = defineEmits<{ select: [slug: string] }>()
const current = computed(() => props.options.find(option => option.slug === props.value))
const open = ref(false)
const trigger = ref<HTMLButtonElement>()
const list = ref<HTMLElement>()
const id = useId()
const focused = ref(0)

function focus(index: number) {
  focused.value = (index + props.options.length) % props.options.length
  nextTick(() => list.value?.querySelectorAll('button')[focused.value]?.focus())
}

function toggle() {
  open.value = !open.value
  if (open.value) focus(Math.max(0, props.options.findIndex(item => item.slug === props.value)))
}

function close() {
  open.value = false
  trigger.value?.focus({ preventScroll: true })
}

function select(slug: string) {
  emit('select', slug)
  close()
}

function blur(event: FocusEvent) {
  if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) open.value = false
}
</script>

<template>
  <div :class="{ invalid }" @focusout="blur" @keydown.esc.stop="close">
    <button ref="trigger" class="selected" :disabled="disabled" :aria-expanded="open" :aria-controls="id"
      :aria-label="label + ': ' + (current?.label || 'Choose color')" aria-haspopup="listbox"
      @click="toggle" @keydown.down.prevent="toggle" @keydown.up.prevent="toggle">
      <img v-if="current?.icon" :src="current.icon" alt="">
      <i v-else />
      {{ current?.label || 'Choose color' }}
    </button>
    <div v-show="open" :id="id" ref="list" role="listbox" :aria-label="label"
      @keydown.up.prevent="focus(focused - 1)" @keydown.down.prevent="focus(focused + 1)"
      @keydown.home.prevent="focus(0)" @keydown.end.prevent="focus(options.length - 1)">
      <button v-for="(option, index) in options" :key="option.slug" role="option"
        :tabindex="focused === index ? 0 : -1" :aria-selected="value === option.slug"
        @focus="focused = index" @click="select(option.slug)">
        <img v-if="option.icon" :src="option.icon" alt="">
        <i v-else />
        {{ option.label }}
      </button>
    </div>
  </div>
</template>

<style scoped>
button {
  display: flex; width: 100%; gap: 12px; align-items: center; padding: 8px 20px;
  min-height: 36px; font-size: .875rem; line-height: 20px;
}
img, i { width: 20px; height: 20px; flex: none; }
i { border: 1px dashed #767676; border-radius: 50%; }
.selected { border-top: 1px solid #e6e5e4; padding-block: 9px; }
.selected::after {
  content: ''; width: 7px; height: 7px; border: solid; border-width: 0 1.5px 1.5px 0;
  transform: translateY(-2px) rotate(45deg); margin-left: auto;
}
.selected[aria-expanded=true]::after { transform: translateY(3px) rotate(225deg); }
[role=listbox] { padding-block: 4px 8px; }
button:hover:enabled, [aria-selected=true] { background: #f3f2f1; }
.invalid .selected { color: #ae2213; }
button:focus-visible { outline-offset: -3px; }
</style>
