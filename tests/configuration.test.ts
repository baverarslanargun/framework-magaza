import { completeBuild } from './laptopCases.ts'
import { test } from 'vitest'
import { existsSync } from 'node:fs'
import assert from 'node:assert/strict'
import { configurator } from '../server-api/configurator.ts'
import { models } from '../server-api/models.ts'
import { readData } from '../server-api/catalog.ts'
import { questionGroups } from '../data/questionGroups.ts'
import type { HelpItem } from '../types/configurator.ts'
import { defaultBuild, editionTarget, oppositeEdition, priceBuild, startingVersion } from '../utils/configuration.ts'

test('sürüm değiştirme bağlantıları siparişe açık olan karşı sürümü gösterir', () => {
  for (const model of models.filter(item => item.slug.startsWith('laptop'))) {
    const { versions } = configurator(model)
    for (const current of versions) {
      const other = oppositeEdition(versions, current)
      if (!other) {
        assert.equal(model.slug, 'laptop13')
        assert.ok(current.slug.includes('-diy-'))
        continue
      }
      assert.notEqual(other.slug.includes('-diy-'), current.slug.includes('-diy-'))
      assert.ok(other.product.stock > 0)
    }
  }
  assert.equal(oppositeEdition(pro.versions, intel)?.slug, 'laptop13pro-amd-ai300')
})

const pro = configurator(models.find(item => item.slug === 'laptop13pro')!)
const intel = startingVersion(pro, 'laptop13pro-diy-intel-ultra-3')

test('sürüm kartı stoktaki bilgisayarı korur, eski seriden güncel sürüme gider', () => {
  for (const model of models.filter(item => item.slug.startsWith('laptop'))) {
    const { versions } = configurator(model)
    for (const current of versions) {
      const diy = current.slug.includes('-diy-')
      const target = editionTarget(versions, current, diy)
      if (current.product.stock) assert.equal(target, current)
      else if (model.slug === 'laptop13' && !diy) assert.equal(target, undefined)
      else assert.ok(target?.product.stock, current.slug)
      assert.equal(editionTarget(versions, current, !diy), oppositeEdition(versions, current))
    }
  }
})

test('karşılaştırma sütunları ve SSS ilgili sistemle eşleşiyor', () => {
  const versions = models.filter(m => m.slug !== 'keyboard').flatMap(m => configurator(m).versions)
  const tables = versions.filter(v => v.comparison)
  assert.equal(tables.length, 14)
  const sections = readData<{ slug: string; id: number; items: HelpItem[] }>('frequent')
  assert.equal(sections.length, 94)
  for (const section of sections) {
    const version = versions.find(v => v.slug === section.slug)!
    const name = Object.keys(questionGroups).find(key => questionGroups[key].includes(section.id))!
    assert.deepEqual(version.questions[name], section.items)
  }
  for (const v of tables) {
    const table = v.comparison!
    const options = v.groups.find(g => g.name === 'System')!.options
    assert.deepEqual(table.options, options.map(option => option.label))
    if (v.slug.startsWith('laptop')) {
      assert.ok(table.image && existsSync('public' + table.image))
      assert.equal(table.models?.length, options.length)
      for (const [index, model] of (table.models ?? []).entries()) {
        assert.ok(model.title.includes(options[index].label))
        assert.ok(model.price > 0 && model.ships)
      }
    }
    for (const row of table.rows) assert.equal(row.values.length, table.options.length)
  }
})

test('her bilgisayarın başlangıç fiyatı ürün kartıyla eşleşiyor', () => {
  for (const model of models.filter(item => item.slug !== 'keyboard')) {
    const data = configurator(model)
    assert.ok(startingVersion(data).product.stock > 0)
    for (const version of data.versions) {
      const result = priceBuild(data, version.media ? completeBuild(version) : defaultBuild(version))
      if (version.media && !version.product.stock) {
        assert.equal(result, null)
        continue
      }
      assert.equal(result?.total, version.product.price, version.slug)
      assert.ok(version.groups.length)
    }
  }
})

test('işlemci farkı ve iki aynı kart bir kez hesaplanıyor', () => {
  const build = completeBuild(intel)
  build.choices.System = 'Ultra X7 358H'
  build.extras.push('usb-c-expansion-card', 'usb-c-expansion-card')
  const result = priceBuild(pro, build)
  assert.equal(result?.total, 1929)
  build.extras.length = 0
  assert.equal(result?.extras.length, 2)
  assert.equal(result?.labels.filter(label => label.includes('USB-C')).length, 1)
})

test('uyumsuz donanım ve fazla kart reddediliyor', () => {
  const build = completeBuild(intel)
  build.extras = Array(pro.slots + 1).fill('usb-c-expansion-card')
  assert.equal(priceBuild(pro, build), null)
  build.extras = ['laptop12-stylus']
  assert.equal(priceBuild(pro, build), null)
  build.extras = []
  build.choices.System = 'Ryzen'
  assert.equal(priceBuild(pro, build), null)
  assert.equal(priceBuild(pro, completeBuild(startingVersion(pro, 'laptop13pro-diy-amd-ai300')))?.total, 1579)
})

test('tek parça klavye seçildiğinde ek modül siparişe ve fiyata girmez', () => {
  const data = configurator(models.find(model => model.slug === 'laptop16')!)
  const version = startingVersion(data, 'laptop16-diy-amd-ai300')
  const build = completeBuild(version)
  const price = version.product.price
  build.extras = ['16-rgb-macropad']
  assert.equal(priceBuild(data, build)?.total, price + 65)
  build.choices.Keyboard = 'One Piece Keyboard Module - US English'
  assert.equal(priceBuild(data, build), null)
  build.extras = []
  const result = priceBuild(data, build)
  assert.equal(result?.total, price)
  assert.equal(result?.choices['Input Modules'], undefined)
  assert.equal(result?.preorder, true)
})

test('masaüstünde ön panel seçimi ve modele ait yardım konuları gelir', () => {
  const data = configurator(models.find(model => model.slug === 'desktop')!)
  const version = startingVersion(data, 'desktop-diy-amd-aimax300')
  const build = defaultBuild(version)
  build.choices.Tiles = '3 × Pack of 7 - Orange Diagonal'
  assert.equal(priceBuild(data, build)?.total, version.product.price + 18)
  assert.ok(data.help.Tiles.length)
  assert.equal(data.help.Keyboard, undefined)
})
