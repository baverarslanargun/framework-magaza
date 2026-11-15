import type { Article, ArticleBlock, Post, PostList } from '../types/blog.ts'
import { readData, readRecord } from './catalog.ts'

export const posts = readData<Post>('blog')

const bodies = readRecord<ArticleBlock[]>('postBody')

export function articleBySlug(slug: string): Article | undefined {
  const post = posts.find(item => item.slug === slug)
  if (post) return { ...post, body: bodies[slug] ?? [] }
}

export function blogPage(category: string, page: number): PostList {
  const filtered = category === 'all' ? posts : posts.filter(item => item.category.toLowerCase() === category)
  const start = (page - 1) * 8
  return {
    items: filtered.slice(start, start + 8),
    total: filtered.length,
    page,
    pages: Math.ceil(filtered.length / 8),
  }
}
