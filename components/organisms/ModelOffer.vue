<script setup lang="ts">
import type { ModelFeature } from '~/types/model'

defineProps<{ model: string; feature: ModelFeature }>()
</script>

<template>
  <section :class="[model, feature.format]">
    <div class="content">
      <FeaturePicture v-if="feature.media" :media="feature.media" class="illustration" />
      <div class="copy">
        <h3 v-if="feature.format === 'business'">{{ feature.title }}</h3>
        <h2 v-else>{{ feature.title }}</h2>
        <p v-if="feature.body">{{ feature.body }}</p>
        <NuxtLink v-if="feature.href" :to="feature.href" class="btn">{{ feature.action }}</NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
section { background: #f2f2f2; color: #101828; }
.laptop13pro { background: black; color: white; }
.content { position: relative; margin-inline: auto; }
.business { padding-bottom: 112px; }
.laptop13.business { padding-bottom: 96px; }
.business:not(.laptop12) .content { width: min(100% - 48px, 720px); }
.business:not(.laptop12) :deep(img) { border-radius: 12px; }
h3 { font-size: 24px; line-height: 32px; }
.business .copy { padding-top: 32px; }
.business .btn { margin-top: 40px; }
.btn { border: 1px solid #2a2422; color: #2a2422; background: white; }
.laptop12.business, .repair { text-align: center; }
.laptop12.business { padding: 80px 0 128px; }
.laptop12 .copy, .repair .copy { width: min(100% - 48px, 720px); margin: auto; }
.laptop12.business .copy { padding-top: 12px; }
.laptop12 h3 { font-size: 36px; line-height: 40px; }
.laptop12 .btn, .repair .btn { margin-top: 28px; }
.repair { padding-bottom: 64px; }
.repair .copy { margin-top: 24px; }
.repair h2 { font-size: 32px; line-height: 40px; }
.repair p { margin-top: 16px; line-height: 28px; }
.laptop16.repair h2 { font-family: FrameworkPixel, sans-serif; font-weight: 400; }
.laptop16.repair .btn { color: white; background: black; border: 0; }
.laptop13pro.repair .btn { color: #1f1f1f; background: white; border: 0; }
.laptop13pro.repair .copy { margin-top: 0; }
@media (max-width: 1023px) {
  .business:not(.laptop12) h3 { max-width: 708px; }
  .laptop16.business { padding-bottom: 160px; }
}
.btn:hover { background: #eaf5f5; color: black; }
@media (min-width: 1024px) {
  .business { padding-bottom: 160px; }
  .laptop13pro.business { padding-bottom: 104px; }
  .repair, .laptop13.business { padding-bottom: 80px; }
  .business:not(.laptop12) .content { width: calc(100% - 48px); text-align: center; }
  .business:not(.laptop12) .copy { position: absolute; inset: 0 0 auto; padding-top: 40px; color: #101828; }
  .business:not(.laptop12) h3 { width: fit-content; margin-inline: auto; }
  .laptop12.business { padding: 104px 0 160px; }
  .laptop12.business .copy { padding-top: 16px; }
  .laptop12 h3 { font-size: 60px; line-height: 1; }
  .laptop12 .btn, .repair .btn { margin-top: 32px; }
  .repair .copy, .laptop12 .copy { width: min((100% - 48px) * 2 / 3 - 8px, 899px); }
  .repair .copy { margin-top: 32px; }
  .repair h2 { font-size: 48px; line-height: 1; }
}
@media (min-width: 1280px) {
  .business:not(.laptop12) .content { width: min(100% - 80px, 1360px); }
  .repair .copy, .laptop12 .copy { width: min((100% - 80px) * 2 / 3 - 8px, 899px); }
}
</style>
