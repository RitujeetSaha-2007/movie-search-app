export function StatusBanner({ type, title, message, onRetry, showSkeleton = false }) {
  if (type === 'loading' && showSkeleton) {
    return (
      <div aria-busy="true" aria-label={message || 'Loading movies'}>
        <div className="status-banner status-loading">
          <span className="spinner" aria-hidden="true" />
          <div className="status-text">
            <p>{message}</p>
          </div>
        </div>
        <div className="movie-grid" aria-hidden="true">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="skeleton-card">
              <div className="skeleton-poster shimmer" />
              <div className="skeleton-body">
                <div className="skeleton-line short shimmer" />
                <div className="skeleton-line shimmer" />
                <div className="skeleton-line medium shimmer" />
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div
      className={`status-banner status-${type}`}
      role={type === 'error' ? 'alert' : 'status'}
    >
      {type === 'loading' ? (
        <span className="spinner" aria-hidden="true" />
      ) : null}
      <div className="status-text">
        {title ? <h2>{title}</h2> : null}
        <p>{message}</p>
      </div>
      {type === 'error' && onRetry ? (
        <button type="button" className="btn-retry" onClick={onRetry}>
          Try Again
        </button>
      ) : null}
    </div>
  )
}
