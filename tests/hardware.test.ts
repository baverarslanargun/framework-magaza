import { test } from 'vitest'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { configurator } from '../server-api/configurator.ts'
import { products } from '../server-api/catalog.ts'
import { models } from '../server-api/models.ts'

const laptops = models.filter(model => model.slug.startsWith('laptop')).map(configurator)
const versions = laptops.flatMap(data => data.versions)

test('satılabilir her sistem, sürümde gösterilen gerçek seçeneklerden oluşur', () => {
  assert.equal(versions.length, 16)
  let available = 0
  for (const version of versions) {
    const variants = version.variants ?? []
    assert.equal(variants.some(row => !row.soldOut), version.product.stock > 0, version.slug)
    for (const row of variants) {
      if (!row.soldOut) available++
      assert.ok(row.amount > 0)
      for (const [name, label] of Object.entries(row.choices)) {
        const group = version.groups.find(item => item.name === name)
        assert.ok(group?.options.some(item => item.label === label), version.slug + ': ' + label)
      }
    }
  }
  assert.equal(available, 59)
})

test('bileşen fotoğrafları ve sevkiyat dönemleri yerel katalogda bulunur', () => {
  for (const version of versions) {
    for (const group of version.groups) {
      assert.equal(new Set(group.options.map(option => option.label)).size, group.options.length)
      for (const option of group.options) {
        if (option.calendar) {
          const dates = version.calendars?.[option.calendar]
          assert.ok(dates?.length)
          assert.equal(dates.at(-1)?.[0], option.calendar)
        }
        for (const photo of [option.image, option.preview]) {
          if (photo) assert.ok(existsSync('public' + photo), photo)
        }
      }
    }
  }
})

test('paketlerdeki tüm renkler, fiyatlar ve önerilen kartlar katalogla eşleşir', () => {
  for (const version of versions) {
    const kit = version.kit
    if (!kit) {
      assert.equal(version.product.stock, 0)
      continue
    }
    const slugs = new Set<string>()
    for (const part of kit.rows) {
      assert.ok(part.max > 0)
      if (part.icon) assert.ok(existsSync('public' + part.icon))
      for (const item of part.items) {
        const product = products.find(p => p.slug === item.slug)
        assert.equal(product?.price, part.price, item.slug)
        assert.ok(!slugs.has(item.slug))
        slugs.add(item.slug)
        if (item.icon) assert.ok(existsSync('public' + item.icon))
      }
    }
    for (const slug of [...kit.included, ...kit.popular ?? []]) {
      assert.ok(slugs.has(slug), version.slug + ': ' + slug)
    }
  }
})
