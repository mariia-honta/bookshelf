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
          <div className="review-header">
            <span className="avatar" aria-hidden="true">
              {review.name.charAt(0)}
            </span>
            <div>
              <strong>{review.name}</strong>
              <time dateTime={review.createdAt}>
                {formatDate(review.createdAt)}
              </time>
            </div>
            <Stars rating={review.rating} />
          </div>
          <p>{review.text}</p>
        </li>
      ))}
    </ul>
  )
}
