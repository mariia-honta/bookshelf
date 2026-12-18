type BookGridSkeletonProps = {
  text: string
}

const PLACEHOLDERS = Array.from({ length: 8 }, (_, index) => index)

export function BookGridSkeleton({ text }: BookGridSkeletonProps) {
  return (
    <div role="status">
      <span className="sr-only">{text}</span>
      <ul className="book-grid" aria-hidden="true">
        {PLACEHOLDERS.map((index) => (
          <li key={index}>
            <div className="skeleton-card">
              <div className="skeleton skeleton-cover" />
              <div className="skeleton skeleton-line" />
              <div className="skeleton skeleton-line skeleton-line-short" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
