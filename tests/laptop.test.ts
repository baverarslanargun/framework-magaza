import { test } from 'vitest'
import assert from 'node:assert/strict'
import { completeBuild, laptops } from './laptopCases.ts'
import { laptopQuote, pricedLaptop, startLaptop } from '../utils/laptop.ts'
import { changeCount, quickSelect } from '../utils/kit.ts'
import { laptopGroups, pricedOptions, selectHardware } from '../utils/variants.ts'

const sixteen = laptops.find(data => data.model.slug === 'laptop16')!
const diy = sixteen.versions.find(version => version.slug === 'laptop16-diy-amd-ai300')!
const prebuilt = sixteen.versions.find(version => version.slug === 'laptop16-amd-ai300')!
const twelve = laptops.find(data => data.model.slug === 'laptop12')!
const ready12 = twelve.versions.find(version => version.slug === 'laptop12-intel-series3')!

test('tüm laptoplarda ilk fiyat, hazır gelen parçalar ve eksik seçimler', () => {
  for (const data of laptops) {
    for (const version of data.versions) {
      const start = startLaptop(version)
      assert.equal(laptopQuote(version, start).total, version.product.price, version.slug)
      assert.equal(pricedLaptop(data, version, start), null)
      if (!version.product.stock) continue
      const result = pricedLaptop(data, version, completeBuild(version))
      assert.equal(result?.total, version.product.price, version.slug)
    }
  }
})

test('her stok ve donanım birleşimi ayrı ayrı fiyatlandırılır', () => {
  for (const data of laptops) {
    for (const version of data.versions) {
      for (const variant of version.variants ?? []) {
        const build = completeBuild(version, variant)
        const result = pricedLaptop(data, version, build)
        const label = JSON.stringify(variant.choices)
        if (variant.soldOut) {
          assert.equal(result, null, label)
          continue
        }
        assert.ok(result, label)
        const included = build.extras.reduce((sum, id) => sum + (id === '16-spacer' ? 12 : 10), 0)
        assert.equal(result.total, variant.amount + included, label)
        assert.equal(result.preorder, !!variant.dispatch, label)
        assert.equal(result.batch, variant.dispatch?.batch)
        for (const group of laptopGroups(version, build)) {
          for (const item of pricedOptions(version, build, group)) {
            const next = structuredClone(build)
            const selected = selectHardware(version, next, group.name, item.label)
            assert.equal(selected, !item.soldOut && !item.unavailable, item.label)
            if (!selected) assert.deepEqual(next, build)
            else assert.ok(laptopQuote(version, next).total > 0)
          }
        }
      }
    }
  }
})

test('hazır Laptop 12 işletim sistemi, işlemci ve renk uyumu', () => {
  const build = startLaptop(ready12)
  assert.equal(build.choices.Color, 'Sage')
  assert.equal(build.extras.length, 4)
  assert.ok(selectHardware(ready12, build, 'System', 'Core 7 350 - US English'))
  assert.equal(laptopQuote(ready12, build).total, 1579)
  assert.equal(selectHardware(ready12, build, 'Operating System', 'Windows 11 Home'), false)
  assert.ok(selectHardware(ready12, build, 'Operating System', 'Windows 11 Pro'))
  assert.equal(laptopQuote(ready12, build).total, 1739)
  assert.equal(selectHardware(ready12, build, 'System', 'Core 3 304 - US English'), false)
  assert.ok(selectHardware(ready12, build, 'Operating System', 'Fedora 44 KDE Plasma'))
  assert.ok(selectHardware(ready12, build, 'System', 'Core 3 304 - US English'))
  assert.equal(laptopQuote(ready12, build).total, 899)
})

test('Laptop 16 ekran kartı, dokunmatik yüzey ve klavye ön siparişi değiştirir', () => {
  const build = startLaptop(diy)
  const price = () => laptopQuote(diy, build)
  const choose = (name: string, label: string) => selectHardware(diy, build, name, label)
  const graphics = 'Expansion Bay Module'
  const rtx = 'Graphics Module (NVIDIA® GeForce RTX™ 5070) - 8GB'
  assert.equal(price().dispatch, undefined)
  assert.ok(choose('System', 'Ryzen™ AI 5 340'))
  assert.equal(price().dispatch?.batch, 'Batch 10')
  assert.equal(choose(graphics, rtx), false)
  assert.ok(choose('System', 'Ryzen™ AI 9 HX 370'))
  assert.equal(price().total, 2029)
  assert.ok(choose(graphics, rtx))
  assert.equal(price().total, 2769)
  assert.ok(choose('Memory', 'DDR5-5600 - 8GB (1 x 8GB)'))
  assert.equal(choose('Power Adapter', 'Power Adapter - 100W - EU/KR'), false)
  assert.ok(choose('Power Adapter', 'Power Adapter - 240W - EU/KR'))
  assert.ok(choose('Bezel', 'Orange'))
  assert.ok(choose('Touchpad', 'Three Piece Touchpad'))
  assert.equal(price().total, 3092)
  assert.equal(price().dispatch, undefined)
  assert.ok(choose('Touchpad', 'One Piece Haptic Touchpad'))
  assert.equal(price().total, 3172)
  assert.equal(price().dispatch?.batch, 'Batch 10')
  assert.ok(choose('Touchpad', 'Three Piece Touchpad'))
  assert.ok(choose('Keyboard', 'One Piece Keyboard Module - US English'))
  assert.equal(build.extras.length, 0)
  assert.equal(price().total, 3092)
  assert.equal(price().dispatch?.batch, 'Batch 10')
  assert.ok(choose('Keyboard', 'French (2nd Gen)'))
  assert.equal(price().dispatch, undefined)
  assert.equal(build.extras.length, 2)
  build.extras.push('16-numpad')
  assert.equal(price().total, 3137)
  build.extras = ['16-numpad']
  assert.equal(price().total, 3113)
})

test('hazır Laptop 16 en ucuz stoktaki ekran kartına göre fiyatlanır', () => {
  const build = startLaptop(prebuilt)
  assert.equal(selectHardware(prebuilt, build, 'System', 'Performance'), false)
  assert.ok(selectHardware(prebuilt, build, 'System', 'Performance Pro'))
  assert.equal(laptopQuote(prebuilt, build).total, 2989)
  assert.equal(selectHardware(prebuilt, build, 'Expansion Bay Module', 'Expansion Bay Shell'), false)
  assert.ok(selectHardware(prebuilt, build, 'System', 'Overkill'))
  assert.equal(laptopQuote(prebuilt, build).total, 4229)
})

test('kartlar renk seçilince fiyatlanır, hazır sistemde dört yuva boş bırakılamaz', () => {
  const build = completeBuild(ready12)
  const kit = ready12.kit!
  const usb = kit.rows.find(item => item.name === 'USB-C')!
  build.extras = changeCount(build.extras, usb, 2)
  assert.equal(pricedLaptop(twelve, ready12, build), null)
  build.extras = changeCount(build.extras, usb, 4)
  assert.equal(laptopQuote(ready12, build).total, 879)
  assert.equal(pricedLaptop(twelve, ready12, build), null)
  build.extras = quickSelect(kit, build.extras)
  assert.equal(pricedLaptop(twelve, ready12, build)?.total, 909)
  build.extras.push('laptop12-stylus', 'framework-laptop-sleeve')
  assert.equal(pricedLaptop(twelve, ready12, build)?.total, 1019)
  build.extras.push('framework-laptop-sleeve')
  assert.equal(pricedLaptop(twelve, ready12, build), null)
})
