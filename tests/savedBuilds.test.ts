import { expect, test } from 'vitest'
import { completeBuild, laptops } from './laptopCases.ts'
import { addToProfile, removeFromProfile, sameBuild } from '../utils/savedBuilds.ts'

const model = 'laptop16'
const data = laptops.find(item => item.model.slug === model)!
const ready = data.versions.find(item => item.slug === 'laptop16-amd-ai300')!
const saved = { ...completeBuild(ready), model, id: 'one', savedAt: '2026-12-24T08:30:00Z' }

test('aynı yapılandırma parça sırası değişse bile listede bir defa görünür', () => {
  const profile = addToProfile({ name: 'Test', newsletter: true }, saved)
  const again = { ...saved, extras: [...saved.extras].reverse(), id: 'two' }
  const next = addToProfile(profile, again)
  expect(next.configurations).toEqual([again])
  expect(profile.configurations).toEqual([saved])
  expect(removeFromProfile(next, again.id)).toEqual({ name: 'Test', newsletter: true, configurations: [] })
})

test('başka sürüm, parça miktarı ve donanım ayrı kayıt kabul edilir', () => {
  expect(sameBuild(saved, { ...saved, slug: 'laptop16-diy-amd-ai300' })).toBe(false)
  expect(sameBuild(saved, { ...saved, extras: saved.extras.slice(1) })).toBe(false)
  expect(sameBuild(saved, { ...saved, choices: { ...saved.choices, System: 'Overkill' } })).toBe(false)
  const other = { ...saved, extras: [...saved.extras, '16-numpad'], id: 'other' }
  expect(addToProfile({ name: 'Test', configurations: [saved] }, other).configurations).toEqual([other, saved])
})
