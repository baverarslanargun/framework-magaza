<script setup lang="ts">
defineProps<{ items: { question: string; answer: string; to?: string; link?: string }[] }>()
</script>

<template>
  <div class="questions">
    <details v-for="item in items" :key="item.question">
      <summary>{{ item.question }} <AppIcon name="expand_more" :size="20" /></summary>
      <p>{{ item.answer }}</p>
      <NuxtLink v-if="item.to" :to="item.to" class="link">{{ item.link }}</NuxtLink>
    </details>
  </div>
</template>

<style scoped>
.questions { border-top: 1px solid #888; }
details { border-bottom: 1px solid #888; }
summary { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 56px; padding: 14px 12px; font-weight: 500; list-style: none; }
summary::-webkit-details-marker { display: none; }
details[open] summary span { transform: rotate(180deg); }
p, a { display: block; padding: 0 12px 20px; }
</style>
