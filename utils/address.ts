import type { Address } from '../types/account.ts'
import type { FieldErrors } from '../types/forms.ts'

export function addressErrors(address: Address): FieldErrors<Address> {
  const digits = address.phone.replace(/\D/g, '')
  return {
    title: address.title.trim() ? '' : 'Give this address a name, like Home.',
    name: address.name.trim().length >= 2 ? '' : 'Enter the recipient’s full name.',
    detail: address.detail.trim().length >= 5 ? '' : 'Enter the building number and street.',
    city: address.city.trim().length >= 2 ? '' : 'Enter a town or city.',
    country: address.country?.trim() ? '' : 'Choose a country.',
    postalCode: /^[a-z\d][a-z\d -]{2,11}$/i.test(address.postalCode?.trim() ?? '') ? '' : 'Enter a valid postal code.',
    phone: /^[+\d ().-]+$/.test(address.phone) && digits.length >= 7 && digits.length <= 15
      ? '' : 'Enter a phone number with 7 to 15 digits.',
  }
}
