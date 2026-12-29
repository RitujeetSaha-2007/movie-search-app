import { Link } from 'react-router-dom'
import { MovieCard } from '../components/MovieCard'
import { StatusBanner } from '../components/StatusBanner'

export function FavouritesPage({
  favourites,
  isFavourite,
  onToggleFavourite,
  onClearFavourites,
}) {
  return (
    <div className="container page-content">
      <div className="favourites-header">
        <div>
          <h1>Your Favourites</h1>
          <p>
            Saved locally in your browser so your watchlist stays intact across
            reloads.
          </p>
        </div>

        {favourites.length > 0 ? (
          <button
            type="button"
            className="btn-clear"
            onClick={onClearFavourites}
          >
            Clear All ({favourites.length})
          </button>
        ) : null}
      </div>

      {favourites.length === 0 ? (
        <div className="empty-favs">
          <StatusBanner
            type="empty"
            title="No favourites yet"
            message="Explore movies on the Discover tab and click Favourite to save them here."
          />
          <Link to="/" className="btn-primary">
            Discover Movies
          </Link>
        </div>
      ) : (
        <div className="movie-grid">
          {favourites.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isFavourite={isFavourite(movie.id)}
              onToggleFavourite={onToggleFavourite}
            />
          ))}
        </div>
      )}
    </div>
  )
}
