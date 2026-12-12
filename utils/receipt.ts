import type { Configuration } from '../types/cart.ts'
import type { BundlePart, Version } from '../types/configurator.ts'
import { isModule, partLabel, selectedParts } from './kit.ts'

interface Entry {
  text: string
  amount?: number
}

function partName(part: BundlePart, id: string) {
  const color = part.items.find(item => item.slug === id)?.label
  if (part.kind === 'port' && color) return part.name + ' (' + color + ')'
  if (part.kind === 'module' && !part.name.includes('Matrix')) {
    return 'Spacer: Framework Laptop 16 Spacer - ' + part.name
  }
  if (part.kind === 'medium') {
    const name = part.name.split(' (')[0]
    return name + ': Framework Laptop 16 ' + name + ' Module (2nd Gen)'
  }
  return partLabel(part, id)
}

function headline(version: Version, config: Configuration) {
  const system = config.choices.System
  const graphics = config.choices['Expansion Bay Module'] ?? ''
  const gpu = graphics.includes('5070') ? 'GeForce RTX 5070' : graphics.includes('7700S') ? 'Radeon RX 7700S' : ''
  if (gpu) return { title: system + ' - ' + gpu, features: [] }
  if (version.slug === 'laptop12-diy-intel-13gen') return { title: system, features: [] }
  const options = version.groups.find(group => group.name === 'System')?.options
  return { title: system, features: options?.find(item => item.label === system)?.details ?? [] }
}

export function laptopReceipt(version: Version, config: Configuration) {
  const base: Entry[] = []
  const custom: Entry[] = []
  const ports: Entry[] = []
  const extras: Entry[] = []
  const sixteen = version.slug.startsWith('laptop16')
  const diy = version.slug.includes('-diy-')
  const names = ['Touchpad', 'Bezel', 'Keyboard', 'Power Adapter']

  for (const group of version.groups) {
    const name = group.name
    const value = config.choices[name]
    if (!value || value.startsWith('None (')) continue
    const price = group.options.find(item => item.label === value)?.price ?? 0
    if (name === 'Bezel') {
      custom.push({ text: 'Laptop Bezel: Framework Laptop ' + (sixteen ? '16' : '13') + ' Bezel - ' + value, amount: price })
    } else if (name === 'Touchpad') {
      custom.unshift({ text: (price ? 'Touchpad: ' : 'Touchpad Included: ') + value, amount: price })
    } else if (names.includes(name) && !(name === 'Power Adapter' && sixteen)) {
      const row: Entry = { text: name + ': ' + value }
      if (price > 0) row.amount = price
      custom.push(row)
    } else if (name === 'System') {
      let processor = value
      if (sixteen) processor = 'AMD Ryzen™ AI 300 Series - ' + value
      if (version.slug === 'laptop12-diy-intel-13gen') processor = 'Intel® Core™ - ' + value
      base.unshift({ text: 'System: ' + processor })
    } else base.push({ text: name + ': ' + value })
  }

  for (const part of version.kit?.rows ?? []) {
    const ids = selectedParts(config.extras, part)
    for (const item of part.items) {
      const count = ids.filter(slug => slug === item.slug).length
      if (!count) continue
      const text = (count > 1 ? count + ' x ' : '') + partName(part, item.slug)
      const list = isModule(part) ? custom : part.kind === 'port' ? ports : extras
      list.push({ text, amount: part.price * count })
    }
  }

  const separate = [...custom, ...ports, ...extras].reduce((sum, row) => sum + (row.amount ?? 0), 0)
  const sections = [
    { title: 'Configuration', rows: base, amount: config.total - separate },
    { title: 'Customization', rows: custom, amount: 0 },
    { title: 'Expansion Cards', rows: ports, amount: 0 },
  ]
  if (version.kit?.rows.some(part => part.kind === 'sleeve' || part.kind === 'stylus') || extras.length) {
    sections.push({ title: 'Add-Ons', rows: extras, amount: 0 })
  }
  if ((diy && !sixteen) || version.slug.startsWith('laptop13pro-')) {
    sections.push({ title: 'Accessories', rows: [{ text: 'Framework Screwdriver', amount: 0 }], amount: 0 })
  }
  return { ...headline(version, config), sections }
}
