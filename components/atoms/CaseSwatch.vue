<script setup lang="ts">
const props = defineProps<{ color: string }>()
const cases: Record<string, string> = {
  Black: '#b7bdc1, #3c3b3e',
  Gray: '#606065, #ebebec',
  Lavender: '#dedee0, #ccc2e8',
  Bubblegum: '#b5fcf4, #ffdbdf',
  Sage: '#465250, #a5b598',
}
const fill = computed(() => 'linear-gradient(45deg, ' + cases[props.color]?.replace(', ', ' 50%, ') + ' 50%)')
</script>

<template>
  <span aria-hidden="true" :style="{ background: fill }" />
</template>

<style scoped>
span { display: inline-block; flex: none; width: 24px; height: 24px; border-radius: 50%; transform: rotate(180deg); }
</style>
