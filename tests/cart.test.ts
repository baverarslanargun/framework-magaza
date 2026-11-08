import test from 'node:test'
import assert from 'node:assert/strict'
import { createPinia, setActivePinia } from 'pinia'
import { products } from '../server-api/catalog.ts'
import { useCartStore } from '../stores/cart.ts'
import { mergeBag } from '../utils/bag.ts'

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
  const product = products[1]
  const build = { model: 'laptop12', choices: {}, extras: [], labels: [], total: 999 }
  cart.add(product, 2, build)
  const id = cart.items[0].id
  cart.add(product, 2, { ...build, total: 1099 }, id)
  assert.equal(cart.items.length, 1)
  assert.equal(cart.subtotal, 2198)
})
