import type { CartItem } from '../types/cart.ts'

export const computerDeposit = 100

export function computerSlots(lines: CartItem[], preorder: boolean, exceptId?: string) {
  const count = lines.filter(line => line.id !== exceptId && line.configuration && line.preorder === preorder)
    .reduce((sum, line) => sum + line.quantity, 0)
  return (preorder ? 1 : 5) - count
}

export function orderLimit(lines: CartItem[]) {
  if (computerSlots(lines, true) < 0) return 'You can pre-order one computer at a time. Remove the extra computer and place a separate pre-order.'
  if (computerSlots(lines, false) < 0) return 'You can order up to five in-stock computers. Reduce the quantity or place a separate order.'
  return ''
}

export function mergeBag(account: CartItem[], guest: CartItem[]) {
  const merged: CartItem[] = []
  for (const line of [...account, ...guest]) {
    if (!line || !line.sku || !line.id || !line.price || !Number.isInteger(line.quantity)) continue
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
