import { useEffect, useRef } from 'react'

const QUICK_SEARCHES = ['Inception', 'Interstellar', 'Spider-Man', 'Dune', 'Batman']

export function SearchBar({
  query,
  onQueryChange,
  genres,
  selectedGenre,
  onGenreChange,
  sortBy,
  onSortChange,
  recentSearches,
  onClearRecent,
  isDebouncing,
}) {
  const inputRef = useRef(null)

  useEffect(() => {
    function handleKeyDown(event) {
      if (
        event.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        document.activeElement?.tagName !== 'SELECT'
      ) {
        event.preventDefault()
        inputRef.current?.focus()
      } else if (
        event.key === 'Escape' &&
        document.activeElement === inputRef.current
      ) {
        inputRef.current?.blur()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <section className="search-section" aria-label="Movie search">
      <div className="search-box-wrap">
        <label htmlFor="movie-search-input" className="sr-only">
          Search movies
        </label>
        <input
          ref={inputRef}
          id="movie-search-input"
          type="search"
          className="search-input"
          placeholder='Search any movie title... (Press "/" to focus)'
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

        <select
          aria-label="Sort movie results"
          className="genre-select"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="relevance">Sort: Relevance</option>
          <option value="year-desc">Year: Newest First</option>
          <option value="year-asc">Year: Oldest First</option>
          <option value="title-asc">Title: A to Z</option>
        </select>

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

      {recentSearches.length > 0 ? (
        <div className="quick-row recent-row">
          <span className="quick-label">Recent:</span>
          <div className="quick-chips">
            {recentSearches.map((term) => (
              <button
                key={term}
                type="button"
                className="quick-chip recent-chip"
                onClick={() => onQueryChange(term)}
              >
                {term}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="btn-link-muted"
            onClick={onClearRecent}
          >
            Clear history
          </button>
        </div>
      ) : null}
    </section>
  )
}
