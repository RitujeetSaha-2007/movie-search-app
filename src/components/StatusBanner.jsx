export function StatusBanner({ type, title, message, onRetry }) {
  return (
    <div className={`status-banner status-${type}`} role={type === 'error' ? 'alert' : 'status'}>
      {type === 'loading' ? <span className="spinner" aria-hidden="true" /> : null}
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
