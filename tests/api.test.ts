import { beforeAll, afterAll, describe, test } from 'vitest'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { existsSync } from 'node:fs'
import { app } from '../server-api/app.ts'
import { brands, categories, products } from '../server-api/catalog.ts'
import type { ProductDetail, ProductList, Suggestion } from '../types/api.ts'
import { productPath } from '../utils/productPath.ts'
import { modelDetail, models } from '../server-api/models.ts'
import { articleBySlug, posts, blogPage } from '../server-api/blog.ts'

test('yazı gövdesi yalnızca tekil blog isteğinde gelir', () => {
  assert.equal(articleBySlug('olmayan-yazi'), undefined)
  assert.ok(blogPage('all', 1).items.every(post => !('body' in post)))
  for (const post of posts) {
    const body = articleBySlug(post.slug)!.body
    assert.ok(body.length > 0)
    for (const block of body) {
      if (block.kind === 'figure') {
        assert.ok(existsSync('public' + block.image))
      } else if (block.kind === 'link') {
        assert.match(block.to, /^https:\/\/(www\.youtube\.com|docs\.google\.com)\//)
      } else if ('parts' in block) {
        assert.ok(block.parts.length)
        for (const part of block.parts) {
          if (part.to) assert.match(part.to, /^(https:\/\/|\/(?!\/))/)
        }
      } else {
        assert.ok(['p', 'h2', 'h3', 'h4', 'blockquote', 'ol', 'ul'].includes(block.kind))
        assert.ok('items' in block ? block.items.length : block.text.trim())
      }
    }
  }
})

test('blog sayfalandırması, kategoriler ve kapak görselleri tutarlı', () => {
  assert.equal(new Set(posts.map(post => post.slug)).size, posts.length)
  assert.equal(blogPage('all', 1).pages, 17)
  assert.equal(blogPage('all', 18).items.length, 0)
  assert.ok(blogPage('reviews', 1).items.every(post => post.category === 'Reviews'))
  for (const post of posts) assert.ok(existsSync('public' + post.image))
})

test('model sürümleri doğru ürün kodu ve galeriyle eşleşiyor', () => {
  assert.equal(models.length, 6)
  for (const model of models) {
    const data = modelDetail(model)
    assert.ok(data.versions.length)
    for (const image of [model.image, model.mobile, model.feature, model.specImage, model.guideImage, model.upgrade, model.video, model.mobileVideo, model.film, model.gamingImage, model.modulesImage, model.badge]) {
      if (image) assert.ok(existsSync('public' + image))
    }
    for (const version of data.versions) {
      assert.equal(version.slug, version.product.slug)
      assert.ok(version.fields.length >= 10)
      assert.ok(version.gallery.length)
      for (const image of version.gallery) assert.ok(existsSync('public' + image))
    }
  }
})

test('model tanıtımlarındaki medya, kartlar ve bağlantılar geçerli', () => {
  for (const model of models) {
    const { features, ports } = modelDetail(model)
    assert.ok(features.length > 0)
    for (const section of features) {
      if (section.format === 'ports') assert.ok(ports.length)
      for (const item of [section, ...section.cards ?? []]) {
        const media = item.media
        if (media) {
          assert.ok(media.alt && media.width > 0 && media.height > 0)
          for (const file of [media.image, media.video, media.mobileVideo, media.mobile]) {
            if (file) assert.ok(existsSync('public' + file), file)
          }
        }
        if (item.href?.startsWith('/products/')) {
          assert.ok(products.some(p => '/products/' + p.slug === item.href))
        }
        if (item.href?.includes('?product=')) assert.ok(model.editions.includes(item.href.split('=')[1]))
      }
    }
    for (const port of ports) assert.ok(port.product.compatibility.includes(model.slug))
  }
})

test('ürün kodları, kategori ve görsel yolları tutarlı', () => {
  assert.ok(products.length >= 100 && categories.length >= 10 && brands.length >= 8)
  assert.equal(new Set(products.map(product => product.sku)).size, products.length)
  assert.equal(new Set(products.map(product => product.slug)).size, products.length)
  for (const product of products) {
    assert.equal(new Set(product.compatibility).size, product.compatibility.length)
    assert.ok(brands.some(item => item.slug === product.brand))
    assert.ok(product.categories.every(slug => categories.some(item => item.slug === slug)))
    assert.ok(product.images.length > 0)
    for (const image of product.images) assert.ok(existsSync('public' + image))
    if (product.thumbnail) assert.ok(existsSync('public' + product.thumbnail))
  }
})

describe('Express istekleri', () => {
  let server: ReturnType<typeof app.listen>
  let base: string
  beforeAll(async () => {
    server = app.listen(0, '127.0.0.1')
    await once(server, 'listening')
    const address = server.address()
    assert.ok(address && typeof address !== 'string')
    base = `http://127.0.0.1:${address.port}/api/`
  })
  afterAll(() => { server.close() })
  const get = (path: string) => fetch(base + path, { headers: { Origin: 'http://localhost:3000' } })

  test('tüm katalog kaynakları okunuyor', async () => {
    const slug = 'laptop13pro-diy-intel-ultra-3'
    for (const path of [
      'health', 'banners', 'brands', 'brands/intel', 'categories', 'categories/parts',
      'campaigns', 'campaigns/outlet', 'products/' + slug, 'products/' + slug + '/related',
      'products/' + slug + '/variants', 'suggestions?q=Laptop', 'models', 'models/laptop13pro',
      'configurations/laptop16',
    ]) {
      const response = await get(path)
      assert.equal(response.status, 200, path)
      assert.equal(response.headers.get('access-control-allow-origin'), 'http://localhost:3000')
      assert.ok(await response.json())
    }
  })

  test('Factory Seconds kitinde stok dışı işlemciler ve seçilebilir sistemler ayrılır', async () => {
    const kit = products.find(item => item.sku === 'FRUPFSKIT02')
    assert.ok(kit)
    const result: ProductDetail = await (await get('products/' + kit.slug)).json()
    const { product, factoryKit } = result
    assert.ok(factoryKit)
    assert.equal(product.stock, 0)
    assert.equal(product.images.length, 6)
    assert.equal(factoryKit.photos.length, product.images.length)
    const [system, memory, os, storage] = factoryKit.groups
    assert.ok(system.disabled)
    assert.equal(system.options[system.initial].price, product.price)
    assert.deepEqual(system.options.map(item => item.price), [569, 569, 639])
    assert.equal(system.options[2].previousPrice, 709)
    assert.deepEqual(os.options.map(item => item.price), [145, 259, undefined])
    for (const group of [memory, os, storage]) {
      assert.ok(!group.disabled)
      assert.equal(group.options[group.initial].label, 'None (bring your own)')
    }
  })

  test('Sage kartı arama önerisinden stok koduyla açılır', async () => {
    const suggestions: Suggestion[] = await (await get('suggestions?q=USB-C%20Sage')).json()
    const sage = suggestions.find(item => item.slug === 'usb-c-expansion-card')
    assert.ok(sage)
    assert.equal(productPath(sage), '/products/usb-c-expansion-card?v=FRACCQ000F')
    assert.equal(productPath({ slug: sage.slug }), '/products/usb-c-expansion-card')
  })

  test('favorilerde stok kodlarının sırası korunuyor', async () => {
    const ids = [products[3].sku, products[0].sku]
    const response = await get('selection?sku=' + ids.join(','))
    const items: { sku: string }[] = await response.json()
    assert.deepEqual(items.map(item => item.sku), ids)
  })

  test('okul sürümleri aramadan ve doğrudan ürün adresinden açılır', async () => {
    const listing: ProductList = await (await get('products')).json()
    const education: ProductList = await (await get('search?q=Laptop%2012%20EDU')).json()
    assert.equal(listing.total, products.filter(item => !item.educationOnly).length)
    assert.ok(education.items.length && education.items.every(item => item.educationOnly))
    for (const product of education.items) {
      assert.equal((await get('products/' + product.slug)).status, 200)
    }
  })

  for (const endpoint of ['products', 'search']) {
    test(endpoint + ' filtre, sıralama ve sayfalama', async () => {
      const url = endpoint + '?q=usb&category=expansion-cards&limit=3&sort=price-asc'
      const first: ProductList = await (await get(url)).json()
      const next: ProductList = await (await get(url + '&page=2')).json()
      assert.equal(first.items.length, 3)
      assert.equal(next.page, 2)
      const items = [...first.items, ...next.items]
      assert.equal(new Set(items.map(item => item.sku)).size, 6)
      assert.ok(items.every(item => item.categories.includes('expansion-cards')))
      const prices = items.map(item => item.price)
      assert.deepEqual(prices, [...prices].sort((a, b) => a - b))
    })
  }

  test('USB-C araması USB-A kartlarını getirmiyor', async () => {
    const data: ProductList = await (await get('search?q=usb-c&category=expansion-cards')).json()
    assert.ok(data.total > 0)
    assert.ok(data.items.every(item => item.title.includes('USB-C')))
    const sorted: ProductList = await (await get('products?category=expansion-cards&sort=price-asc')).json()
    assert.ok(sorted.items[0].price > 0)
  })

  test('boş sonuç, hatalı sorgu ve eksik ürün ayrılıyor', async () => {
    assert.equal((await (await get('search?q=doesnotexist')).json()).total, 0)
    for (const query of ['page=0', 'min=30&max=20', 'limit=3000', 'sort=bad']) {
      assert.equal((await get('products?' + query)).status, 400)
    }
    assert.equal((await get('products/missing')).status, 404)
    assert.equal((await get('models/missing')).status, 404)
    assert.equal((await get('configurations/keyboard')).status, 404)
  })
})
