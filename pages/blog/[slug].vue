<script setup lang="ts">
import { blogTopics } from '~/data/navigation'
import type { Article } from '~/types/blog'

const slug = String(useRoute().params.slug)
const api = useCatalogApi()
const { data, status, error, refresh } = await useAsyncData('post:' + slug, () => api<Article>('/blog/' + encodeURIComponent(slug)))
if (error.value?.statusCode === 404) throw createError({ statusCode: 404, statusMessage: 'Post not found', fatal: true })
usePageMeta(
  () => data.value?.title ?? 'Blog', () => data.value?.description || data.value?.excerpt.slice(0, 155) || 'Read the Framework blog.',
  () => data.value?.image || '/info/blog/0.avif',
)
</script>

<template>
  <main>
    <BlogTopics :topics="blogTopics" @open="$router.push($event)" :active="data?.category.toLowerCase() || 'all'" />
    <DataStatus :pending="status === 'pending'" :error="!!error" :empty="!data" @retry="refresh()">
      <article v-if="data" class="wrap section">
        <h1>{{ data.title }}</h1>
        <p class="meta">{{ data.category }} | <time :datetime="data.date">{{ orderDate(data.date) }}</time></p>
        <img :src="data.image" :alt="data.title">
        <div class="body">
          <template v-for="(block, index) in data.body" :key="index">
            <figure v-if="block.kind === 'figure'">
              <img :src="block.image" :alt="block.alt" loading="lazy">
            </figure>
            <a v-else-if="block.kind === 'link'" :href="block.to" target="_blank" rel="noopener noreferrer" class="link">
              {{ block.title }} <AppIcon name="open_in_new" :size="18" />
            </a>
            <component :is="block.kind" v-else>
              <template v-if="'text' in block">{{ block.text }}</template>
              <template v-else-if="'parts' in block">
                <template v-for="(part, i) in block.parts" :key="i">
                  <NuxtLink v-if="part.to" :to="part.to">{{ part.text }}</NuxtLink>
                  <template v-else>{{ part.text }}</template>
                </template>
              </template>
              <template v-else>
                <li v-for="(line, i) in block.items" :key="i">{{ line }}</li>
              </template>
            </component>
          </template>
          <p v-if="!data.body.length">{{ data.excerpt }}</p>
        </div>
        <div class="row">
          <a class="btn" :href="'https://frame.work/fr/en/blog/' + data.slug" target="_blank" rel="noopener noreferrer">Original post <AppIcon name="open_in_new" :size="18" /></a>
          <NuxtLink class="link" to="/blog">All posts</NuxtLink>
        </div>
      </article>
    </DataStatus>
  </main>
</template>

<style scoped>
article { max-width: 944px; overflow-wrap: anywhere; padding-top: 64px; }
h1 { font-size: 36px; line-height: 40px; margin-bottom: 16px; }
.meta { margin-bottom: 32px; }
img { width: 100%; height: auto; }
figure { margin: 32px 0; }
.body a { text-decoration: underline; text-underline-offset: .15em; }
.body { font-size: 18px; line-height: 1.65; margin-block: 32px 48px; }
.body > * + * { margin-top: 1.25em; }
.body :is(ul, ol) { padding-left: 1.5em; }
.body ul { list-style-type: disc; }
.body ol { list-style-type: decimal; }
li + li { margin-top: .5em; }
h2 { font-size: 1.5rem; }
@media (max-width: 767px) {
  article { padding-top: 32px; }
  h1 { font-size: 24px; line-height: 32px; margin-bottom: 8px; }
  .body { font-size: 16px; }
}
</style>
