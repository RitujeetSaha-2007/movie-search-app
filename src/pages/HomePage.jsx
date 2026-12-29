import { useEffect, useMemo, useState } from 'react'
import { useDebounce } from '../hooks/useDebounce'
import { searchMovies } from '../services/movieApi'
import { SearchBar } from '../components/SearchBar'
import { MovieCard } from '../components/MovieCard'
import { StatusBanner } from '../components/StatusBanner'

export function HomePage({ isFavourite, onToggleFavourite }) {
  const [query, setQuery] = useState('Inception')
  const [selectedGenre, setSelectedGenre] = useState('All')
  const [movies, setMovies] = useState([])
  const [fetchedKey, setFetchedKey] = useState('')
  const [error, setError] = useState('')
  const [retryCount, setRetryCount] = useState(0)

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
        setError('')
        setFetchedKey(requestKey)
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        setError(err.message || 'Unable to fetch movies right now.')
        setFetchedKey(requestKey)
      })

    return () => controller.abort()
  }, [requestKey, trimmedQuery])

  const genres = useMemo(() => {
    const unique = new Set(movies.map((movie) => movie.genre).filter(Boolean))
    return Array.from(unique).sort()
  }, [movies])

  const visibleMovies = useMemo(() => {
    if (selectedGenre === 'All') return movies
    return movies.filter((movie) => movie.genre === selectedGenre)
  }, [movies, selectedGenre])

  return (
    <div className="container page-content">
      <div className="hero-banner">
        <h1>Discover Movies</h1>
        <p>
          Search titles from the public iTunes Movie catalog, inspect details,
          and save your favourites.
        </p>
      </div>

      <SearchBar
        query={query}
        onQueryChange={setQuery}
        genres={genres}
        selectedGenre={selectedGenre}
        onGenreChange={setSelectedGenre}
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
          message={`Searching movies for "${trimmedQuery}"...`}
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

      {!isLoading && trimmedQuery && !error && visibleMovies.length === 0 ? (
        <StatusBanner
          type="empty"
          title="No movies found"
          message={`No results matched "${trimmedQuery}". Try another title.`}
        />
      ) : null}

      {!isLoading && trimmedQuery && !error && visibleMovies.length > 0 ? (
        <>
          <div className="results-bar">
            <span>
              Showing <strong>{visibleMovies.length}</strong>{' '}
              {visibleMovies.length === 1 ? 'movie' : 'movies'}
              {selectedGenre !== 'All' ? ` in ${selectedGenre}` : ''}
            </span>
          </div>

          <div className="movie-grid">
            {visibleMovies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                isFavourite={isFavourite(movie.id)}
                onToggleFavourite={onToggleFavourite}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  )
}
