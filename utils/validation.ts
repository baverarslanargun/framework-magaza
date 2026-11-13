import type { PaymentForm } from '../types/checkout'

export function emailError(value: string) {
  const email = value.trim()
  if (!email) return 'Enter your email address.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Use an email address like name@example.com.'
  return ''
}

export function passwordError(value: string) {
  return value.length < 6 ? 'Use at least 6 characters for your password.' : ''
}

export function nameError(value: string) {
  return value.trim().length < 2 ? 'Enter at least two characters for your name.' : ''
}

export function paymentErrors(form: PaymentForm) {
  const selected = form.method === 'approve' || form.method === 'decline'
  return {
    method: selected ? '' : 'Select a demo card.',
    confirmed: form.confirmed ? '' : 'Confirm the delivery address and total to continue.',
  }
}
