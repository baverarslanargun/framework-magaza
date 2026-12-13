import type { Dispatch, HardwareOption, LaptopVariant, OptionGroup, PricedOption, SavedBuild, Version } from '../types/configurator.ts'
import { hasGraphics, isModule, removeParts } from './kit.ts'

type Choices = SavedBuild['choices']

export function matches(row: LaptopVariant, choices: Choices) {
  return Object.entries(row.choices).every(([name, value]) => !choices[name] || choices[name] === value)
}

function cheapest(rows: LaptopVariant[]) {
  return rows.filter(row => !row.soldOut).sort((a, b) => a.amount - b.amount)[0]
}

export function selectedVariant(version: Version, choices: Choices) {
  return cheapest(version.variants?.filter(row => matches(row, choices)) ?? [])
}

export const spacerNames = ['First spacer', 'Second spacer']

export function spacerOptions(version: Version) {
  const parts = version.kit?.rows.filter(part => part.kind === 'spacer') ?? []
  return parts.map(part => ({
    label: part.name.includes('Matrix') ? 'Framework Laptop 16 LED Matrix' : 'Framework Laptop 16 Spacer - ' + part.name,
    price: part.price, preview: part.preview, icon: part.icon,
  }))
}

export function spacerCost(version: Version, choices: Choices) {
  const options = spacerOptions(version)
  return spacerNames.reduce((sum, name) => {
    const selected = options.find(item => item.label === choices[name])
    return sum + (selected?.price ?? 0)
  }, 0)
}

export function laptopGroups(version: Version, build: SavedBuild) {
  const selected = selectedVariant(version, build.choices)
  const groups = version.groups.map((group) => {
    if (group.name === 'Power Adapter' && hasGraphics(build)) {
      return { ...group, options: group.options.filter(item => !item.label.includes('100W')) }
    }
    if (group.name === 'Touchpad' && selected?.hapticDispatch && build.choices['Expansion Bay Module']) {
      return { ...group, options: [...group.options].reverse() }
    }
    return group
  })
  if (build.choices['Input Modules'] === '2x Spacer modules') {
    const options = spacerOptions(version)
    for (const name of spacerNames) groups.push({ name, options })
  }
  return groups
}

export function delivery(version: Version, choices: Choices, extraPreorder = false): Dispatch | undefined {
  const rows = version.variants?.filter(row => matches(row, choices)) ?? []
  const available = rows.filter(row => !row.soldOut)
  if (!available.length) return rows.find(row => row.dispatch)?.dispatch
  const variant = cheapest(available)
  if (variant.hapticDispatch && (extraPreorder || choices.Touchpad?.includes('Haptic'))) {
    return variant.hapticDispatch
  }
  if (extraPreorder || available.every(row => row.dispatch)) return variant.dispatch
}

export function batchHistory(version: Version, name?: string): [string, string][] {
  if (!name || !version.calendars) return []
  const history = version.calendars[name] ?? []
  if (!name.startsWith('Limited')) return history
  // Sınırlı üretimden sonra siparişe açılan normal parti de takvimde yer alır.
  const regular = Object.values(version.calendars).find(rows => rows.at(-1)?.[0].startsWith('Batch '))
  const next = regular?.at(-1)
  return next ? [...history, next] : history
}

function unavailableWith(name: string) {
  return 'Not available with your ' + name + ' option. Update your selections or reload the page to reset.'
}

const multipleConflicts = 'Not available with your other selected options. Reload page to reset.'

function conflict(rows: LaptopVariant[], choices: Choices) {
  const names = Object.keys(choices).filter(name =>
    rows.some(row => row.choices[name] && row.choices[name] !== choices[name]),
  )
  if (names.length === 1) return unavailableWith(names[0])
  return multipleConflicts
}

function soldOutOption(item: PricedOption, name: string, rows: LaptopVariant[], haptic: boolean) {
  if (haptic && rows.some(row => row.threePieceCalendar)) {
    const reason = name === 'System' ? unavailableWith('Touchpad')
      : 'Not available with your combination of System and Touchpad options. Update your selections or reload the page to reset.'
    return { ...item, unavailable: reason }
  }
  // Sadece ön siparişle sunulan sistemlerin eski üretim takvimi görünür.
  const history = name === 'System' && item.preorder ? rows.find(row => row.threePieceCalendar) : undefined
  return { ...item, soldOut: true, calendar: history?.threePieceCalendar, canNotify: false }
}

function variantOption(version: Version, choices: Choices, name: string, item: HardwareOption, initial: boolean): PricedOption {
  const next = { ...choices, [name]: item.label }
  const candidates = version.variants?.filter(row => row.choices[name] === item.label) ?? []
  const compatible = candidates.filter(row => matches(row, next))
  const current = selectedVariant(version, choices)
  const target = cheapest(compatible)
  const option: PricedOption = { ...item, difference: 0 }
  const sixteen = version.slug.startsWith('laptop16')
  if (initial && name === 'System') option.fullPrice = item.listed ?? version.product.price + item.price
  if (version.media?.locked && compatible.length && !target) {
    const lowest = compatible.sort((a, b) => a.amount - b.amount)[0]
    if (name === 'System') option.discount = lowest.discount
    return { ...option, soldOut: true, canNotify: false }
  }
  if (sixteen && name === 'System') option.preorder = !!delivery(version, { System: item.label })
  if (sixteen && compatible.length && !target) {
    const haptic = !!current?.hapticDispatch && !!choices.Touchpad?.includes('Haptic')
    return soldOutOption(option, name, compatible, haptic)
  }
  if (current?.hapticDispatch && choices.Touchpad?.startsWith('Three Piece') && !target?.hapticDispatch) {
    const calendar = compatible.find(row => row.threePieceCalendar)?.threePieceCalendar
    option.preorder = candidates.some(row => row.dispatch)
    if (calendar) return { ...option, calendar, soldOut: true, canNotify: false }
    return { ...option, unavailable: compatible.length ? unavailableWith('Touchpad') : multipleConflicts }
  }
  if (!compatible.length) option.unavailable = conflict(candidates, next)
  else if (!target) option.soldOut = true
  const pendingKeyboard = version.variants?.some(row => !!row.choices.Keyboard) && !choices.Keyboard
  if (!initial && target && current && !option.unavailable) {
    option.difference = target.amount - current.amount
    if (!!current.hapticDispatch !== !!target.hapticDispatch && choices.Touchpad) {
      const touchpad = version.groups.find(group => group.name === 'Touchpad')
      option.difference -= touchpad?.options.find(pad => pad.label === choices.Touchpad)?.price ?? 0
    }
  }
  if (name === 'System' && !option.unavailable && !option.soldOut) option.discount = target?.discount
  const mixed = version.variants?.some(row => !row.soldOut && row.choices.System === choices.System && !row.dispatch)
  if (item.calendar && (name === 'System' || (name === 'Keyboard' && pendingKeyboard) || mixed)) {
    // Yüzeyin kendi ön siparişi, stoktaki işlemciyi veya grafik kartını değiştirmez.
    delete next.Touchpad
    const systemOnly = sixteen && name === 'System'
    option.dispatch = systemOnly ? delivery(version, { System: item.label }) : delivery(version, next)
    option.preorder = !!option.dispatch || (!target && candidates.some(row => row.dispatch))
  }
  return option
}

export function pricedOptions(version: Version, build: SavedBuild, group: OptionGroup): PricedOption[] {
  const choices = build.choices
  const name = group.name
  const variant = selectedVariant(version, choices)
  const keys = Object.keys(variant?.choices ?? version.variants?.[0]?.choices ?? {})
  if (keys.includes(name)) {
    // Hazır gelen renk veya işlemci tek başına fiyatları fark gösterimine geçirmez.
    const initial = !version.groups.some(row => keys.includes(row.name) && choices[row.name]
      && !row.options.some(item => item.selected && item.label === choices[row.name]))
    return group.options.map(item => variantOption(version, choices, name, item, initial))
  }
  const spacers = name === 'Input Modules' ? spacerCost(version, choices) : 0
  function amount(item: HardwareOption) {
    return item.label === '2x Spacer modules' ? item.price + spacers : item.price
  }
  const picked = group.options.find(item => item.label === choices[name])
  const current = picked ? amount(picked) : 0
  return group.options.map((item) => {
    const difference = !picked && item.label === '2x Spacer modules' ? 0 : amount(item) - current
    const option: PricedOption = { ...item, difference }
    if (name === 'Touchpad' && item.price && choices['Expansion Bay Module']) option.dispatch = variant?.hapticDispatch
    if (item.preorder) option.dispatch = delivery(version, choices, true)
    return option
  })
}

export function selectHardware(version: Version, build: SavedBuild, name: string, label: string) {
  const group = laptopGroups(version, build).find(item => item.name === name)
  if (!group || !version.kit) return false
  const option = pricedOptions(version, build, group).find(item => item.label === label)
  if (!option || option.soldOut || option.unavailable) return false

  const previous = selectedVariant(version, build.choices)
  build.choices[name] = label
  if (name === 'Keyboard' && label.startsWith('One Piece')) {
    build.extras = removeParts(version.kit, build.extras, isModule)
  }
  if (name === 'Expansion Bay Module') {
    if (!hasGraphics(build)) build.extras = removeParts(version.kit, build.extras, part => part.kind === 'shell')
    if (hasGraphics(build) && build.choices['Power Adapter']?.includes('100W')) delete build.choices['Power Adapter']
  }
  // Bu iki stok grubu aynı adları kullanıyor ama farklı dokunmatik yüzeyler içeriyor.
  const next = selectedVariant(version, build.choices)
  if (!!previous?.hapticDispatch !== !!next?.hapticDispatch) delete build.choices.Touchpad
  return true
}
