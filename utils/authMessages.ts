export function authMessage(error: unknown) {
  const code = (error as { code?: string }).code
  switch (code) {
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return 'Google sign-in was cancelled. Try again or use your email.'
    case 'auth/popup-blocked':
      return 'Your browser blocked the window. Allow pop-ups or use your email.'
    case 'auth/operation-not-allowed':
    case 'auth/unauthorized-domain':
      return 'Google sign-in is unavailable here. Use your email and password.'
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

export function configurationReturn(next: unknown): next is string {
  return typeof next === 'string' && /^\/configure\/(laptop12|laptop13|laptop13pro|laptop16|desktop)\?resume=1$/.test(next)
}

export function accountDestination(next: unknown) {
  if (configurationReturn(next)) return next
  if (typeof next === 'string' && /^\/(checkout|account|cart|orders)(\/|\?|$)/.test(next)) return next
  return '/account'
}
