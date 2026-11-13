export interface LoginForm {
  email: string
  password: string
}

export interface ReviewForm {
  rating: number
  comment: string
}

export interface RegisterForm extends LoginForm {
  name: string
  repeat: string
  newsletter: boolean
}

export interface ContactForm {
  name: string
  email: string
  topic: string
  message: string
}

export interface NewsletterForm {
  email: string
  frequency: string
}

export type FieldErrors<T> = Partial<Record<keyof T, string>>
