<script setup lang="ts">
import { blogTopics } from '~/data/navigation'
import type { PostList } from '~/types/blog'

defineProps<{ category: string; data?: PostList | null; pending: boolean; failed: boolean }>()
defineEmits<{ retry: [] }>()
const route = useRoute()

async function select(page: number) {
  await navigateTo({ path: route.path, query: { page } })
  window.scrollTo(0, 0)
}
</script>

<template>
  <main>
    <h1 class="sr-only">Framework blog</h1>
    <BlogTopics :topics="blogTopics" @open="$router.push($event)" :active="category" />
    <div class="wrap section">
      <DataStatus :pending="pending" :error="failed" :empty="!data?.items.length" empty-text="No posts on this page." @retry="$emit('retry')">
        <template #empty><NuxtLink to="/blog" class="btn">All posts</NuxtLink></template>
        <div v-if="data" class="posts">
          <article v-for="(post, i) in data.items" :key="post.slug" :class="{ lead: i < 2 }">
            <NuxtLink :to="'/blog/' + post.slug" :aria-label="post.title">
              <img :src="post.image" alt="" width="770" height="562" :loading="i === 0 ? 'eager' : 'lazy'">
            </NuxtLink>
            <div class="stack">
              <h2><NuxtLink :to="'/blog/' + post.slug">{{ post.title }}</NuxtLink></h2>
              <p class="muted">{{ post.category }} | <time :datetime="post.date">{{ orderDate(post.date) }}</time></p>
              <template v-if="i < 2">
                <p class="excerpt">{{ post.excerpt }}</p>
                <NuxtLink class="btn outline" :to="'/blog/' + post.slug">Read More <AppIcon name="arrow_forward" :size="18" /></NuxtLink>
              </template>
            </div>
          </article>
        </div>
      </DataStatus>
      <PageNumbers v-if="data?.items.length" :page="data.page" :pages="data.pages" @select="select" />
    </div>
  </main>
</template>

<style scoped>
.section { padding-top: 64px; }
.posts { display: grid; gap: 56px 24px; }
img { aspect-ratio: 2168 / 1582; width: 100%; object-fit: cover; }
.stack { margin-top: 16px; }
h2 a { text-decoration: none; }
h2 a:hover { text-decoration: underline; }
.btn { align-self: flex-start; }
.excerpt { display: -webkit-box; -webkit-line-clamp: 6; -webkit-box-orient: vertical; overflow: hidden; }
@media (min-width: 768px) {
  .posts { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 72px 24px; }
  .lead { grid-column: 1 / -1; display: grid; grid-template-columns: 1.4fr 1fr; gap: 6%; align-items: center; }
  .lead .stack { margin: 0; }
}
@media (min-width: 1100px) {
  .section { padding-top: 112px; }
  .posts { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 104px 24px; }
  .lead { grid-template-columns: 56.5% 34.6%; gap: 8.9%; }
  .lead h2 { font-size: clamp(2.375rem, 3.5vw, 3rem); line-height: 1.1; }
  .lead .btn { margin-top: 16px; }
}
</style>
