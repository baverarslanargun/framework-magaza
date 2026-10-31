<script setup lang="ts">
defineOptions({ name: 'StoreLayout' })
</script>

<template>
  <div>
    <a class="skip-link" href="#icerik">Skip to content</a>
    <SiteHeader />
    <div id="icerik" tabindex="-1">
      <slot />
    </div>
  </div>
</template>
