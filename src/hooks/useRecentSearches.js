import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'cinefind_recent_searches_v1'
const MAX_ITEMS = 6

function readStoredSearches() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function useRecentSearches() {
  const [recentSearches, setRecentSearches] = useState(readStoredSearches)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(recentSearches))
    } catch {
      // Ignore storage quota errors
    }
  }, [recentSearches])

  const addSearch = useCallback((term) => {
    const trimmed = term.trim()
    if (!trimmed) return

    setRecentSearches((prev) => {
      const filtered = prev.filter(
        (item) => item.toLowerCase() !== trimmed.toLowerCase(),
      )
      return [trimmed, ...filtered].slice(0, MAX_ITEMS)
    })
  }, [])

  const clearSearches = useCallback(() => {
    setRecentSearches([])
  }, [])

  return {
    recentSearches,
    addSearch,
    clearSearches,
  }
}
