import type { Configuration } from '../types/cart.ts'
import type { Configurator, SavedBuild, Version } from '../types/configurator.ts'
import { kitStatus, showModules } from './kit.ts'
import { delivery, laptopGroups, selectedVariant, spacerNames } from './variants.ts'

export function startLaptop(version: Version): SavedBuild {
  const choices: Record<string, string> = {}
  for (const group of version.groups) {
    const included = group.options.find(item => item.selected)
    if (included) choices[group.name] = included.label
  }
  return { slug: version.slug, choices, extras: [...version.kit?.included ?? []] }
}

export function lockedSteps(version: Version, missing: string[], previous?: string[]) {
  if (!version.slug.startsWith('laptop16') || version.media?.locked || !missing.length) return []
  const order = [...version.groups.map(group => group.name), 'Input Modules', 'Expansion Cards']
  const later = order.slice(order.indexOf(missing[0]) + 1)
  // İşlemci değişince yüzey yeniden seçilir ama daha önce açılan klavye kullanılabilir kalır.
  return previous ? later.filter(name => previous.includes(name)) : later
}

function inactivePrice(version: Version) {
  // 7040 kartındaki fiyat, kullanıcı iki ara parça seçeneğini açtığında eklenen bedeli içerir.
  if (version.slug.endsWith('-7040') && version.variants?.length) {
    return Math.min(...version.variants.map(row => row.amount))
  }
  return version.product.price - kitStatus(version, startLaptop(version)).total
}

export function laptopQuote(version: Version, build: SavedBuild) {
  const groups = laptopGroups(version, build)
  const missing: string[] = []
  const labels: string[] = []
  const variant = selectedVariant(version, build.choices)
  const kit = kitStatus(version, build)
  const choices: Record<string, string> = {}
  const base = variant?.amount ?? (!version.product.stock ? inactivePrice(version) : undefined)
  const included = variant?.choices ?? version.variants?.[0]?.choices ?? {}
  let total = base === undefined ? version.product.price : base + kit.total
  let preorder = false

  for (const group of groups) {
    const item = group.options.find(option => option.label === build.choices[group.name])
    if (!item || item.soldOut) {
      missing.push(group.name)
      continue
    }
    choices[group.name] = item.label
    labels.push(group.name + ': ' + item.label)
    if (item.preorder) preorder = true
    if (base !== undefined && !Object.hasOwn(included, group.name)) total += item.price
  }

  if (!kit.modulesOK && showModules(version, build)) missing.push('Input Modules')
  if (!kit.cardsOK) missing.push('Expansion Cards')
  const dispatch = delivery(version, choices, preorder)
  // 7040’ta tuş takımına geçince renkler hatırlanır, yalnız etkin seçimler fiyatlandırılır.
  const known = Object.keys(build.choices).every(key => Object.hasOwn(choices, key)
    || (version.slug.endsWith('-7040') && spacerNames.includes(key)))
  const complete = !!variant && !missing.length && known && kit.valid && version.product.stock > 0
  return { total, choices, missing, complete, dispatch, kit, labels: [...labels, ...kit.labels] }
}

export function buildWarning(quote?: ReturnType<typeof laptopQuote>) {
  if (quote && !quote.missing.length) {
    return { message: 'This combination is unavailable. Check your options or choose a different system.' }
  }
  if (!quote || quote.missing.length > 1) return { message: 'Please make a selection for each option' }

  const section = quote.missing[0]
  if (section === 'Expansion Cards') {
    const message = quote.kit.cards.needsColor
      ? 'All choices have not been made for Expansion Cards.'
      : 'Please select at least ' + quote.kit.minCards + ' Expansion Cards.'
    return { section, message }
  }
  if (section === 'Input Modules') return { section, message: 'Select two spacers or one medium input module.' }
  return { section, message: 'Make a selection for ' + section }
}

export function pricedLaptop(data: Configurator, version: Version, build: SavedBuild): Configuration | null {
  const result = laptopQuote(version, build)
  if (!result.complete) return null
  const { dispatch, total, choices, labels } = result
  const config: Configuration = {
    total, choices, labels, model: data.model.slug, extras: [...build.extras], preorder: !!dispatch,
  }
  if (dispatch) {
    config.batch = dispatch.batch
    config.ships = dispatch.ships
  }
  return config
}
