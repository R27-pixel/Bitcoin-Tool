import { useEffect, useState } from 'react'

/**
 * useState that persists to localStorage. Used for theme, favorites,
 * and remembered calculator inputs so a reload doesn't lose work.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      if (stored === null) return initialValue
      const parsed = JSON.parse(stored)
      // Safety check: ensure same basic type and array-ness
      if (typeof parsed !== typeof initialValue) {
        return initialValue
      }
      if (Array.isArray(initialValue) && !Array.isArray(parsed)) {
        return initialValue
      }
      return parsed
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // localStorage unavailable (private browsing, quota, etc.) — fail silently
    }
  }, [key, value])

  return [value, setValue]
}
