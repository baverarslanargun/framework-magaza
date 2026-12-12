import assert from 'node:assert/strict'
import { test } from 'node:test'
import { getApp, setLogLevel } from 'firebase/app'
import { collection, doc, getDoc, getDocs, getFirestore, setDoc } from 'firebase/firestore/lite'
import { demoEmail, demoPassword, emulator, seedDemo } from '../scripts/demo.ts'
import { openFirebase } from '../services/firebase.ts'
import { addToProfile, removeFromProfile } from '../utils/savedBuilds.ts'
import { priceBuild } from '../utils/configuration.ts'
import { checkedLines } from '../utils/order.ts'
import { completeBuild, laptops } from './laptopCases.ts'

test('emülatörde hesap, altı koleksiyon ve sahiplik kuralları', async () => {
  setLogLevel('silent')
  await seedDemo()
  const client = openFirebase(emulator)
  const db = getFirestore(getApp(emulator.id))
  await client.login(demoEmail, demoPassword)
  const owner = await client.current()
  assert.ok(owner)
  const orders = await client.read('orders')
  assert.ok(orders.length)
  assert.ok((await client.read('addresses')).length)
  await assert.rejects(getDocs(collection(db, 'orders')), { code: 'permission-denied' })
  await assert.rejects(setDoc(doc(db, 'users', owner.uid), { extra: 'x' }), { code: 'permission-denied' })
  await client.logout()
  const privateDoc = doc(db, 'orders', owner.uid)
  await assert.rejects(getDoc(privateDoc), { code: 'permission-denied' })

  await client.register('test-' + Date.now() + '@framework.test', 'Example123!', 'Second account')
  for (const name of ['users', 'addresses', 'favorites', 'orders', 'reviews', 'carts'] as const) {
    await assert.rejects(getDoc(doc(db, name, owner.uid)), { code: 'permission-denied' })
    await assert.rejects(setDoc(doc(db, name, owner.uid), { items: [] }), { code: 'permission-denied' })
    await client.save(name, [])
    assert.deepEqual(await client.read(name), [])
  }
  const guest = await client.current()
  assert.ok(guest)
  const laptop = laptops.find(data => data.model.slug === 'laptop16')!
  const version = laptop.versions.find(item => item.product.stock > 0)!
  const build = { ...completeBuild(version), model: laptop.model.slug, id: 'one', savedAt: new Date().toISOString() }
  await client.save('users', [{ name: 'Test', newsletter: true }])
  await Promise.all([
    client.updateProfile(guest.uid, profile => addToProfile(profile, build)),
    client.updateProfile(guest.uid, profile => ({ ...profile, name: 'Demo' })),
  ])
  const [stored] = await client.read('users')
  assert.deepEqual(stored, { name: 'Demo', newsletter: true, configurations: [build] })
  assert.throws(() => client.updateProfile(owner.uid, profile => profile))
  await client.updateProfile(guest.uid, profile => removeFromProfile(profile, build.id))
  assert.deepEqual((await client.read('users'))[0]?.configurations, [])
  const [sample] = orders
  const configuration = priceBuild(laptop, build)
  assert.ok(configuration)
  const { product } = version
  const cart = [{
    id: 'one', sku: product.sku, slug: product.slug, title: product.title, image: product.images[0],
    price: configuration.total, quantity: 1, stock: product.stock, preorder: !!configuration.preorder, configuration,
  }]
  const [line] = checkedLines(cart, [product], [laptop])
  const order = { ...sample, lines: [line], id: 'test-order', total: line.unit, shipping: 0 }
  await client.save('orders', [sample])
  await client.save('carts', cart)
  const edited = { ...line, quantity: line.quantity + 1 }
  await assert.rejects(client.placeOrder({ ...order, lines: [edited] }), /cart-changed/)
  await assert.rejects(client.placeOrder({ ...order, lines: [{ ...line, options: '' }] }), /cart-changed/)
  assert.deepEqual(await client.read('carts'), cart)
  const results = await Promise.allSettled([client.placeOrder(order), client.placeOrder(order)])
  assert.equal(results.filter(result => result.status === 'fulfilled').length, 1)
  assert.deepEqual(await client.read('orders'), [order, sample])
  assert.deepEqual(await client.read('carts'), [])
  await client.logout()
})
