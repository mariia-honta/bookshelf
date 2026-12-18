type LoadingProps = {
  text: string
}

export function Loading({ text }: LoadingProps) {
  return <p role="status">{text}</p>
}

type ErrorMessageProps = {
  text: string
  onRetry: () => void
}

export function ErrorMessage({ text, onRetry }: ErrorMessageProps) {
  return (
    <div role="alert" className="error">
      <p>{text}</p>
      <button
        type="button"
        className="button button-secondary"
        onClick={onRetry}
      >
        Повторити
      </button>
    </div>
  )
}

type EmptyMessageProps = {
  text: string
}

export function EmptyMessage({ text }: EmptyMessageProps) {
  return <p className="empty">{text}</p>
}
