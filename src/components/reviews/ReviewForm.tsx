import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  ReviewFormSchema,
  type ReviewFormValues,
} from '../../schemas/reviewForm'
import { useAddReview } from '../../queries/reviews'
import { fieldAria } from '../../utils/fieldAria'
import { FormField } from '../ui/FormField'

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

      <FormField id="review-name" label="Ім’я" error={errors.name?.message}>
        <input
          id="review-name"
          {...register('name')}
          {...fieldAria('review-name', errors.name?.message)}
        />
      </FormField>

      <FormField
        id="review-rating"
        label="Оцінка"
        error={errors.rating?.message}
      >
        <select
          id="review-rating"
          {...register('rating', { valueAsNumber: true })}
          {...fieldAria('review-rating', errors.rating?.message)}
        >
          <option value={5}>5 — чудово</option>
          <option value={4}>4 — добре</option>
          <option value={3}>3 — нормально</option>
          <option value={2}>2 — погано</option>
          <option value={1}>1 — дуже погано</option>
        </select>
      </FormField>

      <FormField id="review-text" label="Відгук" error={errors.text?.message}>
        <textarea
          id="review-text"
          rows={4}
          {...register('text')}
          {...fieldAria('review-text', errors.text?.message)}
        />
      </FormField>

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
