<script setup lang="ts">
const props = defineProps<{ href: string }>()
const emit = defineEmits<{ open: [href: string] }>()

function follow(event: MouseEvent) {
  // Dış adresleri ve yeni sekmede açmayı tarayıcı yönetir.
  if (event.defaultPrevented || event.button !== 0 || !/^\/(?!\/)/.test(props.href)) return
  event.preventDefault()
  emit('open', props.href)
}
</script>

<template>
  <a :href="href" @click.exact="follow"><slot /></a>
</template>
