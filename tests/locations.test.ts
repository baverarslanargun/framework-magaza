import { expect, test } from 'vitest'
import { existsSync } from 'node:fs'
import { getLocation, locations, countryLanguages } from '../utils/locations'
import { formatPrice } from '../utils/price'

test('Bölge listesinde her ülkenin bir bayrağı ve geçerli bir örnek fiyatı var', () => {
  expect(new Set(locations.map(item => item.code)).size).toBe(200)
  for (const item of locations) {
    expect(existsSync('public' + item.flag)).toBe(true)
    expect(item.rate).toBeGreaterThan(0)
    expect(formatPrice(10, item)).not.toContain('NaN')
  }
})

test('Ortak para birimindeki ülkeler ve eski tercihler ayrılır', () => {
  expect(getLocation('de').code).toBe('de')
  expect(getLocation('EUR').code).toBe('fr')
  expect(getLocation('TRY').country).toBe('Türkiye')
  expect(getLocation('USD').country).toBe('United States')
  expect(getLocation('bozuk').code).toBe('fr')
  expect(countryLanguages('tr')).toEqual(['English'])
  expect(countryLanguages('fr')).toContain('French')
})
