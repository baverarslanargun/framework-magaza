<script setup lang="ts">
withDefaults(defineProps<{
  pending?: boolean
  error?: boolean
  empty?: boolean
  emptyText?: string
  errorText?: string
}>(), {
  emptyText: 'No matches. Try a different search or clear the filters.',
  errorText: 'This section couldn’t load. Check your connection and try again.',
})
defineEmits<{ retry: [] }>()
</script>

<template>
  <LoadingBlock v-if="pending" />
  <div v-else-if="error" class="state" role="alert">
    <p>{{ errorText }}</p>
    <AppButton variant="outline" @click="$emit('retry')">Try again</AppButton>
  </div>
  <div v-else-if="empty" class="state" role="status">
    <p>{{ emptyText }}</p>
    <slot name="empty" />
  </div>
  <slot v-else />
</template>

<style scoped>
.state { display: grid; justify-items: center; gap: 20px; text-align: center; padding: 48px 16px; }
</style>
