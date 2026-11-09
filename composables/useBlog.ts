import type { PostList } from '~/types/blog'

export function useBlog(category: string) {
  const route = useRoute()
  const api = useCatalogApi()
  const page = computed(() => Number(route.query.page || 1))
  const key = computed(() => 'blog:' + category + ':' + page.value)
  usePageMeta(
    category === 'all' ? 'Blog' : 'Blog / ' + category,
    'News, reviews and updates from Framework.', '/info/blog/0.avif',
  )
  return useAsyncData(key, () => api<PostList>('/blog', { query: { category, page: page.value } }))
}
