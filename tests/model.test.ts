import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'vitest'
import { products } from '../server-api/catalog.ts'
import { modelDetail, models } from '../server-api/models.ts'

test('her model kendi kılavuzlarını ve sürüme ait teknik özellikleri gösterir', () => {
  for (const model of models) {
    const { versions, resources } = modelDetail(model)
    assert.equal(resources.slug, model.slug)
    assert.ok(resources.guides.length > 0)
    for (const version of versions) {
      assert.ok(version.fields.length > 0)
      assert.equal(version.slug, version.product.slug)
      for (const field of version.fields) assert.ok(field.lines.length)
    }
    for (const { cards } of resources.guides) {
      for (const card of cards) {
        if (card.image) assert.ok(existsSync('public' + card.image))
        assert.ok(card.body || card.links.length)
        for (const link of card.links) assert.match(link.href, /^(https:\/\/|\/[^/])/)
      }
    }
  }
})

test('Linux tablolarında sürüm, donanım ve destek bağlantıları eksiksiz gelir', () => {
  for (const model of models.filter(item => item.tabs.includes('linux'))) {
    const systems = modelDetail(model).resources.linux
    assert.ok(systems.length)
    if (model.slug === 'laptop13') assert.equal(systems.length, 6)
    for (const system of systems) {
      assert.equal(system.groups.length, 2)
      for (const group of system.groups) {
        assert.ok(group.distros.length)
        for (const distro of group.distros) {
          assert.ok([3, 4].includes(distro.ratings.length))
          assert.equal(distro.ratings.length, group.distros[0].ratings.length)
          assert.equal(distro.links.length, 2)
          if (distro.image) assert.ok(existsSync('public' + distro.image))
        }
      }
    }
  }
})

test('her model sekmesi içerik, resim ve geçerli parça bağlantısı sunar', () => {
  const common = ['overview', 'specs', 'linux', 'downloads-and-guides']
  for (const model of models) {
    const { explore } = modelDetail(model)
    const tabs = model.tabs.filter(name => !common.includes(name))
    assert.deepEqual(explore.map(page => page.tab).sort(), tabs.sort())
    for (const { sections } of explore) {
      assert.ok(sections.length)
      for (const section of sections) {
        for (const file of [section.video, section.mobileVideo, section.chart]) {
          if (file) assert.ok(existsSync('public' + file))
        }
        for (const item of [section, ...section.cards ?? []]) {
          assert.ok(item.title)
          if (item.image) assert.ok(existsSync('public' + item.image))
          for (const link of item.links ?? []) {
            if (!link.href.startsWith('/products/')) continue
            assert.ok(products.some(product => '/products/' + product.slug === link.href), link.href)
          }
        }
        if (section.format === 'benchmark') {
          assert.ok(section.cards?.every(row => Number(row.body) > 0))
        }
      }
    }
  }
})
