<script setup lang="ts">
defineProps<{ message: string; section?: string }>()
defineEmits<{ close: []; go: [] }>()
const title = useId()
const link = ref<HTMLAnchorElement>()
onMounted(() => link.value?.focus({ preventScroll: true }))
</script>

<template>
  <div class="build-warning" :role="section ? 'alertdialog' : 'alert'" :aria-labelledby="title" @keydown.esc="$emit('close')">
    <div>
      <p :id="title">{{ message }}</p>
      <a v-if="section" ref="link" :href="'#' + section.toLowerCase().replaceAll(' ', '-')" @click.prevent="$emit('go')">
        Go to {{ section }}
      </a>
    </div>
    <button aria-label="Close" @click="$emit('close')"><AppIcon name="close" /></button>
  </div>
</template>

<style scoped>
.build-warning {
  position: fixed; inset: calc(var(--bar) + 20px) 16px auto; z-index: 22;
  border: 1px solid #ffdb80; border-radius: 6px; background: #fff6e0;
  display: flex; padding: 8px; align-items: flex-start; justify-content: space-between;
  box-shadow: 0 2px 4px -1px #0000001a, 0 2px 16px -1px #0000001f;
}
.build-warning > div { min-width: 0; padding: 6px; }
a { display: block; width: fit-content; margin-top: 8px; text-underline-offset: 6px; }
a:focus:not(:focus-visible) { outline: none; }
button { position: relative; display: flex; padding-top: 4px; }
button::after { content: ''; position: absolute; inset: -8px; }
@media (min-width: 768px) {
  .build-warning { left: auto; right: 40px; max-width: 384px; padding: 12px; }
}
@media (min-width: 1280px) {
  .build-warning { right: 96px; }
}
</style>
