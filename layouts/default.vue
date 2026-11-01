<script setup lang="ts">
defineOptions({ name: 'StoreLayout' })
</script>

<template>
  <div>
    <a class="skip-link" href="#content">Skip to content</a>
    <SiteHeader />
    <div id="content" tabindex="-1">
      <slot />
    </div>
    <SiteFooter />
  </div>
</template>
