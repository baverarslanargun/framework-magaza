<script setup lang="ts">
defineOptions({ name: 'StoreLayout' })
</script>

<template>
  <div>
    <a class="skip-link" href="#icerik">İçeriğe geç</a>
    <div id="icerik" tabindex="-1">
      <slot />
    </div>
  </div>
</template>
