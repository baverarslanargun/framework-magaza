import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { catalogRoutes } from './catalog-routes.ts'

const routes = catalogRoutes()
const tags = ['<title>', '<h1', 'name="description"', 'property="og:title"', 'property="og:description"', 'property="og:image"']
const failures: string[] = []

for (const path of routes) {
  const file = join('.output', 'public', path, 'index.html')
  const html = readFileSync(file, 'utf8')
  if (html.includes('This section couldn’t load') || tags.some(tag => !html.includes(tag))) {
    failures.push(path)
  }
}

if (failures.length) {
  console.error('İlk hatalı sayfalar', failures.slice(0, 5))
  throw new Error(failures.length + ' sayfa eksik üretildi. Katalog API bağlantısını denetleyin.')
}
console.log(routes.length + ' katalog ve blog sayfasının başlıkları ile SEO etiketleri doğrulandı.')
