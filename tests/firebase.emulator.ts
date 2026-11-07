import assert from 'node:assert/strict'
import { test } from 'node:test'
import { getApp, setLogLevel } from 'firebase/app'
import { collection, doc, getDoc, getDocs, getFirestore, setDoc } from 'firebase/firestore/lite'
import { demoEmail, demoPassword, emulator, seedDemo } from '../scripts/demo.ts'
import { openFirebase } from '../services/firebase.ts'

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
  await client.placeOrder(orders)
  assert.deepEqual(await client.read('orders'), orders)
  assert.deepEqual(await client.read('carts'), [])
  await client.logout()
})
