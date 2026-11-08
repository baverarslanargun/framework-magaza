<script setup lang="ts">
defineOptions({ name: 'AuthLayout' })
</script>

<template>
  <div class="auth">
    <header>
      <NuxtLink to="/"><BrandLogo /></NuxtLink>
      <NuxtLink to="/" aria-label="Close"><AppIcon name="close" /></NuxtLink>
    </header>
    <main class="wrap section"><slot /></main>
  </div>
</template>

<style scoped>
.auth { min-height: 100dvh; background: var(--wash); }
header { display: flex; padding: 0 var(--gutter); height: var(--nav-height); align-items: center; justify-content: space-between; background: var(--paper); }
.wrap { max-width: 448px; }
</style>
