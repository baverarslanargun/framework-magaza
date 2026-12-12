import { test } from 'vitest'
import assert from 'node:assert/strict'
import { createPinia, setActivePinia } from 'pinia'
import { useCartStore } from '../stores/cart.ts'
import { priceBuild } from '../utils/configuration.ts'
import { quickSelect, replaceParts } from '../utils/kit.ts'
import { laptopReceipt } from '../utils/receipt.ts'
import { checkedLines } from '../utils/order.ts'
import { completeBuild, laptops } from './laptopCases.ts'

for (const data of laptops) {
  for (const version of data.versions) {
    test(version.slug + ' - sipariş, düzenleme ve stok denetimi', () => {
      setActivePinia(createPinia())
      const cart = useCartStore()
      const product = version.product
      const lines = () => checkedLines(cart.items, [product], [data])
      if (!version.variants?.length || !version.kit) {
        assert.equal(product.stock, 0)
        assert.equal(cart.add(product, 1), false)
        return
      }

      for (const variant of version.variants) {
        const build = completeBuild(version, variant)
        const result = priceBuild(data, build)
        const label = JSON.stringify(variant.choices)
        if (variant.soldOut) {
          assert.equal(result, null, label)
          continue
        }

        assert.ok(result, label)
        assert.ok(cart.add(product, 1, result))
        const item = cart.items[0]
        assert.equal(item.preorder, !!variant.dispatch, label)
        const [saved] = lines()
        assert.equal(saved.unit, result.total, label)
        assert.equal(saved.options, result.labels.join('\n'))
        assert.equal(saved.batch, result.batch, label)
        assert.equal(saved.ships, result.ships, label)
        build.extras = quickSelect(version.kit, build.extras)
        if (!version.kit.popular) build.extras.push('audio-expansion-card')
        const edited = priceBuild(data, build)
        assert.ok(edited, label)
        assert.ok(cart.add(product, 1, edited, item.id))
        assert.equal(cart.count, 1)
        assert.equal(lines()[0].key, item.id)
        assert.equal(lines()[0].unit, edited.total)
        assert.equal(cart.subtotal, edited.total)
        const receipt = laptopReceipt(version, edited)
        const parts = receipt.sections.flatMap(section => section.rows)
        const extra = parts.reduce((sum, item) => sum + (item.amount ?? 0), 0)
        assert.equal(receipt.sections[0].amount + extra, edited.total)
        cart.remove(item.id)
        assert.equal(cart.count, 0)
      }
    })
  }
}

test('Laptop 13 Pro fiyat dökümü ürün, çerçeve ve adaptörü ayrı gösterir', () => {
  const data = laptops.find(item => item.model.slug === 'laptop13pro')!
  const version = data.versions.find(item => item.slug === 'laptop13pro-diy-intel-ultra-3')!
  const choices = {
    System: 'Ultra X9 388H', Memory: 'LPCAMM2 - LPDDR5X - 64GB',
    Storage: 'ADATA MARS 970 PLUS PCIe® 5.0 M.2 2280 - 2TB',
    'Operating System': 'Windows 11 Pro (Download)', Bezel: 'Translucent Orange',
    Keyboard: 'French - Graphite', 'Power Adapter': 'Power Adapter - 100W - EU/KR',
  }
  const config = priceBuild(data, { choices, extras: [], slug: version.slug })!
  assert.equal(config.total, 4548)
  const receipt = laptopReceipt(version, config)
  assert.equal(receipt.title, choices.System)
  assert.equal(receipt.sections[0].amount, 4473)
  assert.deepEqual(receipt.sections[1].rows.map(item => item.amount), [10, undefined, 65])
})

test('hazır 13 Pro kutusunda kart seçilmeden de tornavida ve sistem özellikleri listelenir', () => {
  const data = laptops.find(item => item.model.slug === 'laptop13pro')!
  const version = data.versions.find(item => item.slug === 'laptop13pro-amd-ai300')!
  const build = completeBuild(version)
  build.extras = []
  const result = priceBuild(data, build)
  assert.ok(result)
  assert.equal(result.total, 4119)
  const receipt = laptopReceipt(version, result)
  assert.equal(receipt.features.length, 6)
  assert.ok(receipt.features.includes('Windows 11 Pro'))
  assert.deepEqual(receipt.sections.at(-1), {
    title: 'Accessories', rows: [{ text: 'Framework Screwdriver', amount: 0 }], amount: 0,
  })
})

test('hazır Overkill paketinde ara parçaların yanında ek tuş takımı da sipariş edilebilir', () => {
  const data = laptops.find(item => item.model.slug === 'laptop16')!
  const version = data.versions.find(item => item.slug === 'laptop16-amd-ai300')!
  const build = completeBuild(version, version.variants!.find(row => row.hapticDispatch))
  build.extras.push('16-numpad')
  const result = priceBuild(data, build)
  assert.ok(result)
  assert.equal(result.total, 4274)
  assert.equal(result.preorder, false)
  const receipt = laptopReceipt(version, result)
  assert.equal(receipt.title, 'Overkill - GeForce RTX 5070')
  assert.equal(receipt.sections[0].amount, 4145)
  assert.equal(receipt.sections[0].rows[0].text, 'System: AMD Ryzen™ AI 300 Series - Overkill')
  assert.deepEqual(receipt.sections[1].rows.slice(-2), [
    { text: '2 x Spacer: Framework Laptop 16 Spacer - Black', amount: 24 },
    { text: 'Numpad: Framework Laptop 16 Numpad Module (2nd Gen)', amount: 45 },
  ])
  assert.deepEqual(receipt.sections[2].rows, [{ text: '6 x USB-C (Aluminum - Silver)', amount: 60 }])
  setActivePinia(createPinia())
  const cart = useCartStore()
  assert.ok(cart.add(version.product, 1, result))
  assert.equal(checkedLines(cart.items, [version.product], [data])[0].unit, 4274)
  build.extras.push('16-numpad')
  assert.equal(priceBuild(data, build), null)
})

test('her bağlantı kartı yapılandırıcıdaki üst sınırına kadar sipariş edilebilir', () => {
  for (const data of laptops) {
    for (const version of data.versions) {
      if (!version.kit || !version.product.stock) continue
      for (const part of version.kit.rows.filter(row => row.kind === 'port')) {
        const build = completeBuild(version)
        const label = version.slug + ' - ' + part.name
        const cards = Array<string>(part.max).fill(part.items[0].slug)
        build.extras = replaceParts(build.extras, part, cards)
        const result = priceBuild(data, build)
        assert.ok(result, label)
        setActivePinia(createPinia())
        const cart = useCartStore()
        assert.ok(cart.add(version.product, 1, result))
        assert.equal(checkedLines(cart.items, [version.product], [data])[0].unit, result.total, label)
        build.extras.push(part.items[0].slug)
        assert.equal(priceBuild(data, build), null, label)
      }
    }
  }
})
