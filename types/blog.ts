export interface Post {
  slug: string
  title: string
  category: string
  date: string
  image: string
  description: string
  excerpt: string
}

type TextTag = 'p' | 'h2' | 'h3' | 'h4' | 'blockquote'

export type ArticleBlock =
  | { kind: TextTag; text: string }
  | { kind: TextTag; parts: { text: string; to?: string }[] }
  | { kind: 'figure'; image: string; alt: string }
  | { kind: 'link'; title: string; to: string }
  | { kind: 'ul' | 'ol'; items: string[] }

export interface Article extends Post {
  body: ArticleBlock[]
}

export interface PostList {
  items: Post[]
  total: number
  page: number
  pages: number
}
