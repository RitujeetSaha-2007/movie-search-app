import { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import {
  getMovieById,
  getMovieCast,
  getMovieEpisodes,
  searchMovies,
} from '../services/movieApi'
import { CastGrid } from '../components/CastGrid'
import { EpisodeGuide } from '../components/EpisodeGuide'
import { MovieCard } from '../components/MovieCard'
import { StatusBanner } from '../components/StatusBanner'

export function MovieDetailsPage({
  getFavourite,
  isFavourite,
  onToggleFavourite,
  onUpdateFavouriteMeta,
}) {
  const { id } = useParams()
  const location = useLocation()
  const initialMovie = location.state?.movie || null
  const hasInitialMatch = Boolean(initialMovie && initialMovie.id === id)

  const [fetchedMovie, setFetchedMovie] = useState(null)
  const [fetchedKey, setFetchedKey] = useState('')
  const [error, setError] = useState('')
  const [retryCount, setRetryCount] = useState(0)
  const [relatedMovies, setRelatedMovies] = useState([])
  const [cast, setCast] = useState([])
  const [episodes, setEpisodes] = useState([])
  const [activeTab, setActiveTab] = useState('overview')

  const requestKey = hasInitialMatch ? '' : `${id}:${retryCount}`
  const isLoading = Boolean(requestKey) && fetchedKey !== requestKey

  useEffect(() => {
    if (!requestKey) return

    const controller = new AbortController()

    getMovieById(id, controller.signal)
      .then((data) => {
        setFetchedMovie(data)
        setError('')
        setFetchedKey(requestKey)
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        setError(err.message || 'Could not load movie details.')
        setFetchedKey(requestKey)
      })

    return () => controller.abort()
  }, [id, requestKey])

  const movie = hasInitialMatch
    ? initialMovie
    : fetchedMovie?.id === id
      ? fetchedMovie
      : null

  useEffect(() => {
    if (!movie?.id) return

    const controller = new AbortController()

    Promise.all([
      getMovieCast(movie.id, controller.signal),
      getMovieEpisodes(movie.id, controller.signal),
    ])
      .then(([castData, episodeData]) => {
        setCast(castData)
        setEpisodes(episodeData)
      })
      .catch(() => {
        // Optional metadata; fail silently
      })

    return () => controller.abort()
  }, [movie?.id])

  useEffect(() => {
    if (!movie?.genre) return

    const controller = new AbortController()
    const searchTerm = movie.genre

    searchMovies(searchTerm, controller.signal)
      .then((results) => {
        const filtered = results
          .filter((item) => item.id !== movie.id)
          .slice(0, 4)
        setRelatedMovies(filtered)
      })
      .catch(() => {
        // Related movies are optional; fail silently
      })

    return () => controller.abort()
  }, [movie?.id, movie?.genre])

  const saved = movie ? isFavourite(movie.id) : false
  const favMeta = movie ? getFavourite(movie.id) : null

  return (
    <div className="container page-content">
      <Link to="/" className="back-link">
        &larr; Back to Search
      </Link>

      {isLoading ? (
        <StatusBanner type="loading" message="Loading movie details..." />
      ) : null}

      {!isLoading && error ? (
        <StatusBanner
          type="error"
          title="Unable to load movie"
          message={error}
          onRetry={() => setRetryCount((c) => c + 1)}
        />
      ) : null}

      {!isLoading && !error && movie ? (
        <>
          <article className="details-card">
            {movie.poster ? (
              <div
                className="details-ambient-bg"
                style={{ backgroundImage: `url(${movie.poster})` }}
                aria-hidden="true"
              />
            ) : null}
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
                {movie.runtime ? (
                  <span className="pill">{movie.runtime}</span>
                ) : null}
                {movie.year ? <span className="pill">{movie.year}</span> : null}
              </div>

              <h1>{movie.title}</h1>
              <p className="details-director">{movie.director}</p>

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
                    View on Official Page
                  </a>
                ) : null}
              </div>

              <div
                className="details-tabs"
                role="tablist"
                aria-label="Title details sections"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'overview'}
                  className={`quick-chip ${
                    activeTab === 'overview' ? 'is-active' : ''
                  }`}
                  onClick={() => setActiveTab('overview')}
                >
                  Watchlist Tracker
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'cast'}
                  className={`quick-chip ${
                    activeTab === 'cast' ? 'is-active' : ''
                  }`}
                  onClick={() => setActiveTab('cast')}
                >
                  Cast ({cast.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'episodes'}
                  className={`quick-chip ${
                    activeTab === 'episodes' ? 'is-active' : ''
                  }`}
                  onClick={() => setActiveTab('episodes')}
                >
                  Episodes ({episodes.length})
                </button>
              </div>

              {activeTab === 'overview' ? (
                saved && favMeta ? (
                  <div className="personal-tracker">
                    <h2>Your Watchlist Tracker</h2>

                    <div className="tracker-row">
                      <div className="tracker-group">
                        <span className="tracker-label">Status</span>
                        <div className="status-pills">
                          <button
                            type="button"
                            className={`quick-chip ${
                              favMeta.watchStatus !== 'watched'
                                ? 'is-active'
                                : ''
                            }`}
                            onClick={() =>
                              onUpdateFavouriteMeta(movie.id, {
                                watchStatus: 'want',
                              })
                            }
                          >
                            Want to Watch
                          </button>
                          <button
                            type="button"
                            className={`quick-chip ${
                              favMeta.watchStatus === 'watched'
                                ? 'is-active'
                                : ''
                            }`}
                            onClick={() =>
                              onUpdateFavouriteMeta(movie.id, {
                                watchStatus: 'watched',
                              })
                            }
                          >
                            Watched
                          </button>
                        </div>
                      </div>

                      <div className="tracker-group">
                        <span className="tracker-label">Your Rating</span>
                        <div
                          className="star-picker"
                          role="group"
                          aria-label="Rate this movie"
                        >
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              className={`star-btn ${
                                star <= (favMeta.userRating || 0)
                                  ? 'is-filled'
                                  : ''
                              }`}
                              onClick={() =>
                                onUpdateFavouriteMeta(movie.id, {
                                  userRating:
                                    favMeta.userRating === star ? 0 : star,
                                })
                              }
                              aria-label={`Rate ${star} out of 5 stars`}
                            >
                              ★
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="tracker-note-wrap">
                      <label htmlFor="personal-note" className="tracker-label">
                        Personal Note
                      </label>
                      <textarea
                        id="personal-note"
                        rows={2}
                        className="tracker-note"
                        placeholder="Write a quick review or reminder..."
                        value={favMeta.userNote || ''}
                        onChange={(e) =>
                          onUpdateFavouriteMeta(movie.id, {
                            userNote: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>
                ) : (
                  <p className="tab-empty-text">
                    Save this title to your Favourites to track watch status,
                    rate it, and add personal notes.
                  </p>
                )
              ) : null}

              {activeTab === 'cast' ? <CastGrid cast={cast} /> : null}

              {activeTab === 'episodes' ? (
                <EpisodeGuide episodes={episodes} />
              ) : null}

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

          {relatedMovies.length > 0 ? (
            <section className="related-section" aria-label="More like this">
              <h2>More Like This</h2>
              <div className="movie-grid">
                {relatedMovies.map((item) => (
                  <MovieCard
                    key={item.id}
                    movie={item}
                    isFavourite={isFavourite(item.id)}
                    favouriteMeta={getFavourite(item.id)}
                    onToggleFavourite={onToggleFavourite}
                  />
                ))}
              </div>
            </section>
          ) : null}
        </>
      ) : null}
    </div>
  )
}
