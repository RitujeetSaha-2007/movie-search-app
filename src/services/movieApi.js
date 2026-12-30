const BASE_URL = 'https://api.tvmaze.com'

function stripHtml(html) {
  if (!html) return ''
  return html.replace(/<[^>]+>/g, '').trim()
}

function formatRuntime(minutes) {
  if (!minutes || Number.isNaN(minutes)) return null
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`
}

function normalizeShow(show) {
  const year = show.premiered
    ? new Date(show.premiered).getFullYear()
    : null
  const genres = Array.isArray(show.genres) ? show.genres : []
  const ratingScore = show.rating?.average
    ? `${show.rating.average.toFixed(1)} ★`
    : 'NR'

  return {
    id: String(show.id),
    title: show.name || 'Untitled',
    year: Number.isNaN(year) ? null : year,
    releaseDate: show.premiered || null,
    genre: genres[0] || 'Drama',
    genres,
    director:
      show.network?.name || show.webChannel?.name || show.type || 'TV Series',
    poster: show.image?.original || show.image?.medium || '',
    rating: ratingScore,
    runtime: formatRuntime(show.runtime || show.averageRuntime),
    synopsis:
      stripHtml(show.summary) || 'No synopsis available for this title.',
    previewUrl: null,
    storeUrl: show.officialSite || show.url || null,
  }
}

export async function searchMovies(query, signal) {
  const trimmed = query.trim()
  if (!trimmed) return []

  const url = `${BASE_URL}/search/shows?q=${encodeURIComponent(trimmed)}`
  const response = await fetch(url, { signal })

  if (!response.ok) {
    throw new Error(`Movie API error (${response.status}). Please try again.`)
  }

  const data = await response.json()
  if (!Array.isArray(data)) {
    return []
  }

  return data
    .map((entry) => entry.show)
    .filter((show) => show && show.id)
    .map(normalizeShow)
}

export async function getMovieById(id, signal) {
  const url = `${BASE_URL}/shows/${encodeURIComponent(id)}`
  const response = await fetch(url, { signal })

  if (response.status === 404) {
    throw new Error('Title not found.')
  }
  if (!response.ok) {
    throw new Error(`Failed to load details (${response.status}).`)
  }

  const show = await response.json()
  if (!show || !show.id) {
    throw new Error('Title not found.')
  }

  return normalizeShow(show)
}

export async function getMovieCast(id, signal) {
  const url = `${BASE_URL}/shows/${encodeURIComponent(id)}/cast`
  const response = await fetch(url, { signal })

  if (!response.ok) {
    return []
  }

  const data = await response.json()
  if (!Array.isArray(data)) {
    return []
  }

  return data.slice(0, 12).map((entry) => ({
    id: `${entry.person?.id || 'p'}-${entry.character?.id || 'c'}`,
    actorName: entry.person?.name || 'Unknown Actor',
    characterName: entry.character?.name || 'Cast Member',
    photo:
      entry.person?.image?.medium ||
      entry.character?.image?.medium ||
      '',
  }))
}

export async function getMovieEpisodes(id, signal) {
  const url = `${BASE_URL}/shows/${encodeURIComponent(id)}/episodes`
  const response = await fetch(url, { signal })

  if (!response.ok) {
    return []
  }

  const data = await response.json()
  if (!Array.isArray(data)) {
    return []
  }

  return data.map((ep) => ({
    id: String(ep.id),
    name: (ep.name || 'Untitled Episode').trim(),
    season: ep.season || 1,
    number: ep.number || 1,
    airdate: ep.airdate || '',
    runtime: ep.runtime ? `${ep.runtime}m` : '',
  }))
}
