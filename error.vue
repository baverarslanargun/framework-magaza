<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const missing = computed(() => props.error.statusCode === 404)
const title = computed(() => missing.value ? 'Bu sayfayı bulamadık' : 'Sayfa yüklenemedi')
useSeoMeta({ title, robots: 'noindex' })
</script>

<template>
  <main class="error-page">
    <img src="/logo.svg" width="160" height="22" alt="Framework">
    <p>{{ error.statusCode }}</p>
    <h1>{{ title }}</h1>
    <p>{{ missing ? 'Adresi kontrol edin veya ana sayfaya dönün.' : 'Bağlantınızı kontrol edip sayfayı yenileyin.' }}</p>
    <a v-if="!missing" href="">Yeniden dene</a>
    <a href="/" @click.prevent="clearError({ redirect: '/' })">Ana sayfaya dön</a>
  </main>
</template>

<style scoped>
.error-page { max-width: 720px; margin: 15vh auto; padding: 24px; }
img { filter: invert(1); margin-bottom: 48px; }
a { display: inline-block; margin: 24px 24px 0 0; }
</style>
