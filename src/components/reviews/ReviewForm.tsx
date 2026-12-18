import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  ReviewFormSchema,
  type ReviewFormValues,
} from '../../schemas/reviewForm'
import { useAddReview } from '../../queries/reviews'
import { fieldAria } from '../../utils/fieldAria'
import { FormField } from '../ui/FormField'
import { StarRating } from '../ui/StarRating'

type ReviewFormProps = {
  workKey: string
}

export function ReviewForm({ workKey }: ReviewFormProps) {
  const addReview = useAddReview(workKey)
  const {
    register,
    control,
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

      <Controller
        name="rating"
        control={control}
        render={({ field }) => (
          <StarRating
            name={field.name}
            label="Оцінка"
            value={field.value}
            disabled={addReview.isPending}
            onChange={field.onChange}
          />
        )}
      />
      {errors.rating !== undefined && (
        <p className="field-error">{errors.rating.message}</p>
      )}

      <FormField id="review-text" label="Відгук" error={errors.text?.message}>
        <textarea
          id="review-text"
          rows={4}
          {...register('text')}
          {...fieldAria('review-text', errors.text?.message)}
        />
      </FormField>

      <button
        type="submit"
        className="button button-primary"
        disabled={addReview.isPending}
      >
        {addReview.isPending ? 'Надсилаємо…' : 'Надіслати'}
      </button>

      {addReview.isSuccess && (
        <p role="status" className="form-success">
          Дякуємо! Відгук додано.
        </p>
      )}
      {addReview.isError && (
        <p role="alert" className="field-error">
          Не вдалося надіслати відгук. Спробуйте ще раз.
        </p>
      )}
    </form>
  )
}
