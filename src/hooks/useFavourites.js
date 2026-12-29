import { useEffect, useState } from 'react'

const STORAGE_KEY = 'cinefind_favourites_v1'

function readStoredFavourites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function useFavourites() {
  const [favourites, setFavourites] = useState(readStoredFavourites)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favourites))
    } catch {
      // Ignore storage quota errors
    }
  }, [favourites])

  function getFavourite(movieId) {
    return favourites.find((item) => item.id === String(movieId)) || null
  }

  function isFavourite(movieId) {
    return Boolean(getFavourite(movieId))
  }

  function toggleFavourite(movie) {
    let added = false
    setFavourites((prev) => {
      const exists = prev.some((item) => item.id === movie.id)
      if (exists) {
        return prev.filter((item) => item.id !== movie.id)
      }
      added = true
      const entry = {
        ...movie,
        watchStatus: movie.watchStatus || 'want',
        userRating: movie.userRating || 0,
        userNote: movie.userNote || '',
        savedAt: new Date().toISOString(),
      }
      return [entry, ...prev]
    })
    return added
  }

  function updateFavouriteMeta(movieId, updates) {
    setFavourites((prev) =>
      prev.map((item) =>
        item.id === String(movieId) ? { ...item, ...updates } : item,
      ),
    )
  }

  function clearFavourites() {
    setFavourites([])
  }

  return {
    favourites,
    getFavourite,
    isFavourite,
    toggleFavourite,
    updateFavouriteMeta,
    clearFavourites,
  }
}
