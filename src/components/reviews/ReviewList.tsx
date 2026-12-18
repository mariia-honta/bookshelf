import type { Review } from '../../types'
import { Stars } from '../ui/Stars'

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
            <Stars rating={review.rating} />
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
