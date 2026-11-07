import { test } from 'node:test'
import assert from 'node:assert/strict'
import { configurator } from '../server-api/configurator.ts'
import { models } from '../server-api/models.ts'
import { defaultBuild, priceBuild, startingVersion } from '../utils/configuration.ts'

const pro = configurator(models.find(item => item.slug === 'laptop13pro')!)
const intel = startingVersion(pro, 'laptop13pro-diy-intel-ultra-3')

test('her bilgisayarın başlangıç fiyatı ürün kartıyla eşleşiyor', () => {
  for (const model of models.filter(item => item.slug !== 'keyboard')) {
    const data = configurator(model)
    assert.ok(startingVersion(data).product.stock > 0)
    for (const version of data.versions) {
      const result = priceBuild(data, defaultBuild(version))
      assert.equal(result?.total, version.product.price, version.slug)
      assert.ok(version.groups.length)
    }
  }
})

test('işlemci farkı ve iki aynı kart bir kez hesaplanıyor', () => {
  const build = defaultBuild(intel)
  build.choices.System = 'Ultra X7 358H'
  build.extras.push('usb-c-expansion-card', 'usb-c-expansion-card')
  const result = priceBuild(pro, build)
  assert.equal(result?.total, 1929)
  build.extras.length = 0
  assert.equal(result?.extras.length, 2)
  assert.equal(result?.labels.filter(label => label.includes('USB-C')).length, 1)
})

test('uyumsuz donanım ve fazla kart reddediliyor', () => {
  const build = defaultBuild(intel)
  build.extras = Array(pro.slots + 1).fill('usb-c-expansion-card')
  assert.equal(priceBuild(pro, build), null)
  build.extras = ['laptop12-stylus']
  assert.equal(priceBuild(pro, build), null)
  build.extras = []
  build.choices.System = 'Ryzen'
  assert.equal(priceBuild(pro, build), null)
  assert.equal(priceBuild(pro, defaultBuild(startingVersion(pro, 'laptop13pro-diy-amd-ai300')))?.total, 1579)
})
