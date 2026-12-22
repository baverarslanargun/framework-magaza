import { test } from 'vitest'
import assert from 'node:assert/strict'
import { createPinia, setActivePinia } from 'pinia'
import { useCartStore } from '../stores/cart.ts'
import { configurator } from '../server-api/configurator.ts'
import { models } from '../server-api/models.ts'
import { completeBuild } from './laptopCases.ts'
import { priceBuild, startingVersion } from '../utils/configuration.ts'
import { checkedLines } from '../utils/order.ts'

test('sipariş aynı kartın hem bilgisayardaki hem sepetteki adedini sayıyor', () => {
  setActivePinia(createPinia())
  const cart = useCartStore()
  const data = configurator(models.find(item => item.slug === 'laptop13pro')!)
  const version = startingVersion(data)
  const card = data.cards.find(item => item.slug === 'usb-c-expansion-card')!
  const build = completeBuild(version)
  build.extras = [card.slug]
  const result = priceBuild(data, build)
  assert.ok(result)
  cart.add(version.product, 1, result)
  cart.add(card, 1)
  const products = [version.product, card]
  const lines = checkedLines(cart.items, products, [data])
  assert.equal(lines.length, 2)
  assert.equal(lines[1].sku, card.sku)
  assert.equal(lines[0].unit, version.product.price + card.price)
  assert.throws(() => checkedLines(cart.items, [version.product, { ...card, stock: 1 }], [data]), /stock/)
  cart.items[0].price = 1
  assert.throws(() => checkedLines(cart.items, products, [data]), /price/)
  assert.throws(() => checkedLines(cart.items, [], [data]), /stock/)
})
