<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const missing = computed(() => props.error.statusCode === 404)
const title = computed(() => missing.value ? 'We couldn’t find this page' : 'This page didn’t load')
useSeoMeta({ title, robots: 'noindex' })
</script>

<template>
  <div v-if="missing">
    <NuxtLayout name="default">
      <main class="error-page">
        <div class="art" aria-hidden="true">
          <img src="/error/globe.svg" width="128" height="64" alt="">
          <img class="left" src="/error/left.svg" alt="">
          <img class="right" src="/error/right.svg" alt="">
        </div>
        <h1><span class="sr-only">404. </span>We’re sorry, we couldn’t find the page you requested.</h1>
        <a class="btn" href="/" @click.prevent="clearError({ redirect: '/' })">Back to home</a>
      </main>
    </NuxtLayout>
    <SiteFeedback />
  </div>
  <main v-else class="error-page">
    <BrandLogo />
    <h1>{{ title }}</h1>
    <p>Check your connection and reload the page.</p>
    <a class="btn" href="">Try again</a>
    <a href="/">Back to home</a>
  </main>
</template>

<style scoped>
.error-page { display: flex; flex-direction: column; align-items: center; gap: 32px; padding: 160px 32px; text-align: center; overflow: hidden; }
.art { position: relative; }
.left, .right { position: absolute; }
.left { top: -24px; left: -192px; }
.right { top: -40px; right: -96px; }
h1 { max-width: 352px; font-size: 1.5rem; line-height: 32px; }
@media (max-width: 767px) {
  .error-page { padding: 80px min(80px, 20vw); }
  .left { left: -128px; }
  .right { right: -80px; }
}
</style>
