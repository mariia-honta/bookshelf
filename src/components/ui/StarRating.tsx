import { useState } from 'react'

const STARS = [1, 2, 3, 4, 5]

type StarRatingProps = {
  name: string
  label: string
  value: number | null
  disabled: boolean
  onChange: (value: number) => void
}

export function StarRating({
  name,
  label,
  value,
  disabled,
  onChange,
}: StarRatingProps) {
  const [hovered, setHovered] = useState<number | null>(null)
  const shown = hovered ?? value ?? 0

  return (
    <fieldset
      className="star-rating"
      disabled={disabled}
      onMouseLeave={() => setHovered(null)}
    >
      <legend>{label}</legend>
      <div className="star-options">
        {STARS.map((star) => (
          <label
            key={star}
            className="star-option"
            onMouseEnter={() => setHovered(star)}
          >
            <input
              type="radio"
              className="sr-only"
              name={name}
              value={star}
              checked={value === star}
              onChange={() => onChange(star)}
            />
            <span
              className={star <= shown ? 'star star-filled' : 'star'}
              aria-hidden="true"
            >
              ★
            </span>
            <span className="sr-only">{star} з 5</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
