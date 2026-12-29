import { Link } from 'react-router-dom'

export function MovieCard({
  movie,
  isFavourite,
  favouriteMeta,
  onToggleFavourite,
  viewMode = 'grid',
}) {
  const userRating = favouriteMeta?.userRating || 0
  const watchStatus = favouriteMeta?.watchStatus || null

  return (
    <article className={`movie-card ${viewMode === 'list' ? 'is-list' : ''}`}>
      <Link
        to={`/movie/${movie.id}`}
        state={{ movie }}
        className="movie-poster-link"
      >
        {movie.poster ? (
          <img
            src={movie.poster}
            alt={`${movie.title} poster`}
            className="movie-poster"
            loading="lazy"
          />
        ) : (
          <div className="movie-poster-fallback">No Poster</div>
        )}
        <span className="movie-rating-badge">{movie.rating}</span>
        {watchStatus === 'watched' ? (
          <span className="watched-badge">Watched</span>
        ) : null}
      </Link>

      <div className="movie-card-body">
        <div className="movie-meta">
          <span>{movie.year || 'N/A'}</span>
          <span>•</span>
          <span>{movie.genre}</span>
          {movie.runtime ? (
            <>
              <span>•</span>
              <span>{movie.runtime}</span>
            </>
          ) : null}
        </div>

        <Link
          to={`/movie/${movie.id}`}
          state={{ movie }}
          className="movie-title-link"
        >
          <h3 className="movie-title">{movie.title}</h3>
        </Link>

        <p className="movie-director">{movie.director}</p>

        {viewMode === 'list' && movie.synopsis ? (
          <p className="movie-list-synopsis">{movie.synopsis}</p>
        ) : null}

        {userRating > 0 ? (
          <p className="card-user-rating" aria-label={`Rated ${userRating} out of 5`}>
            Your rating: {'★'.repeat(userRating)}
            {'☆'.repeat(5 - userRating)}
          </p>
        ) : null}

        <div className="movie-card-actions">
          <Link
            to={`/movie/${movie.id}`}
            state={{ movie }}
            className="btn-details"
          >
            Details
          </Link>

          <button
            type="button"
            className={`btn-fav ${isFavourite ? 'is-saved' : ''}`}
            onClick={() => onToggleFavourite(movie)}
            aria-label={
              isFavourite
                ? `Remove ${movie.title} from favourites`
                : `Add ${movie.title} to favourites`
            }
          >
            {isFavourite ? 'Saved' : 'Favourite'}
          </button>
        </div>
      </div>
    </article>
  )
}
