import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { test } from 'vitest'
import { laptops } from './laptopCases.ts'
import { computerDeposit } from '../utils/bag.ts'
import { startLaptop } from '../utils/laptop.ts'
import { priceBuild } from '../utils/configuration.ts'

// Beklenen tutarlar katalogdan hesaplanmadı. 24 Aralık'taki tarayıcı denemelerinden geliyor.
const csv = readFileSync('docs/karsilastirma/laptoplar/senaryolar.csv', 'utf8')
const rows = csv.trim().split(/\r?\n/).slice(1)

test('mağazada görülen 59 fiyat sepeti düzenlerken de geçerli', () => {
  const cases = new Set<string>()
  for (const row of rows) {
    const [id, slug, , reference, phone, desktop, edited, deposit, shipment, , , selections] = row.split(';')
    const data = laptops.find(item => item.model.slug === slug.split('-')[0])!
    const version = data.versions.find(item => item.slug === slug)!
    const build = startLaptop(version)
    for (const pair of selections.split(' | ')) {
      const [group, label] = pair.split('=')
      build.choices[group] = label
    }

    const result = priceBuild(data, build)
    const name = 'Deneme ' + id + ' - ' + slug
    assert.ok(result, name)
    for (const value of [reference, phone, desktop, edited]) assert.equal(result.total, Number(value), name)
    assert.equal(result.preorder ? computerDeposit : 0, Number(deposit), name)
    const schedule = result.preorder ? result.batch + ' - ' + result.ships : 'Stokta'
    assert.equal(schedule, shipment, name)
    cases.add(slug + selections)
  }
  assert.equal(cases.size, 59)
})
