import type { CartItem } from '../types/cart.ts'
import type { SavedBuild, Version } from '../types/configurator.ts'
import { hasGraphics, isModule, showModules } from './kit.ts'
import { laptopQuote, startLaptop } from './laptop.ts'
import { selectHardware } from './variants.ts'

function oldModules(version: Version, name?: string) {
  // Eski Laptop 16 kayıtlarında iki ara parça tek bir seçenekti.
  const part = version.kit?.rows.find(row => {
    if (row.kind === 'medium') return row.name === name
    if (row.kind !== 'module') return false
    return name === (row.name.includes('Matrix') ? '2 × LED Matrix' : '2 × ' + row.name + ' Spacer')
  })
  if (!part) return []
  const slug = part.items[0].slug
  return part.kind === 'medium' ? [slug] : [slug, slug]
}

export function recoverLaptop(version: Version, saved: SavedBuild) {
  const draft = startLaptop(version)
  draft.extras = []
  for (const group of version.groups) {
    const label = saved.choices?.[group.name]
    if (label) selectHardware(version, draft, group.name, label)
  }

  const extras = Array.isArray(saved.extras) ? saved.extras : []
  const rows = version.kit?.rows ?? []
  for (const part of rows) {
    if (isModule(part) && !showModules(version, draft)) continue
    if (part.kind === 'shell' && !hasGraphics(draft)) continue
    const kept = extras.filter(slug => part.items.some(item => item.slug === slug))
    draft.extras.push(...kept.slice(0, part.max))
  }

  const hasModules = rows.some(part => isModule(part) && part.items.some(item => draft.extras.includes(item.slug)))
  if (!hasModules && showModules(version, draft)) {
    draft.extras.push(...oldModules(version, saved.choices?.['Input Modules']))
  }
  return draft
}

export function reviewLaptop(version: Version, item: CartItem) {
  const config = item.configuration
  if (!config || !version.kit) return ''
  if (version.product.stock < item.quantity) return 'This edition is no longer available in that quantity. Choose another edition or remove it.'
  const draft = { slug: item.slug, choices: config.choices, extras: config.extras }
  const quote = laptopQuote(version, draft)
  if (!quote.complete) return 'Some options have changed. Check the selected parts and update your bag.'
  if (quote.total !== item.price) return 'The price has changed. Check the new total and update your bag.'
  if (!!quote.dispatch !== item.preorder || config.batch !== quote.dispatch?.batch || config.ships !== quote.dispatch?.ships) {
    return 'The shipping schedule has changed. Check the delivery date and deposit before continuing.'
  }
  if (config.labels.join('\n') !== quote.labels.join('\n')) return 'Check the updated list of parts before continuing.'
  return ''
}
