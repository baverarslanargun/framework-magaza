export interface Post {
  slug: string
  title: string
  category: string
  date: string
  image: string
  description: string
  excerpt: string
}

export interface PostList {
  items: Post[]
  total: number
  page: number
  pages: number
}
