import { openFirebase } from '../services/firebase.ts'
import type { Address, Order } from '../types/account.ts'

export const emulator = { mode: 'emulator', id: 'demo-framework', key: 'demo-local', app: 'demo-local' }
export const demoEmail = 'demo@framework.test'
export const demoPassword = 'Framework123!'

const address: Address = {
  id: 'sample', title: 'Home', name: 'Alex Martin', detail: '24 Rue Exemple',
  city: 'Paris', phone: '+33 1 00 00 00 00', postalCode: '75011', country: 'France',
}

const order: Order = {
  id: 'FW-1001', created: '2026-11-25T10:00:00Z', shipping: 9, method: 'Standard',
  address, total: 29, currency: 'EUR',
  lines: [{
    key: 'card', unit: 10, name: 'USB-C Expansion Card - Sage', slug: 'usb-c-expansion-card',
    options: '', quantity: 2, stock: 10, image: '/menu/shop-6.png',
  }],
}

export async function seedDemo() {
  const client = openFirebase(emulator)
  try {
    await client.login(demoEmail, demoPassword)
  } catch (error) {
    const code = (error as { code?: string }).code
    if (code !== 'auth/user-not-found' && code !== 'auth/invalid-credential') throw error
    await client.register(demoEmail, demoPassword, address.name)
  }
  if (!(await client.read('addresses')).length) await client.save('addresses', [address])
  if (!(await client.read('orders')).length) await client.save('orders', [order])
  await client.logout()
}
