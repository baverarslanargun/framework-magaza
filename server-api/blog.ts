import type { Post, PostList } from '../types/blog.ts'
import { readData } from './catalog.ts'

export const posts = readData<Post>('blog')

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
