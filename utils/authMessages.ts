export function authMessage(error: unknown) {
  const code = (error as { code?: string }).code
  switch (code) {
    case 'auth/invalid-email':
      return 'Check the spelling of your email address.'
    case 'auth/weak-password':
      return 'Choose a password with at least six characters.'
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'The email or password didn’t match. Check both fields or reset your password.'
    case 'auth/email-already-in-use':
      return 'This address is already registered. Sign in or reset your password.'
    case 'auth/too-many-requests':
      return 'Too many attempts. Wait a few minutes before trying again.'
    default:
      return 'We couldn’t reach your account. Check your connection and try again.'
  }
}

export function accountDestination(next: unknown) {
  if (typeof next === 'string' && /^\/(checkout|account|cart|orders)(\/|\?|$)/.test(next)) return next
  return '/account'
}
