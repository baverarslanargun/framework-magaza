import type { BundlePart, LaptopKit, SavedBuild, Version } from '../types/configurator.ts'

export function pendingColor(part: BundlePart) {
  return 'choose:' + part.name
}

export function belongsTo(part: BundlePart, slug: string) {
  return slug === pendingColor(part) || part.items.some(item => item.slug === slug)
}

export function selectedParts(extras: string[], part: BundlePart) {
  return extras.filter(slug => belongsTo(part, slug))
}

export function replaceParts(extras: string[], part: BundlePart, selected: string[]) {
  return [...extras.filter(slug => !belongsTo(part, slug)), ...selected]
}

export function changeCount(extras: string[], part: BundlePart, quantity: number) {
  if (!Number.isInteger(quantity) || quantity < 0 || quantity > part.max) return extras
  const kept = selectedParts(extras, part).slice(0, quantity)
  const next = part.items.length === 1 ? part.items[0].slug : pendingColor(part)
  while (kept.length < quantity) kept.push(next)
  return replaceParts(extras, part, kept)
}

export function isModule(part: BundlePart) {
  return part.kind === 'module' || part.kind === 'medium'
}

export function removeParts(kit: LaptopKit, extras: string[], match: (part: BundlePart) => boolean) {
  const remove = kit.rows.filter(match)
  return extras.filter(slug => !remove.some(part => belongsTo(part, slug)))
}

export function suggestedKit(kit: LaptopKit, color?: string): LaptopKit {
  if (!color || !kit.popular) return kit
  const finish = 'Plastic - ' + color
  let description = kit.description
  const popular = kit.popular.map(slug => {
    const row = kit.rows.find(item => belongsTo(item, slug))
    const current = row?.items.find(item => item.slug === slug)?.label
    const replacement = row?.items.find(item => item.label === finish)
    if (!current?.startsWith('Plastic - ') || !replacement) return slug
    description = description?.replaceAll(current, finish)
    return replacement.slug
  })
  return { ...kit, popular, description }
}

export function quickSelect(kit: LaptopKit, extras: string[]) {
  if (!kit.popular) return extras
  return [...removeParts(kit, extras, part => part.kind === 'port'), ...kit.popular]
}

export function partLabel(part: BundlePart, slug: string) {
  const color = part.items.find(item => item.slug === slug)?.label
  if (part.kind === 'sleeve') return 'Laptop Sleeve - ' + part.name
  if (part.kind === 'stylus') return 'Stylus - ' + part.name
  if (part.kind === 'module' && !part.name.includes('Matrix')) return 'Spacer - ' + part.name
  return color ? part.name + ' - ' + color : part.name
}

export function hasGraphics(build: SavedBuild) {
  return build.choices['Expansion Bay Module']?.startsWith('Graphics Module')
}

export function showModules(version: Version, build: SavedBuild) {
  return !!version.kit?.rows.some(isModule) && !build.choices.Keyboard?.startsWith('One Piece')
}

export function kitStatus(version: Version, build: SavedBuild) {
  const rows = version.kit?.rows ?? []
  const labels: string[] = []
  const modules = { count: 0, width: 0, price: 0 }
  const cards = { count: 0, price: 0, usb: 0, needsColor: false }
  let total = 0
  let valid = true
  let known = 0

  for (const part of rows) {
    const picked = selectedParts(build.extras, part)
    if (!picked.length) continue
    known += picked.length
    if (picked.length > part.max) valid = false
    if (part.kind === 'shell' && !hasGraphics(build)) valid = false
    if (isModule(part) && !showModules(version, build)) valid = false

    const selected = picked.filter(slug => slug !== pendingColor(part))
    const price = selected.length * part.price
    total += price
    if (part.kind === 'port') {
      cards.count += selected.length
      cards.price += price
      if (part.name === 'USB-C') cards.usb += selected.length
      if (picked.length > selected.length) cards.needsColor = true
    } else if (isModule(part)) {
      modules.count += selected.length
      modules.width += selected.length * (part.kind === 'medium' ? 2 : 1)
      modules.price += price
    }
    if (selected.length !== picked.length) valid = false
    for (const slug of new Set(selected)) {
      const quantity = selected.filter(item => item === slug).length
      labels.push(quantity + ' × ' + partLabel(part, slug))
    }
  }

  const ready = !version.slug.includes('-diy-')
  const minCards = ready ? version.kit?.included.filter(id => id.startsWith('usb-c-')).length ?? 0 : 0
  const modulesOK = !showModules(version, build) || (ready ? modules.width === 2 : modules.width >= 2)
  const cardsOK = !cards.needsColor && cards.count >= minCards
  valid = valid && known === build.extras.length && modulesOK && cardsOK
  return { total, cards, modules, labels, valid, modulesOK, cardsOK, minCards }
}
