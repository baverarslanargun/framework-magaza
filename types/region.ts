import type { rates } from '../data/regions'

export type Currency = keyof typeof rates

export interface LocationOption extends Region {
  code: string
}

export interface Region {
  country: string
  currency: Currency
  rate: number
  flag: string
}
