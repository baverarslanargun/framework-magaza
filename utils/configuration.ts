import { pricedLaptop, startLaptop } from './laptop.ts'
import type { Configuration } from '../types/cart.ts'
import type { Configurator, SavedBuild, Version } from '../types/configurator.ts'

export function startingVersion(data: Configurator, slug?: string) {
  return data.versions.find(item => item.slug === slug)
    ?? data.versions.find(item => item.product.stock > 0)
    ?? data.versions[0]
}

export function editionTarget(versions: Version[], current: Version, wantsDIY: boolean) {
  const diy = (item: Version) => item.slug.includes('-diy-')
  if (diy(current) !== wantsDIY) return oppositeEdition(versions, current)
  if (current.product.stock) return current
  return versions.find(item => diy(item) === wantsDIY && item.product.stock > 0)
}

export function oppositeEdition(versions: Version[], current: Version) {
  if (current.media) return versions.find(item => item.slug === current.media?.switchTo)
  const series = (item: Version) => item.slug.replace('-diy-', '-')
  const candidates = versions.filter(item => item.slug.includes('-diy-') !== current.slug.includes('-diy-'))
  return candidates.find(item => series(item) === series(current))
    ?? candidates.find(item => item.product.stock > 0)
    ?? candidates[0]
}

export function defaultBuild(version: Version): SavedBuild {
  if (version.media) return startLaptop(version)
  const choices: Record<string, string> = {}
  for (const group of version.groups) {
    const included = group.options.find(item => item.price === 0)
    choices[group.name] = (included ?? group.options[0]).label
  }
  return { slug: version.slug, choices, extras: [] }
}

export function priceBuild(data: Configurator, build: SavedBuild): Configuration | null {
  const version = data.versions.find(item => item.slug === build.slug)
  if (!version || !build.choices || !Array.isArray(build.extras)) return null
  if (version.media) {
    if (!version.kit || !version.variants || typeof build.choices !== 'object') return null
    if (build.extras.some(slug => typeof slug !== 'string')) return null
    if (Object.values(build.choices).some(label => typeof label !== 'string')) return null
    return pricedLaptop(data, version, build)
  }
  let total = version.product.price
  const labels: string[] = []
  const choices: Record<string, string> = {}
  for (const group of version.groups) {
    const option = group.options.find(item => item.label === build.choices[group.name])
    if (!option) return null
    choices[group.name] = option.label
    labels.push(group.name + ': ' + option.label)
    total += option.price
  }

  let cards = 0
  for (const slug of new Set(build.extras)) {
    const quantity = build.extras.filter(id => id === slug).length
    const card = data.cards.find(item => item.slug === slug)
    const product = card ?? data.accessories.find(item => item.slug === slug)
    if (!product || quantity > product.stock || (!card && quantity > 1)) return null
    if (card) cards += quantity
    labels.push(quantity + ' × ' + product.title)
    total += quantity * product.price
  }
  if (cards > data.slots) return null

  return {
    model: data.model.slug, choices,
    extras: [...build.extras], labels, total,
  }
}
