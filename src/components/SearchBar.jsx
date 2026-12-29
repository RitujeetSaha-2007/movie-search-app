const QUICK_SEARCHES = ['Inception', 'Interstellar', 'Spider-Man', 'Dune', 'Batman']

export function SearchBar({
  query,
  onQueryChange,
  genres,
  selectedGenre,
  onGenreChange,
  isDebouncing,
}) {
  return (
    <section className="search-section" aria-label="Movie search">
      <div className="search-box-wrap">
        <label htmlFor="movie-search-input" className="sr-only">
          Search movies
        </label>
        <input
          id="movie-search-input"
          type="search"
          className="search-input"
          placeholder="Search any movie title (e.g., Inception, Dune, Avatar)..."
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
        />

        {genres.length > 0 ? (
          <select
            aria-label="Filter results by genre"
            className="genre-select"
            value={selectedGenre}
            onChange={(e) => onGenreChange(e.target.value)}
          >
            <option value="All">All Genres</option>
            {genres.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        ) : null}

        {query ? (
          <button
            type="button"
            className="btn-clear"
            onClick={() => onQueryChange('')}
          >
            Clear
          </button>
        ) : null}
      </div>

      <div className="quick-row">
        <span className="quick-label">Try:</span>
        <div className="quick-chips">
          {QUICK_SEARCHES.map((term) => (
            <button
              key={term}
              type="button"
              className={`quick-chip ${
                query.toLowerCase() === term.toLowerCase() ? 'is-active' : ''
              }`}
              onClick={() => onQueryChange(term)}
            >
              {term}
            </button>
          ))}
        </div>
        {isDebouncing ? (
          <span className="debounce-hint">Waiting to search...</span>
        ) : null}
      </div>
    </section>
  )
}
