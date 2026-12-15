<script setup lang="ts">
import type { ComputerModel } from '~/types/model'

const props = defineProps<{ model: ComputerModel; active: string }>()
const emit = defineEmits<{ select: [tab: string] }>()
const tabs = ref<HTMLElement>()
const names: Record<string, string> = {
  overview: 'Overview', specs: 'Specs', 'upgrade-to-pro': 'Upgrade to Pro',
  linux: 'Linux', gaming: 'Gaming', 'downloads-and-guides': 'Downloads and guides',
  'whats-new': 'Upgrades', upgrades: 'Upgrades', modules: 'Modules',
}

const hiddenLeft = ref(false)
const hiddenRight = ref(false)

function checkOverflow() {
  const box = tabs.value
  if (!box) return
  hiddenLeft.value = box.scrollLeft > 1
  hiddenRight.value = box.scrollLeft + box.clientWidth < box.scrollWidth - 1
}

function select(event: MouseEvent, tab: string) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return
  event.preventDefault()
  emit('select', tab)
}

function reveal() {
  const box = tabs.value
  const link = box?.querySelector<HTMLElement>('[aria-current="page"]')
  if (!box || !link) return
  const left = link.offsetLeft
  const right = left + link.offsetWidth
  if (left < box.scrollLeft + 12 || right > box.scrollLeft + box.clientWidth - 12) {
    box.scrollLeft = left - (box.clientWidth - link.offsetWidth) / 2
  }
}

let observer: ResizeObserver
onMounted(() => {
  reveal()
  observer = new ResizeObserver(checkOverflow)
  if (tabs.value) observer.observe(tabs.value)
})
onBeforeUnmount(() => observer?.disconnect())
watch(() => props.active, reveal, { flush: 'post' })
</script>

<template>
  <nav :aria-label="model.name">
    <div ref="tabs" class="tabs" :class="{ 'fade-left': hiddenLeft, 'fade-right': hiddenRight }" @scroll="checkOverflow">
      <a v-for="tab in model.tabs" :key="tab" :href="'/' + model.slug + '?tab=' + tab"
        :aria-current="active === tab ? 'page' : undefined" @click="select($event, tab)">
        {{ names[tab] }}
      </a>
    </div>
    <slot />
  </nav>
</template>

<style scoped>
nav {
  background: #f2f2f2; color: #2a2422; display: flex; justify-content: space-between;
  align-items: center; position: sticky; top: var(--nav-height); z-index: 20;
}
.tabs {
  position: relative; min-width: 0; display: flex; gap: 32px; white-space: nowrap;
  overflow-x: auto; scrollbar-width: none; padding: 0 24px;
  mask-image: linear-gradient(to right, var(--left, black), black 72px, black calc(100% - 72px), var(--right, black));
}
.fade-left { --left: transparent; }
.fade-right { --right: transparent; }
.tabs a { display: grid; place-items: center; text-decoration: none; font-weight: 500; min-height: 56px; }
.tabs a:focus-visible { outline-offset: -3px; }
.tabs a:hover, [aria-current] { box-shadow: inset 0 -6px #eb6534; }
nav::after { content: ''; position: absolute; inset: auto 24px 0; height: 1px; background: #0002; }
@media (min-width: 1024px) {
  .tabs { padding: 0 40px; }
  .tabs a { min-height: 88px; }
  nav::after { inset-inline: 0; }
}
</style>
