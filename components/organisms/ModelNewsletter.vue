<script setup lang="ts">
import type { ModelFeature } from '~/types/model'

const props = defineProps<{ model: string; feature: ModelFeature }>()
const pro = computed(() => props.model === 'laptop13pro')
const batteryId = computed(() => pro.value ? 'fw13pro-battery-info' : 'fw12-battery-info-anchor')
</script>

<template>
  <div class="closing" :class="model">
    <section class="signup">
      <img
        class="envelope" :src="pro ? '/stories/newsletter-dark.svg' : '/home/newsletter.svg'"
        width="96" height="41" loading="lazy" alt=""
      >
      <h3>{{ feature.title }}</h3>
      <p v-if="feature.body">{{ feature.body }}</p>
      <NewsletterForm product :dark="pro" class="form" />
    </section>
    <FeaturePicture v-if="feature.media" :media="feature.media" />
    <section v-if="feature.href" class="survey">
      <h2>Help shape future Framework products. Click below to take a quick survey.</h2>
      <a class="btn" :href="feature.href" target="_blank" rel="noopener noreferrer">{{ feature.action }}</a>
    </section>
    <div v-if="feature.note" :id="batteryId" class="battery" tabindex="-1">
      <p>ϟ</p>
      <p>{{ feature.note }}</p>
    </div>
  </div>
</template>

<style scoped>
.closing { --sheet: min(100% - 48px, 720px); background: #f2f2f2; color: #1f1f1f; text-align: center; }
.laptop13pro { background: black; color: white; }
.signup { width: var(--sheet); margin: auto; padding-block: 84px 136px; }
.laptop13pro .signup { padding-bottom: 80px; }
.laptop16 .signup { padding-bottom: 200px; }
.envelope { margin: 0 auto 24px; height: auto; }
h3 { font-size: 36px; line-height: 45px; margin-bottom: 16px; }
.form { margin-top: 24px; min-height: 172px; }
.survey { width: var(--sheet); margin: auto; padding-block: 112px; }
.survey h2 { font-size: 30px; line-height: 36px; margin-bottom: 48px; color: #101828; }
.battery { color: white; background: #1f1f1f; padding: 80px 0 48px; font-size: .875rem; line-height: 20px; }
.battery p { width: var(--sheet); margin-inline: auto; }
.battery p + p { margin-top: 18px; }
@media (min-width: 1024px) {
  .closing { --sheet: calc(100% - 48px); }
  .signup { padding-block: 116px 128px; }
  .signup :is(h3, .form) { width: 672px; margin-inline: auto; }
  .laptop13 .signup :is(h3, .form) { width: min(672px, 66.667%); }
  .laptop13pro .signup { padding-bottom: 60px; }
  .laptop16 .signup { padding-bottom: 208px; }
  .envelope { width: 33.333%; max-width: 448px; }
  h3 { font-size: 48px; line-height: 60px; }
  .form { margin-top: 36px; min-height: 123px; }
  .survey { width: calc(var(--sheet) / 2 - 12px); padding-block: 160px; }
  .survey h2 { margin-bottom: 56px; }
  .battery { padding-block: 96px 56px; }
  .battery p { width: calc(var(--sheet) * 2 / 3 - 8px); }
}
@media (min-width: 1280px) {
  .closing { --sheet: min(100% - 80px, 1360px); }
  .signup :is(h3, .form), .laptop13 .signup :is(h3, .form) { width: 896px; }
  .envelope { width: 448px; }
}
</style>
