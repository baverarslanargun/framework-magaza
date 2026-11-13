<script setup lang="ts">
defineOptions({ name: 'AuthLayout' })
</script>

<template>
  <NuxtLayout name="default">
    <main class="store-form"><slot /></main>
  </NuxtLayout>
</template>
