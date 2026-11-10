import type { ComputerModel } from '../types/model.ts'
import type { Configurator, HardwareOptions, HelpTopic } from '../types/configurator.ts'
import { products, readData } from './catalog.ts'
import { modelDetail } from './models.ts'

const hardware = readData<HardwareOptions>('options')
const topics = readData<HelpTopic>('help')
const addOns = ['framework-laptop-sleeve', 'laptop12-stylus', 'framework-screwdriver', 'framework-wireless-touchpad-keyboard']

export function configurator(model: ComputerModel): Configurator {
  const versions = modelDetail(model).versions.map(({ slug, product, gallery }) => {
    const groups = hardware.find(item => item.slug === slug)?.groups
    if (!groups) throw new Error('Eksik sistem seçenekleri')
    return { slug, product, gallery, groups }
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
