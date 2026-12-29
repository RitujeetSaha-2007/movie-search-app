import { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { getMovieById } from '../services/movieApi'
import { StatusBanner } from '../components/StatusBanner'

export function MovieDetailsPage({ isFavourite, onToggleFavourite }) {
  const { id } = useParams()
  const location = useLocation()
  const initialMovie = location.state?.movie || null

  const [movie, setMovie] = useState(initialMovie)
  const [status, setStatus] = useState(initialMovie ? 'success' : 'loading')
  const [error, setError] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    if (initialMovie && initialMovie.id === id) {
      setMovie(initialMovie)
      setStatus('success')
      return
    }

    const controller = new AbortController()
    setStatus('loading')
    setError('')

    getMovieById(id, controller.signal)
      .then((data) => {
        setMovie(data)
        setStatus('success')
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        setError(err.message || 'Could not load movie details.')
        setStatus('error')
      })

    return () => controller.abort()
  }, [id, initialMovie, retryCount])

  const saved = movie ? isFavourite(movie.id) : false

  return (
    <div className="container page-content">
      <Link to="/" className="back-link">
        &larr; Back to Search
      </Link>

      {status === 'loading' ? (
        <StatusBanner type="loading" message="Loading movie details..." />
      ) : null}

      {status === 'error' ? (
        <StatusBanner
          type="error"
          title="Unable to load movie"
          message={error}
          onRetry={() => setRetryCount((c) => c + 1)}
        />
      ) : null}

      {status === 'success' && movie ? (
        <article className="details-card">
          <div className="details-poster-wrap">
            {movie.poster ? (
              <img
                src={movie.poster}
                alt={`${movie.title} poster`}
                className="details-poster"
              />
            ) : (
              <div className="movie-poster-fallback">No Poster</div>
            )}
          </div>

          <div className="details-info">
            <div className="details-badges">
              <span className="pill">{movie.genre}</span>
              <span className="pill">{movie.rating}</span>
              {movie.runtime ? <span className="pill">{movie.runtime}</span> : null}
              {movie.year ? <span className="pill">{movie.year}</span> : null}
            </div>

            <h1>{movie.title}</h1>
            <p className="details-director">Directed by {movie.director}</p>

            <p className="details-synopsis">{movie.synopsis}</p>

            <div className="details-actions">
              <button
                type="button"
                className={`btn-primary ${saved ? 'is-saved' : ''}`}
                onClick={() => onToggleFavourite(movie)}
              >
                {saved ? 'Remove from Favourites' : 'Save to Favourites'}
              </button>

              {movie.storeUrl ? (
                <a
                  href={movie.storeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  View on Apple TV
                </a>
              ) : null}
            </div>

            {movie.previewUrl ? (
              <div className="trailer-box">
                <h2>Trailer Preview</h2>
                <video
                  controls
                  preload="metadata"
                  src={movie.previewUrl}
                  className="trailer-video"
                />
              </div>
            ) : null}
          </div>
        </article>
      ) : null}
    </div>
  )
}
