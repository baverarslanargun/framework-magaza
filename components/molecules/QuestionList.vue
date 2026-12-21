<script setup lang="ts">
import type { HelpItem } from '~/types/configurator'

defineProps<{ items: HelpItem[] }>()
defineEmits<{ open: [href: string] }>()
</script>

<template>
  <div class="questions">
    <details v-for="item in items" :key="item.question">
      <summary>{{ item.question }} <AppIcon name="add" :size="20" /><AppIcon name="remove" :size="20" /></summary>
      <p>{{ item.answer }}</p>
      <AppLink v-if="item.to" :href="item.to" @open="$emit('open', $event)" :aria-label="item.link + ', ' + item.question" class="link">{{ item.link }}</AppLink>
    </details>
  </div>
</template>

<style scoped>
.questions { border-top: 1px solid #c2bebc; }
details { border-bottom: 1px solid #c2bebc; }
summary { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 66px; padding: 16px; font-weight: 600; list-style: none; }
summary::-webkit-details-marker { display: none; }
details[open] summary span:first-of-type, details:not([open]) summary span:last-of-type { display: none; }
p, a { display: block; padding: 0 12px 20px; }
</style>
