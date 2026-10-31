<script setup lang="ts">
withDefaults(defineProps<{ name: string; size?: number }>(), { size: 24 })
</script>

<template>
  <span aria-hidden="true" class="icon" :style="{ fontSize: size + 'px' }">{{ name }}</span>
</template>

<style scoped>
@font-face {
  font-family: 'Material Icons Outlined';
  src: url('/fonts/icons.woff2') format('woff2');
  font-display: block;
}
.icon {
  display: inline-block;
  flex: none;
  font: normal 24px/1 'Material Icons Outlined';
  font-feature-settings: 'liga';
  width: 1em;
  height: 1em;
  white-space: nowrap;
  overflow: hidden;
  vertical-align: middle;
  direction: ltr;
}
</style>
