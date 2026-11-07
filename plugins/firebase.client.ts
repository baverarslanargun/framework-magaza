import type { FirebaseClient } from '~/services/firebase'

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig().public
  let client: Promise<FirebaseClient> | undefined

  // Herkese açık sayfalar, bir hesap işlemi yapılana kadar SDK'yı indirmez.
  function firebase() {
    client ??= import('~/services/firebase').then(({ openFirebase }) => openFirebase({
      id: config.firebaseId,
      key: config.firebaseKey,
      app: config.firebaseApp,
      mode: config.firebaseMode,
    }))
    return client
  }
  return { provide: { firebase } }
})
