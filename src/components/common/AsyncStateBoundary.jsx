export default function AsyncStateBoundary({
  status = 'success',
  error = null,
  onRetry = null,
  loadingMessage = 'Loading placement records...',
  emptyMessage = 'No records available.',
  children,
}) {
  if (status === 'loading') {
    return (
      <div className="empty-state-clean" role="status" aria-live="polite">
        <p className="empty-title">{loadingMessage}</p>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="empty-state-clean" role="alert">
        <p className="empty-title">Unable to load records</p>
        <p className="empty-sub">{error?.message || 'An unexpected network error occurred.'}</p>
        {onRetry && (
          <button type="button" className="btn-reset-empty" onClick={onRetry}>
            Retry
          </button>
        )}
      </div>
    );
  }

  if (status === 'empty') {
    return (
      <div className="empty-state-clean" role="status">
        <p className="empty-title">{emptyMessage}</p>
      </div>
    );
  }

  return children;
}
