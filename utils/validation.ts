export function emailError(value: string) {
  const email = value.trim()
  if (!email) return 'E-posta adresinizi yazın.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Adresi ad@ornek.com biçiminde yazın.'
  return ''
}

export function passwordError(value: string) {
  return value.length < 6 ? 'En az 6 karakterli bir şifre yazın.' : ''
}

export function nameError(value: string) {
  return value.trim().length < 2 ? 'Adınızı en az iki harfle yazın.' : ''
}
