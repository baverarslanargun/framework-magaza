export interface ShippingMethod {
  id: string
  name: string
  estimate: string
  price: number
}

export interface PaymentForm {
  method: string
  confirmed: boolean
}
