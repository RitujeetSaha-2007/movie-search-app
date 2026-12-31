import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { MovieCard } from '../components/MovieCard'
import { StatusBanner } from '../components/StatusBanner'

export function FavouritesPage({
  favourites,
  getFavourite,
  isFavourite,
  onToggleFavourite,
  onClearFavourites,
}) {
  const [statusFilter, setStatusFilter] = useState('all')

  const stats = useMemo(() => {
    const watchedList = favourites.filter(
      (item) => item.watchStatus === 'watched',
    )
    const ratedList = favourites.filter((item) => (item.userRating || 0) > 0)
    const avgRating =
      ratedList.length > 0
        ? (
            ratedList.reduce((sum, item) => sum + item.userRating, 0) /
            ratedList.length
          ).toFixed(1)
        : '—'

    const genreCounts = {}
    for (const item of favourites) {
      if (item.genre) {
        genreCounts[item.genre] = (genreCounts[item.genre] || 0) + 1
      }
    }
    const topGenre =
      Object.entries(genreCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || '—'

    return {
      all: favourites.length,
      want: favourites.length - watchedList.length,
      watched: watchedList.length,
      avgRating,
      topGenre,
    }
  }, [favourites])

  const filteredFavourites = useMemo(() => {
    if (statusFilter === 'watched') {
      return favourites.filter((item) => item.watchStatus === 'watched')
    }
    if (statusFilter === 'want') {
      return favourites.filter((item) => item.watchStatus !== 'watched')
    }
    return favourites
  }, [favourites, statusFilter])

  function handleExportJson() {
    const blob = new Blob([JSON.stringify(favourites, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'cinefind-watchlist.json'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="container page-content">
      <div className="favourites-header">
        <div>
          <h1>Your Watchlist &amp; Favourites</h1>
          <p>
            Track what you want to watch, mark movies as watched, and export
            your saved list.
          </p>
        </div>

        {favourites.length > 0 ? (
          <div className="fav-header-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={handleExportJson}
            >
              Export JSON
            </button>
            <button
              type="button"
              className="btn-clear"
              onClick={onClearFavourites}
            >
              Clear All ({favourites.length})
            </button>
          </div>
        ) : null}
      </div>

      {favourites.length > 0 ? (
        <>
          <div className="watchlist-stats" aria-label="Watchlist statistics">
            <div className="w-stat">
              <span>Saved</span>
              <strong>{stats.all}</strong>
            </div>
            <div className="w-stat">
              <span>Watched</span>
              <strong>{stats.watched}</strong>
            </div>
            <div className="w-stat">
              <span>Want to Watch</span>
              <strong>{stats.want}</strong>
            </div>
            <div className="w-stat">
              <span>Avg Rating</span>
              <strong>{stats.avgRating === '—' ? '—' : `${stats.avgRating} ★`}</strong>
            </div>
            <div className="w-stat">
              <span>Top Genre</span>
              <strong>{stats.topGenre}</strong>
            </div>
          </div>

          <div
            className="quick-chips fav-filter-tabs"
            role="group"
            aria-label="Filter watchlist by status"
          >
            <button
              type="button"
              className={`quick-chip ${statusFilter === 'all' ? 'is-active' : ''}`}
              onClick={() => setStatusFilter('all')}
            >
              All ({stats.all})
            </button>
            <button
              type="button"
              className={`quick-chip ${statusFilter === 'want' ? 'is-active' : ''}`}
              onClick={() => setStatusFilter('want')}
            >
              Want to Watch ({stats.want})
            </button>
            <button
              type="button"
              className={`quick-chip ${
                statusFilter === 'watched' ? 'is-active' : ''
              }`}
              onClick={() => setStatusFilter('watched')}
            >
              Watched ({stats.watched})
            </button>
          </div>
        </>
      ) : null}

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
      ) : filteredFavourites.length === 0 ? (
        <StatusBanner
          type="empty"
          title="Nothing in this tab yet"
          message="Open any saved movie's Details page to update its watch status or rating."
        />
      ) : (
        <div className="movie-grid">
          {filteredFavourites.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isFavourite={isFavourite(movie.id)}
              favouriteMeta={getFavourite(movie.id)}
              onToggleFavourite={onToggleFavourite}
            />
          ))}
        </div>
      )}
    </div>
  )
}
