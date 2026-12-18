type LoadMoreProps = {
  shown: number
  total: number
  hasMore: boolean
  isLoading: boolean
  hasError: boolean
  onLoadMore: () => void
}

const numberFormat = new Intl.NumberFormat('uk-UA')

export function LoadMore({
  shown,
  total,
  hasMore,
  isLoading,
  hasError,
  onLoadMore,
}: LoadMoreProps) {
  return (
    <div className="load-more">
      <p role="status">
        Показано {numberFormat.format(shown)} з {numberFormat.format(total)}
      </p>
      {hasError && (
        <p role="alert" className="field-error">
          Не вдалося завантажити ще. Спробуйте ще раз.
        </p>
      )}
      {hasMore && (
        <button
          type="button"
          className="button button-secondary"
          disabled={isLoading}
          onClick={onLoadMore}
        >
          {isLoading ? 'Завантажуємо…' : 'Показати ще'}
        </button>
      )}
    </div>
  )
}
