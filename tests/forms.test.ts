import { describe, expect, test } from 'vitest'
import type { Address } from '../types/account'
import { addressErrors } from '../utils/address'
import { accountDestination, authMessage } from '../utils/authMessages'
import { emailError, nameError, newPasswordError, passwordError, paymentErrors } from '../utils/validation'
import { formatPrice } from '../utils/price'

test('Kayıtta sayı ve simge gerekir, mevcut kısa parola ile giriş korunur', () => {
  expect(newPasswordError('Giris12')).toBeTruthy()
  expect(newPasswordError('Ornek123')).toBeTruthy()
  expect(newPasswordError('Example!')).toBeTruthy()
  expect(newPasswordError('Example1!')).toBe('')
  expect(passwordError('ornek1')).toBe('')
})

describe('Hesap ve teslimat', () => {
  const valid: Address = {
    id: 'demo', title: 'Home', name: 'Alex Martin', detail: '24 Rue Exemple',
    city: 'Paris', country: 'France', postalCode: '75011', phone: '+33 1 00 00 00 00',
  }

  test('ad ve e-postanın çevresindeki boşluklar atılır', () => {
    expect(emailError(' user@example.org ')).toBe('')
    expect(nameError('  A  ')).not.toBe('')
    expect(emailError('user@')).not.toBe('')
    expect(passwordError('short')).not.toBe('')
    expect(passwordError('enough')).toBe('')
  })

  test('geçerli adres hata vermez', () => {
    expect(Object.values(addressErrors(valid)).every(value => !value)).toBe(true)
  })

  test('adres hataları ilgili alanlara bağlanır', () => {
    const errors = addressErrors({ ...valid, postalCode: '!', phone: 'house 12345678', detail: '   ' })
    expect(errors.postalCode).toBeTruthy()
    expect(errors.phone).toBeTruthy()
    expect(errors.detail).toBeTruthy()
    expect(errors.country).toBe('')
  })

  test('giriş sonrası yalnızca alışveriş ve hesap yollarına dönülür', () => {
    expect(accountDestination('/checkout/address')).toBe('/checkout/address')
    expect(accountDestination('/account/orders/FW-1001')).toBe('/account/orders/FW-1001')
    const resume = '/configure/laptop13pro?resume=1'
    expect(accountDestination(resume)).toBe(resume)
    expect(accountDestination(resume + '&other=1')).toBe('/account')
    expect(accountDestination('/configure/other?resume=1')).toBe('/account')
    expect(accountDestination('//example.org')).toBe('/account')
    expect(accountDestination('/checkout-other')).toBe('/account')
  })

  test('yanlış parola ve eksik kullanıcı aynı uyarıyı gösterir', () => {
    expect(authMessage({ code: 'auth/wrong-password' })).toBe(authMessage({ code: 'auth/user-not-found' }))
  })
})

test('ödeme seçimleri düzeltildikçe yalnızca eksik alanın uyarısı kalır', () => {
  const form = { method: '', confirmed: false }
  expect(paymentErrors(form).method).toBeTruthy()
  form.method = 'decline'
  expect(paymentErrors(form).method).toBe('')
  expect(paymentErrors(form).confirmed).toBeTruthy()
  form.confirmed = true
  expect(paymentErrors(form)).toEqual({ method: '', confirmed: '' })
  form.method = 'approve'
  expect(paymentErrors(form)).toEqual({ method: '', confirmed: '' })
  form.method = 'unknown'
  expect(paymentErrors(form).method).toBeTruthy()
})

test('bölgeye göre fiyat yuvarlanır ve ödeme ekranında iki basamak gösterilir', () => {
  const euro = { country: 'France', rate: 1, currency: 'EUR', flag: '🇫🇷' } as const
  expect(formatPrice(1349, euro)).toBe('€1,349')
  expect(formatPrice(39, euro, true)).toBe('€39.00')
  expect(formatPrice(39, { ...euro, currency: 'USD', rate: 1.1 })).toBe('$42.90')
})
