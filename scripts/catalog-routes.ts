import { brands, campaigns, categories, products, readData } from '../server-api/catalog.ts'
import type { ComputerModel } from '../types/model.ts'
import type { Post } from '../types/blog.ts'

export const retiredLaptop = 'laptop13-intel-ultra-1'

export function computerEditions() {
  const models = readData<ComputerModel>('models')
  return models.filter(model => model.slug !== 'keyboard').flatMap(model => model.editions)
    .filter(slug => slug !== retiredLaptop)
}

export function catalogRoutes() {
  const posts = readData<Post>('blog')
  const models = readData<ComputerModel>('models')
  const topics = new Set(posts.map(post => post.category.toLowerCase()))
  return [
    '/', '/marketplace', '/models', '/search', '/blog',
    ...categories.map(item => '/marketplace/' + item.slug),
    ...brands.map(item => '/brands/' + item.slug),
    ...campaigns.map(item => '/campaigns/' + item.slug),
    ...products.filter(item => item.slug !== retiredLaptop).map(item =>
      item.slug === 'framework-wireless-touchpad-keyboard' ? '/keyboard' : '/products/' + item.slug,
    ),
    ...models.filter(model => model.slug !== 'keyboard').flatMap(model => ['/' + model.slug, '/configure/' + model.slug]),
    ...posts.map(post => '/blog/' + post.slug),
    ...Array.from(topics, topic => '/blog/category/' + topic),
  ]
}
