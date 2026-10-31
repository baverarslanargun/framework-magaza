export type Currency = 'EUR' | 'TRY' | 'USD'

export interface Region {
  country: string
  currency: Currency
  rate: number
  flag: string
}
