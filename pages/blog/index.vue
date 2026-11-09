<script setup lang="ts">
const { data, status, error, refresh } = await useBlog('all')
</script>

<template>
  <BlogArchive category="all" :data="data" :pending="status === 'pending'" :failed="!!error" @retry="refresh()" />
</template>
