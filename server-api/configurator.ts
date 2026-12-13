import type { ComputerModel } from '../types/model.ts'
import type { BundlePart, LaptopKit, ConfigurationMedia, Configurator, HardwareOptions, HelpTopic, HelpItem, SystemComparison } from '../types/configurator.ts'
import { products, readData, readRecord } from './catalog.ts'
import { modelDetail } from './models.ts'

import { questionGroups } from '../data/questionGroups.ts'

const media = readRecord<ConfigurationMedia>('configurationMedia')
const parts = readRecord<BundlePart>('bundleParts')
const kits = readRecord<Omit<LaptopKit, 'rows'> & { rows: string[] }>('laptopKits')
const images = new Map(products.map(product => [product.slug, product.images[0]]))
const comparisons = readRecord<SystemComparison>('comparisons')
const questions = readData<{ slug: string; id: number; items: HelpItem[] }>('frequent')
const hardware = readData<HardwareOptions>('options')
const topics = readData<HelpTopic>('help')
const addOns = ['framework-laptop-sleeve', 'laptop12-stylus', 'framework-screwdriver', 'framework-wireless-touchpad-keyboard']

function partWithImages(key: string): BundlePart {
  const part = parts[key]
  const items = part.items.map(item => ({ ...item, preview: images.get(item.slug) }))
  return { ...part, items, preview: part.preview || (items.length === 1 ? items[0].preview : undefined) }
}

export function configurator(model: ComputerModel): Configurator {
  const versions = modelDetail(model).versions.map(({ slug, product, gallery }) => {
    const options = hardware.find(item => item.slug === slug)
    if (!options) throw new Error('Eksik sistem seçenekleri')
    const set = kits[slug]
    const kit = set && { ...set, rows: set.rows.map(partWithImages) }
    const help: Record<string, HelpItem[]> = {}
    const topicSlug = slug === 'laptop16-amd-7040' ? 'laptop16-diy-amd-7040' : slug
    for (const section of questions.filter(item => item.slug === topicSlug)) {
      const name = Object.keys(questionGroups).find(key => questionGroups[key].includes(section.id))
      if (!name) continue
      if (topicSlug !== slug && name !== 'Expansion Cards' && !options.groups.some(group => group.name === name)) continue
      help[name] = section.items
    }
    return { ...options, kit, product, gallery, media: media[slug], comparison: comparisons[slug], questions: help }
  })

  const compatible = products.filter(item =>
    item.slug === item.group && item.stock > 0 && item.compatibility.includes(model.slug),
  )
  const slots = model.slug === 'desktop' ? 2 : model.slug === 'laptop16' ? 6 : 4
  const help: Configurator['help'] = {}
  const groups = versions.flatMap(version => version.groups.map(group => group.name))
  for (const name of new Set([...groups, 'Expansion Cards'])) {
    const topic = topics.find(item => item.groups.includes(name))
    if (topic) help[name] = topic.items
  }
  return {
    model, versions, slots, help,
    cards: compatible.filter(item => item.categories.includes('expansion-cards')),
    accessories: compatible.filter(item => addOns.includes(item.slug)),
  }
}
