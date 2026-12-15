<script setup lang="ts">
import type { ModelDetail } from '~/types/model'

const props = defineProps<{ detail: ModelDetail }>()
const route = useRoute()
const { region } = useRegion()
const current = computed(() =>
  props.detail.versions.find(v => v.slug === route.query.slug) ?? props.detail.versions[0])
const product = computed(() => current.value.product)
const series = computed(() => props.detail.model.slug)
const captions: Record<string, string> = {
  laptop12: 'Available in Intel® Core™ processors.',
  laptop13: 'Available with the latest AMD Ryzen™ AI 300 Series processors.',
  laptop16: 'Available with the latest AMD Ryzen™ AI 300 Series processors.',
  desktop: 'Available with the latest AMD Ryzen™ AI Max PRO 400 Series processors',
}

const options = computed(() => props.detail.versions.map(v => ({ slug: v.slug, label: v.product.title })))

function select(slug: string) {
  return navigateTo({ path: route.path, query: { ...route.query, slug } })
}
</script>

<template>
  <section class="specs" :class="series">
    <h2 v-if="series === 'laptop13pro'" class="banner">Specs</h2>
    <div class="layout">
      <figure>
        <img :src="detail.model.specImage" :alt="detail.model.name">
        <figcaption v-if="captions[series]">{{ captions[series] }}</figcaption>
      </figure>
      <div>
        <h2 v-if="series !== 'laptop13pro'">Specs</h2>
        <SpecSelector v-if="options.length > 1" :options="options" :value="current.slug" @select="select" />
        <dl>
          <template v-for="field in current.fields" :key="field.label">
            <div>
              <dt>{{ field.label }}</dt>
              <dd>
                <span v-for="(line, index) in field.lines" :key="index"
                  :class="{ bold: line.bold, paragraph: line.paragraph, inline: line.inline, action: line.action }">
                  <br v-for="space in line.spaces ?? 0" :key="space">
                  <img v-if="line.image" :src="line.image" :alt="line.text" :width="line.width" :height="line.height" loading="lazy">
                  <NuxtLink v-else-if="line.href" :to="line.href" :class="{ 'btn dark': line.action }">{{ line.text }}</NuxtLink>
                  <template v-else>{{ line.text }}</template>
                </span>
              </dd>
            </div>
            <div v-if="field.label === 'Release Year'">
              <dt>Price</dt>
              <dd>
                <template v-if="series !== 'keyboard'">Starting at </template>
                <PriceText :amount="current.listPrice ?? product.price" :region="region" />
              </dd>
            </div>
          </template>
        </dl>
      </div>
    </div>
  </section>
</template>

<style scoped>
.specs { background: #f2f2f2; color: #1f1f1f; }
.layout { width: min(100% - 48px, 720px); margin-inline: auto; padding-block: 176px 80px; }
.laptop12 .layout, .laptop16 .layout { padding-top: 96px; }
.laptop13pro { background: #f5f5f4; }
.laptop13pro .layout { padding-top: 64px; }
.banner { font-size: 40px; line-height: 50px; background: black; color: white; text-align: center; padding: 96px 24px 80px; }
.layout h2 { margin-bottom: 48px; }
figure { display: none; }
dl, figcaption { font-size: .875rem; line-height: 20px; }
.laptop13pro .layout > div { padding-top: 48px; }
dl { margin-block: 48px; }
dl > div { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); padding-block: 40px; border-top: 1px solid #bdbdbb; }
dt, dd { overflow-wrap: anywhere; }
dt, .bold { font-weight: 600; }
dt { padding-right: 12px; }
dd > span:not(:first-child, .inline)::before { content: ''; display: block; }
dd > .paragraph::before { margin-top: 16px; }
dd > .action::before { margin-top: 24px; }
.action a { border: 1px solid white; font-size: .875rem; line-height: inherit; min-height: 0; background: black; }
@media (min-width: 380px) and (max-width: 500px) {
  .action a { width: max-content; max-width: calc(100% + 20px); padding-inline: 8px; }
}
dd img { max-width: 100%; }
@media (min-width: 1024px) {
  .layout {
    width: calc(100% - 48px); padding-block: 192px 96px;
    display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); gap: 80px;
  }
  .laptop13pro .layout { padding-top: 80px; }
  .layout h2 { font-size: 48px; line-height: 1; }
  .banner { font-size: 72px; line-height: 1; padding-bottom: 96px; }
  figure { display: block; position: sticky; top: 184px; align-self: start; }
  figure img { border-radius: 12px; width: 100%; }
  figcaption { margin-top: 24px; font-weight: 500; }
  dl { font-size: 1rem; line-height: 24px; }
}
@media (min-width: 1280px) {
  .layout { width: min(100% - 80px, 1360px); }
}
</style>
