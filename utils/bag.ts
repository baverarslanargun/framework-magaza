import type { CartItem } from '../types/cart.ts'

export const computerDeposit = 100

export function computerSlots(lines: CartItem[], preorder: boolean, exceptId?: string) {
  // Ön siparişte adet sınırı her yapılandırma için ayrı uygulanır.
  if (preorder) return 1
  const count = lines.filter(line => line.id !== exceptId && line.configuration && !line.preorder)
    .reduce((sum, line) => sum + line.quantity, 0)
  return 5 - count
}

export function orderLimit(lines: CartItem[]) {
  if (lines.some(line => line.configuration && line.preorder && line.quantity !== 1)) {
    return 'Each pre-order covers one computer. Set the quantity to one and add a separate configuration.'
  }
  if (computerSlots(lines, false) < 0) return 'You can order up to five in-stock computers. Reduce the quantity or place a separate order.'
  return ''
}

function readableLine(item: CartItem) {
  if (!item?.sku || !item.id || !item.slug || !(item.price > 0) || !Number.isInteger(item.quantity)) return false
  const config = item.configuration
  if (!config) return true
  return typeof config.model === 'string' && Array.isArray(config.extras) && Array.isArray(config.labels)
    && config.choices && typeof config.choices === 'object'
    && [...Object.values(config.choices), ...config.extras, ...config.labels].every(value => typeof value === 'string')
}

export function mergeBag(account: CartItem[], guest: CartItem[]) {
  const merged: CartItem[] = []
  for (const line of [...account, ...guest]) {
    if (!readableLine(line)) continue
    if (merged.some(item => item.id === line.id)) continue
    const same = merged.filter(item => item.sku === line.sku)
    const used = same.reduce((total, item) => total + item.quantity, 0)
    const quantity = Math.min(line.quantity, line.stock - used)
    if (!(quantity > 0)) continue
    const existing = same.find(item => !item.configuration)
    if (!line.configuration && existing) existing.quantity += quantity
    else merged.push({ ...line, quantity })
  }
  return merged
}

export function readGuestBag(): CartItem[] {
  try {
    const raw = JSON.parse(localStorage.getItem('guest-bag') ?? '[]')
    return Array.isArray(raw) ? mergeBag([], raw) : []
  } catch {
    return []
  }
}
