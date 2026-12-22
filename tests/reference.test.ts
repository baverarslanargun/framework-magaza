import { test } from 'vitest'
import assert from 'node:assert/strict'
import { products } from '../server-api/catalog.ts'
import { catalogRoutes, computerEditions, retiredLaptop } from '../scripts/catalog-routes.ts'
import { referenceLocation } from '../utils/reference.ts'

test('model ve yardım adresleri doğru sayfayı açıyor', () => {
  assert.deepEqual(referenceLocation('/fr/en', {}), { path: '/', query: {} })
  assert.deepEqual(referenceLocation('/fr/en/laptop13pro-support', {}), {
    path: '/laptop13pro', query: { tab: 'downloads-and-guides' },
  })
  assert.deepEqual(referenceLocation('/products/framework-wireless-touchpad-keyboard', { tab: 'specs' }), {
    path: '/keyboard', query: { tab: 'specs' },
  })
  const slug = 'laptop13pro-diy-intel-ultra-3'
  assert.deepEqual(referenceLocation('/fr/en/products/' + slug + '/configuration/new', {}), {
    path: '/configure/laptop13pro', query: { product: slug },
  })
  assert.deepEqual(referenceLocation('/fr/en/product_faqs/' + slug, { faqable_id: '276' }), {
    path: '/configure/laptop13pro', query: { product: slug, faq: '276' },
  })
})

test('mağaza kartları ara sayfaya uğramadan kendi yapılandırmasını açar', () => {
  const editions = computerEditions()
  assert.equal(new Set(editions).size, 18)
  const systems = products.filter(product => product.model)
  const pages = catalogRoutes()
  for (const product of systems) {
    const path = '/products/' + product.slug
    const to = referenceLocation(path, { v: product.sku }, editions)
    if (product.bundle || product.slug === retiredLaptop) {
      assert.equal(to, undefined)
      assert.equal(pages.includes(path), product.bundle === true)
      continue
    }
    assert.deepEqual(to, { path: '/configure/' + product.model, query: { product: product.slug } })
    assert.deepEqual(referenceLocation('/fr/en' + path, {}, editions), to)
    assert.equal(pages.includes(path), true)
  }
  assert.equal(referenceLocation('/products/laptop16-mainboard-amd-ai300', {}, editions), undefined)
})

test('eski filtreler aynı modelin farklı sürümlerini tekilleştiriyor', () => {
  const match = referenceLocation('/fr/en/marketplace', {
    'compatibility[]': ['laptop13_intel_core_11th_gen', 'chromebook', '\tlaptop13_amd_ryzen_7040_series'],
    'availability[]': ['in_stock', 'coming_soon'],
    'outlet[]': ['Refurbished'],
  })
  assert.deepEqual(match, {
    path: '/marketplace',
    query: { compatibility: 'laptop13', status: 'available,coming-soon', campaign: 'outlet' },
  })
})

test('kısa bağlantı tekrar çevrilmez ve başka siteye yönlendirme yapılmaz', () => {
  assert.equal(referenceLocation('/marketplace', { compatibility: 'laptop13' }), undefined)
  assert.equal(referenceLocation('/fr/en//example.org', {}), undefined)
  assert.equal(referenceLocation('/fr/en//example', {}), undefined)
})
