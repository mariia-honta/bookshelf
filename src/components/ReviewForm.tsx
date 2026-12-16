import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ReviewFormSchema, type ReviewFormValues } from '../schemas/reviewForm'
import { useAddReview } from '../queries/reviews'

type ReviewFormProps = {
  workKey: string
}

export function ReviewForm({ workKey }: ReviewFormProps) {
  const addReview = useAddReview(workKey)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ReviewFormValues>({
    resolver: zodResolver(ReviewFormSchema),
    defaultValues: { name: '', rating: 5, text: '' },
  })

  function onSubmit(values: ReviewFormValues) {
    addReview.mutate(values, {
      onSuccess: () => reset(),
    })
  }

  return (
    <form className="review-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <h3>Залишити відгук</h3>

      <div className="field">
        <label htmlFor="review-name">Ім’я</label>
        <input
          id="review-name"
          {...register('name')}
          aria-invalid={errors.name !== undefined}
          aria-describedby={errors.name ? 'review-name-error' : undefined}
        />
        {errors.name && (
          <p id="review-name-error" className="field-error">
            {errors.name.message}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="review-rating">Оцінка</label>
        <select
          id="review-rating"
          {...register('rating', { valueAsNumber: true })}
          aria-invalid={errors.rating !== undefined}
          aria-describedby={errors.rating ? 'review-rating-error' : undefined}
        >
          <option value={5}>5 — чудово</option>
          <option value={4}>4 — добре</option>
          <option value={3}>3 — нормально</option>
          <option value={2}>2 — погано</option>
          <option value={1}>1 — дуже погано</option>
        </select>
        {errors.rating && (
          <p id="review-rating-error" className="field-error">
            {errors.rating.message}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="review-text">Відгук</label>
        <textarea
          id="review-text"
          rows={4}
          {...register('text')}
          aria-invalid={errors.text !== undefined}
          aria-describedby={errors.text ? 'review-text-error' : undefined}
        />
        {errors.text && (
          <p id="review-text-error" className="field-error">
            {errors.text.message}
          </p>
        )}
      </div>

      <button type="submit" disabled={addReview.isPending}>
        {addReview.isPending ? 'Надсилаємо…' : 'Надіслати'}
      </button>

      {addReview.isSuccess && <p role="status">Дякуємо! Відгук додано.</p>}
      {addReview.isError && (
        <p role="alert" className="field-error">
          Не вдалося надіслати відгук. Спробуйте ще раз.
        </p>
      )}
    </form>
  )
}
