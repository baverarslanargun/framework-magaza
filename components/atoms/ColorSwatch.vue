<script setup lang="ts">
const props = defineProps<{ name: string }>()
const colors: Record<string, string> = {
  Black: '#222', Gray: '#aaa', Lavender: '#c4b8dd', Bubblegum: '#f1a2b8',
  Sage: '#a8bb9a', Orange: '#ff773a', Red: '#a93336', Green: '#4e7954',
  Purple: '#a493d3', Clear: '#eee', White: '#fff', Blue: '#527891',
}
const color = computed(() => colors[props.name])
</script>

<template>
  <span v-if="color" aria-hidden="true" :style="{ backgroundColor: color }" />
</template>

<style scoped>
span { width: 20px; height: 20px; display: inline-block; flex: none; border: 1px solid #999; border-radius: 50%; }
</style>
