import type { BirthProfile } from '~/types/tools'
import { isValidDateKey } from '~/utils/dreamspell'

const STORAGE_KEY = 'kin-calendar:birth-profiles:v1'

const isBirthProfile = (value: unknown): value is BirthProfile => {
  if (!value || typeof value !== 'object') return false
  const profile = value as Partial<BirthProfile>
  return typeof profile.id === 'string'
    && typeof profile.name === 'string'
    && profile.name.trim().length > 0
    && isValidDateKey(profile.date)
}

const createId = (): string => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

export const useBirthProfiles = () => {
  const profiles = useState<BirthProfile[]>('birth-profiles', () => [])
  const loaded = useState<boolean>('birth-profiles-loaded', () => false)

  const persist = (): void => {
    if (!import.meta.client || !loaded.value) return
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles.value))
  }

  const addProfile = (name: string, date: string): BirthProfile | null => {
    const trimmedName = name.trim()
    if (!trimmedName || !isValidDateKey(date)) return null

    const profile: BirthProfile = { id: createId(), name: trimmedName, date }
    profiles.value = [...profiles.value, profile]
    persist()
    return profile
  }

  const removeProfile = (id: string): void => {
    profiles.value = profiles.value.filter(profile => profile.id !== id)
    persist()
  }

  onMounted(() => {
    if (loaded.value) return

    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      const parsed: unknown = raw ? JSON.parse(raw) : []
      profiles.value = Array.isArray(parsed) ? parsed.filter(isBirthProfile) : []
    } catch {
      profiles.value = []
    }

    loaded.value = true
  })

  return {
    profiles: readonly(profiles),
    loaded: readonly(loaded),
    addProfile,
    removeProfile,
  }
}
