<script setup lang="ts">
defineProps<{ saved: boolean; title: string; compact?: boolean }>()
defineEmits<{ toggle: [] }>()
</script>

<template>
  <button
    type="button" :class="{ compact, saved }" :aria-pressed="saved"
    :aria-label="(saved ? 'Remove from favorites: ' : 'Save to favorites: ') + title" @click="$emit('toggle')"
  >
    <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true">
      <path d="M12 20 4 12C-2 5 7 0 12 6 17 0 26 5 20 12Z" stroke="currentColor" stroke-width="1.8" :fill="saved ? 'currentColor' : 'none'" />
    </svg>
    <span v-if="!compact">{{ saved ? 'Remove from favorites' : 'Save to favorites' }}</span>
  </button>
</template>

<style scoped>
button { display: inline-flex; gap: 8px; align-items: center; justify-content: center; min-height: 36px; border-radius: 20px; font-size: .875rem; }
button:hover span { text-decoration: underline; }
.compact { width: 36px; background: white; }
.saved svg { color: #aa3315; }
</style>
