const STARS = [1, 2, 3, 4, 5]

type StarsProps = {
  rating: number
}

export function Stars({ rating }: StarsProps) {
  return (
    <span className="stars" role="img" aria-label={`Оцінка ${rating} з 5`}>
      {STARS.map((star) => (
        <span
          key={star}
          className={star <= rating ? 'star-filled' : undefined}
          aria-hidden="true"
        >
          ★
        </span>
      ))}
    </span>
  )
}
