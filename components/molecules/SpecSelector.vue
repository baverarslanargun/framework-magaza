<script setup lang="ts">
const props = defineProps<{
  options: { slug: string; label: string }[]
  value: string
}>()
const emit = defineEmits<{ select: [slug: string] }>()
const id = useId()
const current = computed(() => props.options.findIndex(item => item.slug === props.value))
const open = ref(false)
const cursor = ref(0)
const list = ref<HTMLElement>()
const trigger = ref<HTMLButtonElement>()

function highlight(index: number) {
  cursor.value = Math.max(0, Math.min(index, props.options.length - 1))
  nextTick(() => {
    const menu = list.value
    const option = menu?.children[cursor.value]
    if (!menu || !option) return
    const rect = option.getBoundingClientRect()
    if (rect.top < 116 || rect.bottom > window.innerHeight - 80 || menu.scrollHeight > menu.clientHeight) {
      option.scrollIntoView({ block: 'nearest' })
    }
  })
}

function show() {
  open.value = true
  highlight(current.value)
}

function move(step: number) {
  if (open.value) highlight(cursor.value + step)
  else show()
}

function pick(index: number) {
  const product = props.options[index]
  if (!product) return
  open.value = false
  trigger.value?.focus({ preventScroll: true })
  if (product.slug !== props.value) emit('select', product.slug)
}

function toggle() {
  if (open.value) open.value = false
  else show()
}

function confirm() {
  if (open.value) pick(cursor.value)
  else show()
}
</script>

<template>
  <div class="select-product" @keydown.esc.stop="open = false">
    <button
      ref="trigger" type="button" role="combobox" aria-haspopup="listbox"
      :aria-label="'Product ' + options[current]?.label" :aria-expanded="open" :aria-controls="id"
      :aria-activedescendant="open ? id + '-' + cursor : undefined"
      @click="toggle" @blur="open = false"
      @keydown.up.prevent="move(-1)" @keydown.down.prevent="move(1)"
      @keydown.enter.prevent="confirm" @keydown.space.prevent="confirm"
      @keydown.home.prevent="open && highlight(0)" @keydown.end.prevent="open && highlight(options.length - 1)"
    >{{ options[current]?.label }}</button>
    <ul v-show="open" :id="id" ref="list" aria-label="Product" role="listbox" @mousedown.prevent>
      <li
        v-for="(option, index) in options" :id="id + '-' + index" :key="option.slug"
        role="option" :aria-selected="option.slug === value" :class="{ active: index === cursor }"
        @pointermove="cursor = index" @click="pick(index)"
      >{{ option.label }}</li>
    </ul>
  </div>
</template>

<style scoped>
.select-product { position: relative; font-size: .875rem; line-height: 21px; }
button, ul { width: 100%; background: white; border: 1px solid #e6e5e4; border-radius: 8px; }
button { position: relative; text-align: left; padding: 12px 32px 11px 19px; }
button::after {
  content: ''; position: absolute; right: 19px; top: calc(50% - 6px);
  width: 9px; height: 9px; border: solid currentColor; border-width: 0 1.5px 1.5px 0;
  transform: rotate(45deg);
}
button:focus-visible, button[aria-expanded=true] { outline: 3px solid var(--blue); outline-offset: -3px; box-shadow: none; }
ul {
  list-style: none; position: absolute; top: calc(100% + 8px); z-index: 4; padding: 0 8px 16px;
  max-height: min(318px, 44svh); overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin;
}
li { cursor: pointer; border-radius: 6px; padding: 10px; word-break: break-all; }
li.active { background: #f2f2f2; }
</style>
