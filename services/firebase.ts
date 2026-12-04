import { getApps, initializeApp } from 'firebase/app'
import {
  connectAuthEmulator, createUserWithEmailAndPassword, getAuth, sendPasswordResetEmail,
  GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword, signOut,
} from 'firebase/auth'
import {
  connectFirestoreEmulator, doc, getDoc, getFirestore, runTransaction, setDoc, writeBatch,
} from 'firebase/firestore/lite'
import type { Collections, FirebaseSettings, Order, Profile } from '../types/account.ts'

export function openFirebase(settings: FirebaseSettings) {
  const local = settings.mode === 'emulator'
  if (local !== settings.id.startsWith('demo-') || !['emulator', 'cloud'].includes(settings.mode)) {
    throw new Error('Check the Firebase project and mode in .env.')
  }
  const existing = getApps().find(item => item.name === settings.id)
  const app = existing ?? initializeApp({
    apiKey: settings.key, appId: settings.app, projectId: settings.id,
    authDomain: settings.id + '.firebaseapp.com',
  }, settings.id)
  const auth = getAuth(app)
  const db = getFirestore(app)
  if (local && !existing) {
    connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
    connectFirestoreEmulator(db, '127.0.0.1', 8086)
  }

  function reference(collection: keyof Collections) {
    const uid = auth.currentUser?.uid
    if (!uid) throw new Error('Sign in to continue.')
    return doc(db, collection, uid)
  }

  async function read<K extends keyof Collections>(collection: K): Promise<Collections[K][]> {
    const snapshot = await getDoc(reference(collection))
    return snapshot.data()?.items ?? []
  }

  function save<K extends keyof Collections>(collection: K, items: Collections[K][]) {
    return setDoc(reference(collection), { items })
  }

  // İsim ve kayıtlı bilgisayarlar aynı profilde. İki sekme birbirinin değişikliğini silmemeli.
  function updateProfile(uid: string, change: (profile: Profile) => Profile) {
    const target = reference('users')
    if (target.id !== uid) throw new Error('Your account changed. Please sign in again.')
    return runTransaction(db, async transaction => {
      const current = await transaction.get(target)
      const profile: Profile = current.data()?.items?.[0] ?? { name: auth.currentUser?.email?.split('@')[0] ?? '' }
      const updated = change(profile)
      transaction.set(target, { items: [updated] })
      return updated
    })
  }

  async function register(email: string, password: string, name: string, newsletter = false) {
    await createUserWithEmailAndPassword(auth, email, password)
    await save('users', [{ name, newsletter }])
  }

  async function current() {
    await auth.authStateReady()
    const user = auth.currentUser
    return user ? { uid: user.uid, email: user.email ?? '' } : null
  }

  function placeOrder(orders: Order[]) {
    // Sipariş kaydı ve sepetin boşalması birlikte tamamlanır.
    const batch = writeBatch(db)
    batch.set(reference('orders'), { items: orders })
    batch.set(reference('carts'), { items: [] })
    return batch.commit()
  }

  return {
    current, read, save, register, placeOrder, updateProfile,
    google: async () => {
      await signInWithPopup(auth, new GoogleAuthProvider())
    },
    login: async (email: string, password: string) => {
      await signInWithEmailAndPassword(auth, email, password)
    },
    logout: () => signOut(auth),
    reset: (email: string) => sendPasswordResetEmail(auth, email),
  }
}

export type FirebaseClient = ReturnType<typeof openFirebase>
