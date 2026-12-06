import { test } from 'vitest'
import assert from 'node:assert/strict'
import { completeBuild, laptops } from './laptopCases.ts'
import { buildWarning, laptopQuote, lockedSteps, pricedLaptop, startLaptop } from '../utils/laptop.ts'
import { changeCount, quickSelect, suggestedKit } from '../utils/kit.ts'
import { batchHistory, laptopGroups, pricedOptions, selectHardware } from '../utils/variants.ts'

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

test('önce Windows 11 Pro seçilirse yalnızca Core 7 kalır', () => {
  const build = startLaptop(ready12)
  const options = (name: string) => pricedOptions(ready12, build, ready12.groups.find(row => row.name === name)!)
  assert.deepEqual(options('System').map(item => item.fullPrice), [899, 1239, 1219, 1219, 1579])
  assert.deepEqual(options('Operating System').map(item => item.difference), [0, 0, 0])
  assert.ok(selectHardware(ready12, build, 'Operating System', 'Windows 11 Pro'))
  const quote = laptopQuote(ready12, build)
  assert.equal(quote.total, 1739)
  assert.deepEqual(quote.missing, ['System', 'Power Adapter'])
  assert.deepEqual(options('Operating System').map(item => item.difference), [-840, -730, 0])
  assert.ok(options('System').every(item => !item.fullPrice))
  assert.deepEqual(options('System').filter(item => !item.unavailable).map(item => item.label), ['Core 7 350 - US English'])
  assert.equal(selectHardware(ready12, build, 'System', 'Core 3 304 - US English'), false)
})

test('ekran, renk ve bellek işlemciden önce seçilebilir', () => {
  const versions = laptops.flatMap(data => data.versions)
  const display = versions.find(item => item.slug === 'laptop13-diy-amd-ai300')!
  const screenFirst = startLaptop(display)
  assert.ok(selectHardware(display, screenFirst, 'Display', '2.8K Display'))
  assert.equal(laptopQuote(display, screenFirst).total, 1679)
  const processors = pricedOptions(display, screenFirst, display.groups[0])
  assert.deepEqual(processors.map(item => !!item.soldOut), [true, true, false])
  assert.ok(processors.every(item => !item.fullPrice))

  const colored = versions.find(item => item.slug === 'laptop12-diy-intel-series3')!
  const colorFirst = startLaptop(colored)
  assert.ok(selectHardware(colored, colorFirst, 'Color', 'Black'))
  assert.deepEqual(pricedOptions(colored, colorFirst, colored.groups[1]).map(item => item.difference), [0, 260, 510])

  const pro = versions.find(item => item.slug === 'laptop13pro-diy-intel-ultra-3')!
  const ramFirst = startLaptop(pro)
  assert.ok(selectHardware(pro, ramFirst, 'Memory', 'LPCAMM2 - LPDDR5X - 64GB'))
  assert.equal(laptopQuote(pro, ramFirst).total, 2689)
  assert.deepEqual(pricedOptions(pro, ramFirst, pro.groups[0]).map(item => item.fullPrice), [1349, 1909, 2139])
})

test('yalnızca Laptop 16 için sonraki adımlar ilk eksik seçimi bekler', () => {
  for (const data of laptops) {
    for (const version of data.versions.filter(row => row.product.stock > 0)) {
      const build = startLaptop(version)
      const locked = () => lockedSteps(version, laptopQuote(version, build).missing)
      if (data.model.slug !== 'laptop16') {
        assert.deepEqual(locked(), [])
        continue
      }
      assert.ok(locked().includes('Expansion Bay Module'))
      assert.ok(locked().includes('Expansion Cards'))
      assert.ok(selectHardware(version, build, 'System', completeBuild(version).choices.System))
      assert.ok(!locked().includes('Expansion Bay Module'))
      assert.ok(locked().includes('Keyboard'))
      assert.deepEqual(lockedSteps(version, laptopQuote(version, completeBuild(version)).missing), [])
    }
  }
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

test('uyarı tek eksik adıma döner ve kart adedini renk seçiminden ayırır', () => {
  const build = completeBuild(ready12)
  const usb = ready12.kit!.rows.find(item => item.name === 'USB-C')!
  const warning = () => buildWarning(laptopQuote(ready12, build))
  build.extras = changeCount(build.extras, usb, 2)
  assert.deepEqual(warning(), { section: 'Expansion Cards', message: 'Please select at least 4 Expansion Cards.' })
  build.extras = changeCount(build.extras, usb, 4)
  assert.equal(warning().message, 'All choices have not been made for Expansion Cards.')
  delete build.choices['Power Adapter']
  assert.deepEqual(warning(), { message: 'Please make a selection for each option' })
  build.extras = quickSelect(ready12.kit!, build.extras)
  assert.deepEqual(warning(), { section: 'Power Adapter', message: 'Make a selection for Power Adapter' })
  const prepared = completeBuild(prebuilt)
  prepared.extras = prepared.extras.filter(id => id === '16-spacer')
  assert.equal(buildWarning(laptopQuote(prebuilt, prepared)).message, 'Please select at least 6 Expansion Cards.')
})

test('Laptop 12 önerisi kasayı izler, önceki kart seçimi kendiliğinden değişmez', () => {
  for (const version of twelve.versions.filter(item => item.slug.includes('-diy-'))) {
    const kit = version.kit!
    const original = structuredClone(kit.popular)
    const chosen = quickSelect(kit, [])
    const finishes = version.groups.find(item => item.name === 'Color')!.options
    for (const { label } of finishes) {
      const proposed = suggestedKit(kit, label)
      const extras = quickSelect(proposed, chosen)
      const usbC = kit.rows.find(item => item.name === 'USB-C')!
      const usbA = kit.rows.find(item => item.name.startsWith('USB-A'))!
      const color = 'Plastic - ' + label
      assert.equal(usbC.items.find(item => item.slug === extras[0])?.label, color)
      assert.equal(extras[1], extras[0])
      assert.equal(usbA.items.find(item => item.slug === extras[2])?.label,
        version.slug.endsWith('13gen') ? 'Aluminum - Silver' : color)
      assert.ok(proposed.description?.includes(color))
      assert.deepEqual(chosen, original)
      assert.deepEqual(kit.popular, original)
    }
  }
})

test('hazır 13 Pro klavye seçilince ön siparişi sistem başlığında gösterir', () => {
  const pro = laptops.find(item => item.model.slug === 'laptop13pro')!
  const version = pro.versions.find(item => item.slug === 'laptop13pro-amd-ai300')!
  const build = startLaptop(version)
  const options = (name: string) => pricedOptions(version, build, version.groups.find(item => item.name === name)!)
  assert.equal(options('System')[0].fullPrice, 4159)
  assert.ok(options('Keyboard').every(option => option.dispatch?.batch === 'Batch 15'))
  assert.ok(selectHardware(version, build, 'Keyboard', 'German - Graphite'))
  assert.ok(options('Keyboard').every(option => !option.dispatch))
  assert.equal(options('System')[0].fullPrice, undefined)
  assert.equal(options('System')[0].dispatch?.batch, 'Batch 15')
  assert.equal(laptopQuote(version, build).total, 4159)
})

test('Laptop 13 ekranı işlemci stoklarını ve indirimleri günceller', () => {
  const laptop = laptops.find(data => data.model.slug === 'laptop13')!
  const version = laptop.versions.find(row => row.slug === 'laptop13-diy-amd-ai300')!
  const system = version.groups.find(item => item.name === 'System')!
  const build = startLaptop(version)
  const prices = () => pricedOptions(version, build, system)
  assert.deepEqual(prices().map(item => item.discount), ['9% Off', '13% Off', '13% Off'])
  assert.ok(selectHardware(version, build, 'System', 'Ryzen™ AI 9 HX 370'))
  assert.ok(selectHardware(version, build, 'Display', '2.8K Display'))
  assert.deepEqual(prices().map(item => item.discount), [undefined, undefined, '13% Off'])
  assert.equal(prices()[0].soldOut, true)
  assert.equal(selectHardware(version, build, 'System', 'Ryzen™ AI 5 340'), false)
  assert.equal(laptopQuote(version, build).total, 1679)
})

test('sınırlı parti takvimi normal üretimle biter ve asıl listeyi değiştirmez', () => {
  const versions = laptops.find(data => data.model.slug === 'laptop13pro')!.versions
  const intel = versions.find(item => item.slug === 'laptop13pro-diy-intel-ultra-3')!
  const sold = versions.find(item => item.slug === 'laptop13pro-intel-ultra-3')!
  const limited = batchHistory(intel, 'Limited Batch 5')
  assert.equal(limited.length, 6)
  assert.deepEqual(limited.at(-1), ['Batch 26', 'Ships Feb'])
  assert.equal(intel.calendars?.['Limited Batch 5'].length, 5)
  assert.equal(batchHistory(intel, 'Batch 26').length, 26)
  const rows = batchHistory(sold, sold.groups[0].options[0].calendar)
  assert.equal(rows.length, 25)
  assert.equal(new Set(rows.map(([name]) => name)).size, rows.length)
  assert.equal(rows.at(-1)?.[1], 'Ships Feb - Sold Out')
})
