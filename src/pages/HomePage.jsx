import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDebounce } from '../hooks/useDebounce'
import { useRecentSearches } from '../hooks/useRecentSearches'
import { searchMovies } from '../services/movieApi'
import { SearchBar } from '../components/SearchBar'
import { MovieCard } from '../components/MovieCard'
import { StatusBanner } from '../components/StatusBanner'

const PAGE_SIZE = 12

export function HomePage({
  getFavourite,
  isFavourite,
  onToggleFavourite,
}) {
  const navigate = useNavigate()
  const [query, setQuery] = useState('Batman')
  const [selectedGenre, setSelectedGenre] = useState('All')
  const [sortBy, setSortBy] = useState('relevance')
  const [viewMode, setViewMode] = useState('grid')
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE)
  const [movies, setMovies] = useState([])
  const [fetchedKey, setFetchedKey] = useState('')
  const [error, setError] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  const { recentSearches, addSearch, clearSearches } = useRecentSearches()

  const debouncedQuery = useDebounce(query, 400)
  const trimmedQuery = debouncedQuery.trim()
  const isDebouncing = query.trim() !== trimmedQuery
  const requestKey = trimmedQuery ? `${trimmedQuery}:${retryCount}` : ''
  const isLoading = Boolean(requestKey) && fetchedKey !== requestKey

  useEffect(() => {
    if (!requestKey) return

    const controller = new AbortController()

    searchMovies(trimmedQuery, controller.signal)
      .then((results) => {
        setMovies(results)
        setSelectedGenre('All')
        setVisibleLimit(PAGE_SIZE)
        setError('')
        setFetchedKey(requestKey)
        addSearch(trimmedQuery)
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        setError(err.message || 'Unable to fetch movies right now.')
        setFetchedKey(requestKey)
      })

    return () => controller.abort()
  }, [addSearch, requestKey, trimmedQuery])

  const genres = useMemo(() => {
    const unique = new Set(movies.map((movie) => movie.genre).filter(Boolean))
    return Array.from(unique).sort()
  }, [movies])

  const sortedMovies = useMemo(() => {
    const filtered =
      selectedGenre === 'All'
        ? movies
        : movies.filter((movie) => movie.genre === selectedGenre)

    const copy = [...filtered]
    if (sortBy === 'year-desc') {
      copy.sort((a, b) => (b.year || 0) - (a.year || 0))
    } else if (sortBy === 'year-asc') {
      copy.sort((a, b) => (a.year || 9999) - (b.year || 9999))
    } else if (sortBy === 'title-asc') {
      copy.sort((a, b) => a.title.localeCompare(b.title))
    }
    return copy
  }, [movies, selectedGenre, sortBy])

  const displayedMovies = sortedMovies.slice(0, visibleLimit)
  const hasMore = visibleLimit < sortedMovies.length

  function handleSurpriseMe() {
    if (sortedMovies.length === 0) return
    const pick = sortedMovies[Math.floor(Math.random() * sortedMovies.length)]
    navigate(`/movie/${pick.id}`, { state: { movie: pick } })
  }

  return (
    <div className="container page-content">
      <div className="hero-banner">
        <span className="hero-eyebrow">Live Cinema &amp; Series Explorer</span>
        <h1>Discover Movies</h1>
        <p>
          Search titles from the public TVMaze catalog, inspect details, rate
          what you watched, and curate your personal watchlist.
        </p>
      </div>

      <SearchBar
        query={query}
        onQueryChange={setQuery}
        genres={genres}
        selectedGenre={selectedGenre}
        onGenreChange={(genre) => {
          setSelectedGenre(genre)
          setVisibleLimit(PAGE_SIZE)
        }}
        sortBy={sortBy}
        onSortChange={setSortBy}
        recentSearches={recentSearches}
        onClearRecent={clearSearches}
        isDebouncing={isDebouncing}
      />

      {!trimmedQuery ? (
        <StatusBanner
          type="empty"
          title="Start searching"
          message="Type a movie title above or pick one of the quick suggestions."
        />
      ) : null}

      {isLoading ? (
        <StatusBanner
          type="loading"
          showSkeleton
          message={`Searching for "${trimmedQuery}"...`}
        />
      ) : null}

      {!isLoading && trimmedQuery && error ? (
        <StatusBanner
          type="error"
          title="Something went wrong"
          message={error}
          onRetry={() => setRetryCount((c) => c + 1)}
        />
      ) : null}

      {!isLoading && trimmedQuery && !error && sortedMovies.length === 0 ? (
        <StatusBanner
          type="empty"
          title="No movies found"
          message={`No results matched "${trimmedQuery}". Try another title.`}
        />
      ) : null}

      {!isLoading && trimmedQuery && !error && sortedMovies.length > 0 ? (
        <>
          <div className="results-bar">
            <span>
              Showing <strong>{displayedMovies.length}</strong> of{' '}
              <strong>{sortedMovies.length}</strong>{' '}
              {sortedMovies.length === 1 ? 'movie' : 'movies'}
              {selectedGenre !== 'All' ? ` in ${selectedGenre}` : ''}
            </span>

            <div className="view-toggle" role="group" aria-label="View mode">
              <button
                type="button"
                className="view-btn"
                onClick={handleSurpriseMe}
                title="Open a random title from current results"
              >
                Surprise Me
              </button>
              <button
                type="button"
                className={`view-btn ${viewMode === 'grid' ? 'is-active' : ''}`}
                onClick={() => setViewMode('grid')}
              >
                Grid
              </button>
              <button
                type="button"
                className={`view-btn ${viewMode === 'list' ? 'is-active' : ''}`}
                onClick={() => setViewMode('list')}
              >
                List
              </button>
            </div>
          </div>

          <div className={viewMode === 'list' ? 'movie-list' : 'movie-grid'}>
            {displayedMovies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                isFavourite={isFavourite(movie.id)}
                favouriteMeta={getFavourite(movie.id)}
                onToggleFavourite={onToggleFavourite}
                viewMode={viewMode}
              />
            ))}
          </div>

          {hasMore ? (
            <div className="load-more-wrap">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setVisibleLimit((prev) => prev + PAGE_SIZE)}
              >
                Show More ({sortedMovies.length - displayedMovies.length} remaining)
              </button>
            </div>
          ) : null}
        </>
      ) : null}
    </div>
  )
}
