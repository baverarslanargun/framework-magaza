import assert from 'node:assert/strict'
import { test } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useCartStore } from '../stores/cart.ts'
import { recoverLaptop, reviewLaptop } from '../utils/reviewBuild.ts'
import { priceBuild } from '../utils/configuration.ts'
import { mergeBag } from '../utils/bag.ts'
import { checkedLines } from '../utils/order.ts'
import { completeBuild, laptops } from './laptopCases.ts'

const model = laptops.find(d => d.model.slug === 'laptop16')!
const diy = model.versions.find(v => v.slug === 'laptop16-diy-amd-ai300')!

test('eski ara parça ve tuş takımı seçimleri iki defa ücretlendirilmez', () => {
  for (const [label, expected] of [
    ['2 × Black Spacer', ['16-spacer', '16-spacer']],
    ['2 × Lavender Spacer', ['16-spacer-frakdc0006', '16-spacer-frakdc0006']],
    ['2 × LED Matrix', ['16-led-matrix', '16-led-matrix']],
    ['RGB Macropad (2nd Gen)', ['16-rgb-macropad']],
    ['Numpad (2nd Gen)', ['16-numpad']],
  ] as const) {
    const saved = completeBuild(diy)
    saved.choices['Input Modules'] = label
    saved.extras = []
    const draft = recoverLaptop(diy, saved)
    assert.deepEqual(draft.extras, expected)
    assert.ok(priceBuild(model, draft))
    assert.equal(saved.choices['Input Modules'], label)
    assert.deepEqual(recoverLaptop(diy, { ...saved, extras: draft.extras }), draft)
  }
})

test('uyumsuz donanım ve bulunmayan ekler atılırken diğer seçimler korunur', () => {
  const saved = completeBuild(diy)
  saved.choices.Memory = 'Eski bellek'
  saved.choices['Expansion Bay Module'] = 'Graphics Module (NVIDIA® GeForce RTX™ 5070) - 8GB'
  saved.extras.push('usb-c-expansion-card', 'eski-kart')
  const recovered = recoverLaptop(diy, saved)
  assert.equal(recovered.choices.System, saved.choices.System)
  assert.equal(recovered.choices.Memory, undefined)
  assert.equal(recovered.choices['Expansion Bay Module'], undefined)
  assert.deepEqual(recovered.extras, ['16-spacer', '16-spacer', 'usb-c-expansion-card'])
  assert.equal(priceBuild(model, recovered), null)
})

test('sepet düzenlemesi onaylanmadan ücret, gönderim tarihi veya satır değişmez', () => {
  setActivePinia(createPinia())
  const cart = useCartStore()
  const draft = completeBuild(diy)
  const config = priceBuild(model, draft)!
  assert.ok(cart.add(diy.product, 1, config))
  const item = cart.items[0]
  const order = () => checkedLines(cart.items, [diy.product], [model])
  assert.equal(reviewLaptop(diy, item), '')
  item.price += 1
  assert.match(reviewLaptop(diy, item), /price/)
  assert.throws(order, /price/)
  item.price -= 1
  item.configuration!.ships = 'Ships May'
  assert.match(reviewLaptop(diy, item), /shipping/)
  assert.throws(order, /configuration/)
  item.configuration!.choices['Input Modules'] = '2 × Black Spacer'
  item.configuration!.extras = []
  const before = JSON.stringify(item)
  assert.match(reviewLaptop(diy, item), /options/)
  const recovered = recoverLaptop(diy, { slug: item.slug, ...item.configuration! })
  assert.equal(JSON.stringify(item), before)
  assert.ok(cart.add(diy.product, 1, priceBuild(model, recovered)!, item.id))
  assert.equal(cart.items.length, 1)
  assert.equal(cart.items[0].id, item.id)
  assert.equal(reviewLaptop(diy, cart.items[0]), '')
  assert.equal(order()[0].unit, config.total)
})

test('okunamayan yapılandırma diğer sepet satırlarını engellemez', () => {
  setActivePinia(createPinia())
  const cart = useCartStore()
  assert.ok(cart.add(diy.product, 1, priceBuild(model, completeBuild(diy))!))
  const line = cart.items[0]
  const broken = JSON.parse(JSON.stringify(line))
  broken.id = 'incomplete'
  delete broken.configuration.extras
  assert.deepEqual(mergeBag([broken], [line]), [line])
  broken.configuration.extras = [false]
  assert.deepEqual(mergeBag([line], [broken]), [line])
})

test('satıştaki tüm sürümler eski kayıt denetiminden aynı seçim ve tutarla geçer', () => {
  setActivePinia(createPinia())
  const cart = useCartStore()
  let count = 0
  for (const data of laptops) {
    for (const version of data.versions) {
      for (const variant of version.variants?.filter(v => !v.soldOut) ?? []) {
        const saved = completeBuild(version, variant)
        const recovered = recoverLaptop(version, saved)
        const config = priceBuild(data, saved)!
        assert.ok(config, version.slug)
        assert.deepEqual(priceBuild(data, recovered), config, version.slug)
        assert.ok(cart.add(version.product, 1, config))
        assert.equal(reviewLaptop(version, cart.items[0]), '')
        cart.clear()
        count++
      }
    }
  }
  assert.equal(count, 59)
})
