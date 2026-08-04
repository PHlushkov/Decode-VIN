import { STORAGE_KEYS, VIN_HISTORY_LIMIT } from '@/constants/storage'

const canUseStorage = () =>
  typeof window !== 'undefined' && 'localStorage' in window

export const getVinHistory = (): string[] => {
  if (!canUseStorage()) {
    return []
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.VIN_HISTORY)
    if (!raw) {
      return []
    }

    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      return []
    }

    return parsed
      .filter((item): item is string => typeof item === 'string')
      .slice(0, VIN_HISTORY_LIMIT)
  } catch {
    return []
  }
}

export const saveVinToHistory = (vin: string): string[] => {
  const normalized = vin.trim().toUpperCase()
  const nextHistory = [
    normalized,
    ...getVinHistory().filter((item) => item !== normalized),
  ].slice(0, VIN_HISTORY_LIMIT)

  if (canUseStorage()) {
    window.localStorage.setItem(
      STORAGE_KEYS.VIN_HISTORY,
      JSON.stringify(nextHistory),
    )
  }

  return nextHistory
}
