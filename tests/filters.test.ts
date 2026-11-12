import { test } from 'vitest'
import assert from 'node:assert/strict'
import { listingLocation, toggleValue } from '../utils/filters.ts'

test('kategori rotasına geçerken filtreler korunuyor', () => {
  const url = listingLocation({ category: 'parts', brand: 'amd', page: 1 }, 'marketplace')
  assert.deepEqual(url, { path: '/marketplace/parts', query: { brand: 'amd' } })
})

test('aramadaki kategori seçimi sorguya ekleniyor', () => {
  const url = listingLocation({ q: 'usb', category: 'expansion-cards', page: 2 }, 'search')
  assert.deepEqual(url, { path: '/search', query: { q: 'usb', category: 'expansion-cards', page: '2' } })
})

test('çoklu seçimde aynı seçeneğe yeniden basmak seçimi kaldırıyor', () => {
  assert.equal(toggleValue('laptop13,laptop16', 'laptop13'), 'laptop16')
  assert.equal(toggleValue(undefined, 'desktop'), 'desktop')
})
