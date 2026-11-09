<script setup lang="ts">
import type { Post } from '~/types/blog'

const slug = String(useRoute().params.slug)
const api = useCatalogApi()
const { data, status, error, refresh } = await useAsyncData('post:' + slug, () => api<Post>('/blog/' + encodeURIComponent(slug)))
if (error.value?.statusCode === 404) throw createError({ statusCode: 404, statusMessage: 'Post not found', fatal: true })
usePageMeta(
  () => data.value?.title ?? 'Blog', () => data.value?.description || data.value?.excerpt.slice(0, 155) || 'Read the Framework blog.',
  () => data.value?.image || '/info/blog/0.avif',
)
</script>

<template>
  <main>
    <BlogTopics :active="data?.category.toLowerCase() || 'all'" />
    <DataStatus :pending="status === 'pending'" :error="!!error" :empty="!data" @retry="refresh()">
      <article v-if="data" class="wrap section stack">
        <h1>{{ data.title }}</h1>
        <p>{{ data.category }} | <time :datetime="data.date">{{ orderDate(data.date) }}</time></p>
        <img :src="data.image" :alt="data.title">
        <h2 v-if="data.description">{{ data.description }}</h2>
        <p>{{ data.excerpt }}</p>
        <p class="small muted">Excerpt from the Framework blog</p>
        <div class="row">
          <a class="btn" :href="'https://frame.work/fr/en/blog/' + data.slug" target="_blank" rel="noopener noreferrer">Read the full post <AppIcon name="open_in_new" :size="18" /></a>
          <NuxtLink class="link" to="/blog">All posts</NuxtLink>
        </div>
      </article>
    </DataStatus>
  </main>
</template>

<style scoped>
article { max-width: 896px; gap: 24px; line-height: 1.75; }
h1 { font-size: clamp(2rem, 4vw, 3.5rem); }
h2 { font-size: 1.375rem; }
</style>
