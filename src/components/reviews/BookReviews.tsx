import { useQuery } from '@tanstack/react-query'
import { reviewsQuery } from '../../queries/reviews'
import { ReviewList } from './ReviewList'
import { EmptyMessage, ErrorMessage, Loading } from '../ui/QueryStatus'
import { ReviewForm } from './ReviewForm'

type BookReviewsProps = {
  workKey: string
}

export function BookReviews({ workKey }: BookReviewsProps) {
  const reviews = useQuery(reviewsQuery(workKey))

  return (
    <section
      id="reviews"
      className="book-reviews"
      aria-labelledby="reviews-title"
    >
      <h2 id="reviews-title">Відгуки</h2>
      <div className="reviews-layout">
        <div>
          {reviews.isPending ? (
            <Loading text="Завантажуємо відгуки…" />
          ) : reviews.isError ? (
            <ErrorMessage
              text="Не вдалося завантажити відгуки."
              onRetry={() => reviews.refetch()}
            />
          ) : reviews.data.length === 0 ? (
            <EmptyMessage text="Відгуків ще немає. Будьте першими!" />
          ) : (
            <ReviewList reviews={reviews.data} />
          )}
        </div>
        <aside className="reviews-aside">
          <ReviewForm workKey={workKey} />
        </aside>
      </div>
    </section>
  )
}
