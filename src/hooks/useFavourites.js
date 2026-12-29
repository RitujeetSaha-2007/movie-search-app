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

  function isFavourite(movieId) {
    return favourites.some((item) => item.id === String(movieId))
  }

  function toggleFavourite(movie) {
    setFavourites((prev) => {
      const exists = prev.some((item) => item.id === movie.id)
      if (exists) {
        return prev.filter((item) => item.id !== movie.id)
      }
      return [movie, ...prev]
    })
  }

  function clearFavourites() {
    setFavourites([])
  }

  return {
    favourites,
    isFavourite,
    toggleFavourite,
    clearFavourites,
  }
}
