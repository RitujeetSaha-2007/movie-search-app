const BASE_URL = 'https://itunes.apple.com'

function formatPosterUrl(url) {
  if (!url) return ''
  return url.replace('100x100bb', '600x600bb')
}

function formatRuntime(millis) {
  if (!millis || Number.isNaN(millis)) return null
  const totalMinutes = Math.round(millis / 60000)
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60
  return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`
}

function normalizeMovie(item) {
  const year = item.releaseDate
    ? new Date(item.releaseDate).getFullYear()
    : null

  return {
    id: String(item.trackId),
    title: item.trackName || 'Untitled Movie',
    year: Number.isNaN(year) ? null : year,
    releaseDate: item.releaseDate || null,
    genre: item.primaryGenreName || 'Movie',
    director: item.artistName || 'Unknown',
    poster: formatPosterUrl(item.artworkUrl100),
    rating: item.contentAdvisoryRating || 'NR',
    runtime: formatRuntime(item.trackTimeMillis),
    synopsis:
      item.longDescription ||
      item.shortDescription ||
      'No synopsis available for this title.',
    previewUrl: item.previewUrl || null,
    storeUrl: item.trackViewUrl || null,
  }
}

export async function searchMovies(query, signal) {
  const trimmed = query.trim()
  if (!trimmed) return []

  const url = `${BASE_URL}/search?term=${encodeURIComponent(
    trimmed,
  )}&media=movie&entity=movie&limit=24`

  const response = await fetch(url, { signal })
  if (!response.ok) {
    throw new Error(`Movie API error (${response.status}). Please try again.`)
  }

  const data = await response.json()
  if (!Array.isArray(data.results)) {
    return []
  }

  return data.results.filter((item) => item.trackId).map(normalizeMovie)
}

export async function getMovieById(id, signal) {
  const url = `${BASE_URL}/lookup?id=${encodeURIComponent(id)}&entity=movie`
  const response = await fetch(url, { signal })

  if (!response.ok) {
    throw new Error(`Failed to load movie details (${response.status}).`)
  }

  const data = await response.json()
  const match = Array.isArray(data.results)
    ? data.results.find((item) => String(item.trackId) === String(id)) ||
      data.results[0]
    : null

  if (!match || !match.trackId) {
    throw new Error('Movie not found.')
  }

  return normalizeMovie(match)
}
