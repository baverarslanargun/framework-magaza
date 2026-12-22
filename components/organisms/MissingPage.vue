<script setup lang="ts">
useSeoMeta({ title: 'We couldn’t find this page', robots: 'noindex' })
</script>

<template>
  <main class="error-page">
    <div class="art" aria-hidden="true">
      <img src="/error/globe.svg" width="128" height="64" alt="">
      <img class="left" src="/error/left.svg" alt="">
    </div>
    <h1>
      <span class="sr-only">404. </span>We’re sorry, we couldn’t find what you were looking for
      <img class="right" src="/error/right.svg" alt="">
    </h1>
    <a class="btn" href="/" aria-label="Back to home">Back</a>
  </main>
</template>

<style scoped>
.error-page { display: flex; flex-direction: column; align-items: center; gap: 32px; padding: 160px 32px; text-align: center; overflow: hidden; }
.art { position: relative; }
.left, .right { position: absolute; }
.left { top: -24px; left: -192px; }
.right { top: -40px; right: -96px; }
h1 { position: relative; max-width: 352px; font-size: 1.5rem; line-height: 32px; }
@media (width < 1024px) {
  .error-page { padding: 80px min(80px, 22vw); }
  .left { left: -144px; }
}
</style>
