import { configurator } from '../server-api/configurator.ts'
import { models } from '../server-api/models.ts'
import { startLaptop } from '../utils/laptop.ts'
import type { LaptopVariant, Version } from '../types/configurator.ts'

export const laptops = models.filter(item => item.slug.startsWith('laptop')).map(configurator)

export function completeBuild(version: Version, variant?: LaptopVariant) {
  const build = startLaptop(version)
  const base = variant ?? version.variants?.filter(row => !row.soldOut).sort((a, b) => a.amount - b.amount)[0]
  Object.assign(build.choices, base?.choices)
  for (const group of version.groups) {
    if (group.name === 'Input Modules' || build.choices[group.name]) continue
    const option = group.options.find(item => !item.price && !item.soldOut)
    if (option) build.choices[group.name] = option.label
  }
  return build
}
