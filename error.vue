<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const missing = computed(() => props.error.statusCode === 404)
const title = 'This page didn’t load'
if (!missing.value) useSeoMeta({ title, robots: 'noindex' })

// Liste sonundaki bir bağlantı hata verince önceki sayfanın kaydırma konumu kalabilir.
onMounted(() => window.scrollTo({ top: 0, behavior: 'instant' }))
</script>

<template>
  <div v-if="missing">
    <NuxtLayout name="default">
      <MissingPage />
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
h1 { font-size: 1.5rem; line-height: 32px; }
@media (width < 1024px) {
  .error-page { padding: 80px min(80px, 22vw); }
}
</style>
