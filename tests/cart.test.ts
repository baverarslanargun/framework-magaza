import { afterEach, test, vi } from 'vitest'
import assert from 'node:assert/strict'
import { createPinia, setActivePinia } from 'pinia'
import { products } from '../server-api/catalog.ts'
import { useCartStore } from '../stores/cart.ts'
import { checkedLines } from '../utils/order.ts'
import { priceBuild } from '../utils/configuration.ts'
import { completeBuild, laptops } from './laptopCases.ts'
import { mergeBag } from '../utils/bag.ts'

afterEach(() => { vi.unstubAllGlobals() })

test('hesap sepeti diğer sekmeye yalnız haber verir, yeni veriyi tekrar yazmaz', async () => {
  const setItem = vi.fn()
  vi.stubGlobal('localStorage', { getItem: () => null, setItem })
  setActivePinia(createPinia())
  const cart = useCartStore()
  const save = vi.fn(async () => {})
  await cart.loadAccount({ read: async () => [], save })
  cart.add(products[0], 1)
  await cart.waitForSave()
  assert.equal(save.mock.calls.length, 1)
  assert.equal(setItem.mock.lastCall?.[0], 'account-bag-change')
  assert.match(setItem.mock.lastCall?.[1], /^cart:[a-f0-9-]+$/)
  await cart.refreshAccount()
  assert.equal(cart.count, 0)
  cart.markOrdered()
  await cart.waitForSave()
  assert.match(setItem.mock.lastCall?.[1], /^order:[a-f0-9-]+$/)
  assert.equal(save.mock.calls.length, 1)
})

test('diğer sekmenin eski sepeti yeni ürünün üstüne yazılamaz', async () => {
  vi.stubGlobal('localStorage', { getItem: () => null, setItem: vi.fn() })
  setActivePinia(createPinia())
  const cart = useCartStore()
  await cart.loadAccount({ read: async () => [], save: async () => {} })
  const pending = cart.refreshAccount()
  await Promise.resolve()
  cart.add(products[0], 1)
  await pending
  assert.equal(cart.count, 1)
  await cart.waitForSave()
})

test('bozuk yerel kayıttan sonra misafir yeniden sepete ekleyebilir', () => {
  const setItem = vi.fn()
  vi.stubGlobal('localStorage', { getItem: () => '{', setItem })
  setActivePinia(createPinia())
  const cart = useCartStore()
  cart.loadGuest()
  assert.equal(cart.count, 0)
  cart.add(products[0], 1)
  assert.equal(setItem.mock.lastCall?.[0], 'guest-bag')
  assert.equal(JSON.parse(setItem.mock.lastCall?.[1])[0].sku, products[0].sku)
})

test('yazma hatası sepeti silmez ve yeniden kayıt yapılabilir', () => {
  const setItem = vi.fn().mockImplementationOnce(() => { throw new Error('Dolu') })
  vi.stubGlobal('localStorage', { getItem: () => '[]', setItem })
  setActivePinia(createPinia())
  const cart = useCartStore()
  cart.loadGuest()
  cart.add(products[0], 1)
  assert.equal(cart.failed, true)
  assert.equal(cart.count, 1)
  cart.persist()
  assert.equal(cart.failed, false)
  assert.equal(setItem.mock.calls.length, 2)
})

test('oturum açarken misafir sepeti hesabın stok sınırını aşmıyor', () => {
  setActivePinia(createPinia())
  const cart = useCartStore()
  const product = { ...products[0], stock: 5 }
  cart.add(product, 3)
  const account = cart.items[0]
  const guest = { ...account, id: 'guest' }
  const merged = mergeBag([account], [guest])
  assert.equal(merged.length, 1)
  assert.equal(merged[0].quantity, 5)
  assert.equal(account.quantity, 3)
  assert.equal(mergeBag([account], [account])[0].quantity, 3)
})

test('aynı üründe adet birleşiyor ve stok sınırı korunuyor', () => {
  setActivePinia(createPinia())
  const cart = useCartStore()
  const item = products[0]
  assert.equal(cart.add(item, 1), true)
  assert.equal(cart.add(item, 1), true)
  assert.equal(cart.items.length, 1)
  assert.equal(cart.add(item, item.stock), false)
  cart.update(cart.items[0].id, -1)
  assert.equal(cart.count, 2)
  assert.equal(cart.subtotal, item.price * 2)
  cart.remove(cart.items[0].id)
  assert.equal(cart.count, 0)
})

test('yapılandırma düzenlenince yeni satır eklenmiyor', () => {
  setActivePinia(createPinia())
  const cart = useCartStore()
  const data = laptops.find(item => item.model.slug === 'laptop12')!
  const version = data.versions.find(item => item.slug === 'laptop12-diy-intel-13gen')!
  const product = version.product
  const build = priceBuild(data, completeBuild(version))!
  assert.ok(cart.add(product, 2, build))
  const id = cart.items[0].id
  const upgraded = priceBuild(data, completeBuild(version, version.variants?.find(item => item.amount > build.total)))!
  assert.ok(upgraded.total > build.total)
  assert.ok(cart.add(product, 2, upgraded, id))
  assert.equal(cart.items.length, 1)
  assert.equal(cart.subtotal, upgraded.total * 2)
})

test('ön sipariş ve stoklu bilgisayarlar aynı sepette ayrı sınırlara tabidir', () => {
  setActivePinia(createPinia())
  const cart = useCartStore()
  const data = laptops.find(item => item.model.slug === 'laptop16')!
  const version = data.versions.find(item => item.slug === 'laptop16-diy-amd-ai300')!
  const preorder = priceBuild(data, completeBuild(version, version.variants?.find(item => item.dispatch)))!
  const stock = priceBuild(data, completeBuild(version, version.variants?.find(item => !item.dispatch)))!
  assert.equal(cart.freeShipping, false)
  assert.ok(cart.add(version.product, 1, preorder))
  assert.equal(cart.deposit, 100)
  assert.equal(cart.freeShipping, true)
  assert.equal(cart.add(version.product, 2, preorder), false)
  cart.update(cart.items[0].id, 2)
  assert.equal(cart.count, 1)
  assert.ok(cart.add(version.product, 5, stock))
  assert.equal(cart.add(version.product, 1, stock), false)
  assert.equal(cart.count, 6)
  assert.equal(cart.limit, '')
  assert.equal(checkedLines(cart.items, [version.product], [data]).length, 2)
  const id = cart.items[0].id
  assert.ok(cart.add(version.product, 1, preorder, id))
  assert.equal(cart.add(version.product, 1, stock, id), false)
  cart.items[0].quantity = 2
  assert.match(cart.limit, /one computer/)
  assert.throws(() => checkedLines(cart.items, [version.product], [data]), /limit/)
  cart.update(id, 1)
  assert.equal(cart.limit, '')
  cart.remove(id)
  assert.equal(cart.deposit, 0)
  assert.equal(cart.count, 5)
  cart.items[0].preorder = true
  cart.items[0].quantity = 1
  assert.throws(() => checkedLines(cart.items, [version.product], [data]), /configuration/)
})

test('farklı ön siparişlerin depozitosu düzenleme ve silme işlemlerini izler', () => {
  setActivePinia(createPinia())
  const cart = useCartStore()
  const data = laptops.find(item => item.model.slug === 'laptop13pro')!
  const ready = data.versions.find(version => version.slug === 'laptop13pro-amd-ai300')!
  const intel = data.versions.find(version => version.slug === 'laptop13pro-diy-intel-ultra-3')!
  const first = priceBuild(data, completeBuild(intel))!
  const keyboard = (name: string, count: number) => {
    const build = completeBuild(ready)
    build.choices.Keyboard = name + ' - Graphite'
    build.extras = build.extras.slice(0, count)
    return priceBuild(data, build)!
  }
  const pro = keyboard('International English', 3)
  const british = keyboard('British English', 4)
  assert.ok(cart.add(intel.product, 1, first))
  assert.ok(cart.add(ready.product, 1, pro))
  assert.equal(cart.deposit, 200)
  assert.ok(cart.add(ready.product, 1, british))
  assert.equal(cart.subtotal, first.total + 4149 + 4159)
  assert.equal(cart.deposit, 300)
  assert.equal(cart.limit, '')
  const lines = checkedLines(cart.items, [intel.product, ready.product], [data])
  assert.deepEqual(lines.map(line => line.unit), [first.total, 4149, 4159])
  assert.ok(cart.add(ready.product, 1, keyboard('German', 0), cart.items[1].id))
  assert.equal(cart.subtotal, first.total + 4119 + 4159)
  assert.equal(cart.deposit, 300)
  cart.remove(cart.items[2].id)
  assert.equal(cart.deposit, 200)
  cart.remove(cart.items[1].id)
  assert.equal(cart.deposit, 100)
  assert.equal(cart.subtotal, first.total)
})
