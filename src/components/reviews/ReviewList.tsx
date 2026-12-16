import type { Review } from '../../types'

type ReviewListProps = {
  reviews: Review[]
}

function formatDate(isoDate: string) {
  return new Date(isoDate).toLocaleDateString('uk-UA')
}

export function ReviewList({ reviews }: ReviewListProps) {
  return (
    <ul className="review-list">
      {reviews.map((review) => (
        <li key={review.id} className="review">
          <p className="review-header">
            <strong>{review.name}</strong>
            <span aria-label={`Оцінка ${review.rating} з 5`}>
              {'★'.repeat(review.rating)}
              {'☆'.repeat(5 - review.rating)}
            </span>
            <time dateTime={review.createdAt}>
              {formatDate(review.createdAt)}
            </time>
          </p>
          <p>{review.text}</p>
        </li>
      ))}
    </ul>
  )
}
