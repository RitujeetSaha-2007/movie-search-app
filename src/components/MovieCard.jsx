import { Link } from 'react-router-dom'

export function MovieCard({ movie, isFavourite, onToggleFavourite }) {
  return (
    <article className="movie-card">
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
      </Link>

      <div className="movie-card-body">
        <div className="movie-meta">
          <span>{movie.year || 'N/A'}</span>
          <span>•</span>
          <span>{movie.genre}</span>
        </div>

        <Link
          to={`/movie/${movie.id}`}
          state={{ movie }}
          className="movie-title-link"
        >
          <h3 className="movie-title">{movie.title}</h3>
        </Link>

        <p className="movie-director">{movie.director}</p>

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
