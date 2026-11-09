<script setup lang="ts">
const category = String(useRoute().params.category)
const { data, status, error, refresh } = await useBlog(category)
</script>

<template>
  <BlogArchive :category="category" :data="data" :pending="status === 'pending'" :failed="!!error" @retry="refresh()" />
</template>
