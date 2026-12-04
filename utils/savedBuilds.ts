import type { AccountBuild, Profile } from '../types/account.ts'
import type { SavedBuild } from '../types/configurator.ts'

export function sameBuild(a: SavedBuild, b: SavedBuild) {
  if (a.slug !== b.slug || a.extras.length !== b.extras.length) return false
  if (Object.keys(a.choices).length !== Object.keys(b.choices).length) return false
  if (!Object.entries(a.choices).every(([key, value]) => b.choices[key] === value)) return false
  const sorted = [...b.extras].sort()
  return [...a.extras].sort().every((value, i) => value === sorted[i])
}

export function addToProfile(profile: Profile, build: AccountBuild): Profile {
  const others = (profile.configurations ?? []).filter(saved => !sameBuild(saved, build))
  return { ...profile, configurations: [build, ...others] }
}

export function removeFromProfile(profile: Profile, id: string): Profile {
  return { ...profile, configurations: profile.configurations?.filter(saved => saved.id !== id) ?? [] }
}
